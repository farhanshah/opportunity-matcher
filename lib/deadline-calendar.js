// Subscribable deadline calendar: /deadlines/calendar/ (+ /<nationality>/)
// and the matching iCalendar feeds (feed.ics). Students subscribe once in
// Google Calendar, Apple Calendar or Outlook and new verified deadlines appear
// automatically. Only reviewed records with a future official deadline (or a
// future official opening date) are included; nothing is estimated.
import { esc, human, iso, pathFor, statusView, shell } from './programme-pages.js';
import { classify, TABLE_CSS, COUNTRIES, countryBySlug, countryQualifies } from './nationality-pages.js';
import { curated } from './list-pages.js';

const BASE = 'https://oppmatcher.tech';
const HOST = 'oppmatcher.tech';
export const MIN_COUNTRY_EVENTS = 3;
export const REMIND_DAYS = 14;

export const calendarPath = c => c ? `/deadlines/calendar/${c.slug}/` : '/deadlines/calendar/';
export const feedPath = c => c ? `/deadlines/calendar/${c.slug}/feed.ics` : '/deadlines/calendar/feed.ics';

export async function loadCalendarData(sql) {
  const [programmes, rules, routes] = await Promise.all([
    sql`SELECT id, external_id, title, provider, opportunity_type, destination_country, funding_type, status,
          application_open_date, application_close_date, expected_reopen_date, official_source_url,
          last_verified_at, updated_at, last_recheck_outcome
        FROM opportunities WHERE coalesce(title,'')<>'' AND official_source_url ~ '^https://'`,
    sql`SELECT opportunity_id, value_json FROM opportunity_eligibility_rules WHERE rule_code='country_scope'`,
    sql`SELECT opportunity_id, country_name, route_name, local_deadline_text FROM opportunity_country_routes WHERE is_active=true AND country_name<>'*'`,
  ]);
  return { programmes, rules, routes };
}

// Events: one per future deadline, plus one per future official opening date.
export function calendarEvents(programmes, now = new Date(), routeFor = new Map()) {
  const today = iso(now), out = [];
  for (const p of programmes.filter(curated)) {
    const st = statusView(p, now);
    if (st.kind === 'closed') continue;
    const route = routeFor.get(p.id);
    const open = iso(p.application_open_date);
    if (open && open > today) out.push({ p, route, kind: 'opens', date: open });
    if (st.close && st.close >= today) out.push({ p, route, kind: 'deadline', date: st.close });
  }
  return out.sort((a, b) => a.date.localeCompare(b.date) || (a.kind === 'opens' ? -1 : 1) || String(a.p.title).localeCompare(String(b.p.title)));
}

export function eventsFor(country, data, now = new Date()) {
  if (!country) return calendarEvents(data.programmes, now);
  const { named, open } = classify(country, data.programmes, data.rules, data.routes);
  const routeFor = new Map(named.filter(x => x.route).map(x => [x.p.id, x.route]));
  return calendarEvents([...named, ...open].map(x => x.p), now, routeFor);
}

// A country calendar gets its own (indexable) page only when the country has its own
// nationality page (enough named programmes, not a duplicate of another country);
// otherwise it would mostly repeat another calendar.
export function countryCalendarQualifies(c, data, now = new Date()) {
  return countryQualifies(c, data) && eventsFor(c, data, now).filter(e => e.kind === 'deadline').length >= MIN_COUNTRY_EVENTS;
}
export function countriesWithCalendars(data, now = new Date()) {
  return COUNTRIES.filter(c => countryCalendarQualifies(c, data, now))
    .map(c => ({ c, n: eventsFor(c, data, now).filter(e => e.kind === 'deadline').length }));
}

// ---------- iCalendar (RFC 5545) ----------
const icsText = s => String(s ?? '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
// Fold lines longer than 75 octets (UTF-8), never splitting a character.
export function fold(line) {
  const parts = []; let cur = '', bytes = 0;
  for (const ch of line) {
    const b = Buffer.byteLength(ch);
    if (bytes + b > (parts.length ? 74 : 75)) { parts.push(cur); cur = ''; bytes = 0; }
    cur += ch; bytes += b;
  }
  parts.push(cur);
  return parts.join('\r\n ');
}
const ymd = d => d.replace(/-/g, '');
const nextDay = d => { const x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + 1); return iso(x); };
const stamp = d => new Date(d || Date.now()).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

export function renderIcs(events, country = null, now = new Date()) {
  const name = country ? `Scholarship deadlines for ${country.adj} students (OppMatcher)` : 'Scholarship and fellowship deadlines (OppMatcher)';
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//OppMatcher//Deadline calendar//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    `X-WR-CALNAME:${icsText(name)}`,
    `X-WR-CALDESC:${icsText('Official deadlines and opening dates checked against each provider\'s page. Always confirm on the official page before applying.')}`,
    'REFRESH-INTERVAL;VALUE=DURATION:PT12H', 'X-PUBLISHED-TTL:PT12H'];
  for (const e of events) {
    const p = e.p, page = BASE + pathFor(p);
    const what = e.kind === 'opens' ? 'Opens' : 'Deadline';
    const desc = [
      `${what}: ${human(e.date)} (date set by the provider; the time and time zone vary, and some routes close earlier).`,
      e.route?.local_deadline_text ? `Your country route: ${e.route.route_name ? e.route.route_name + ' – ' : ''}${e.route.local_deadline_text}` : '',
      p.provider ? `Provider: ${p.provider}` : '',
      p.funding_type ? `Funding: ${p.funding_type}` : '',
      p.destination_country ? `Study in: ${p.destination_country}` : '',
      `Official page: ${p.official_source_url}`,
      `Eligibility and details: ${page}`,
    ].filter(Boolean).join('\n');
    lines.push('BEGIN:VEVENT',
      `UID:${String(p.external_id).toLowerCase()}-${e.kind}-${ymd(e.date)}@${HOST}`,
      `DTSTAMP:${stamp(p.last_verified_at || p.updated_at || now)}`,
      `DTSTART;VALUE=DATE:${ymd(e.date)}`,
      `DTEND;VALUE=DATE:${ymd(nextDay(e.date))}`,
      `SUMMARY:${icsText(`${what}: ${p.title}`)}`,
      `DESCRIPTION:${icsText(desc)}`,
      `URL:${page}`,
      'TRANSP:TRANSPARENT');
    if (e.kind === 'deadline') lines.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsText(`${p.title} closes in ${REMIND_DAYS} days`)}`, `TRIGGER:-P${REMIND_DAYS}D`, 'END:VALARM');
    lines.push('END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}

// ---------- HTML page ----------
export function subscribeLinks(country) {
  const https = BASE + feedPath(country), webcal = https.replace(/^https:/, 'webcal:');
  const name = country ? `${country.adj} scholarship deadlines` : 'Scholarship deadlines';
  return {
    google: 'https://calendar.google.com/calendar/r?cid=' + encodeURIComponent(webcal),
    apple: webcal,
    outlook: 'https://outlook.live.com/calendar/0/addfromweb?url=' + encodeURIComponent(https) + '&name=' + encodeURIComponent(name),
    ics: https,
  };
}

const fit = t => t.length <= 65 ? t : t.slice(0, 64).replace(/\s\S*$/, '');
export function renderCalendarPage(country, events, others = [], now = new Date()) {
  const url = calendarPath(country), links = subscribeLinks(country);
  const deadlines = events.filter(e => e.kind === 'deadline');
  const who = country ? `${country.adj} students` : 'international students';
  const title = fit(country ? `${country.adj} Scholarship Deadlines Calendar 2027` : 'Scholarship Deadlines Calendar 2027 (Free to Subscribe)');
  const desc = `Free calendar of ${deadlines.length} official scholarship and fellowship deadlines for ${who}. Add it to Google Calendar, Apple or Outlook and get a reminder ${REMIND_DAYS} days before each deadline.`;
  const byMonth = new Map();
  for (const e of events) { const m = e.date.slice(0, 7); if (!byMonth.has(m)) byMonth.set(m, []); byMonth.get(m).push(e); }
  const monthName = m => new Date(m + '-01T00:00:00Z').toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const rowHtml = e => `<tr><td>${esc(human(e.date))}</td><td>${e.kind === 'opens' ? '<span class="state unconfirmed">Opens</span>' : '<span class="state closed">Deadline</span>'}</td>` +
    `<td><a href="${esc(pathFor(e.p))}">${esc(e.p.title)}</a><br><small>${esc(e.p.provider || '')}${e.route?.local_deadline_text ? ' · your country route: ' + esc(e.route.local_deadline_text) : ''}</small></td>` +
    `<td>${esc(e.p.destination_country || '—')}</td><td>${esc(e.p.funding_type || '—')}</td></tr>`;
  const tables = [...byMonth].map(([m, xs]) => `<h2>${esc(monthName(m))}</h2><div class="tablewrap"><table><thead><tr><th>Date</th><th>What</th><th>Programme</th><th>Study in</th><th>Funding</th></tr></thead><tbody>${xs.map(rowHtml).join('')}</tbody></table></div>`).join('');
  const btn = 'display:inline-block;margin:6px 8px 6px 0;padding:10px 16px;border-radius:8px;background:#08767c;color:#fff;text-decoration:none;font-weight:700';
  const picker = others.length ? `<section><h2>Calendars for your nationality</h2><p>These include only programmes whose official rules accept that nationality, so you won't get deadlines you can't apply for.</p><p>${others.map(o => `<a href="${esc(calendarPath(o.c))}">${esc(o.c.adj)} (${o.n})</a>`).join(' · ')}</p></section>` : '';
  const body = TABLE_CSS +
    `<p class="crumbs"><a href="/">Home</a> › <a href="/deadlines/">Deadlines</a> › ${country ? `<a href="/deadlines/calendar/">Calendar</a> › ${esc(country.name)}` : 'Calendar'}</p>` +
    `<p class="tag">${deadlines.length} upcoming deadlines · updated automatically</p>` +
    `<h1>${country ? `Scholarship deadline calendar for ${esc(country.adj)} students` : 'Scholarship and fellowship deadline calendar'}</h1>` +
    `<p class="lead">Subscribe once and every official deadline${country ? ` open to ${esc(country.adj)} citizens` : ''} appears in your own calendar, with a reminder ${REMIND_DAYS} days before it closes. When we verify a new deadline, it is added automatically. It's free and needs no account.</p>` +
    `<p><a style="${btn}" href="${esc(links.google)}" rel="nofollow">Add to Google Calendar</a><a style="${btn}" href="${esc(links.apple)}" rel="nofollow">Apple Calendar / iPhone</a><a style="${btn}" href="${esc(links.outlook)}" rel="nofollow">Outlook</a></p>` +
    `<p><small>Other apps: subscribe to <code>${esc(links.ics)}</code> (use "add calendar from URL", not import, so it keeps updating).</small></p>` +
    `<aside class="warn"><strong>Before you apply:</strong> each date is the provider's official date, checked against their page. Closing times and time zones vary, and some national routes close earlier. Always confirm on the official page.</aside>` +
    (events.length ? tables : '<p>No upcoming deadlines are recorded right now.</p>') + picker +
    `<section class="faq"><h2>Questions</h2><h3>Is the calendar free?</h3><p>Yes. There is no sign-up and no payment, and we never ask for personal documents.</p>` +
    `<h3>Will it update by itself?</h3><p>Yes, if you subscribe (add by URL). Calendar apps refresh subscribed calendars every few hours to a day. Downloading the file once gives you a snapshot that won't update.</p>` +
    `<h3>Why isn't a programme listed?</h3><p>Only programmes with a confirmed future deadline or opening date are included. Rolling programmes and rounds whose dates aren't published yet are left out rather than guessed.</p></section>` +
    `<div class="related"><h2>More ways to search</h2><p><a href="/scholarships/closing-soon/">Closing in the next 60 days</a> <a href="/scholarships/fully-funded/">Fully funded scholarships</a> <a href="${country ? `/scholarships/for/${esc(country.slug)}/` : '/scholarships/for/'}">${country ? `All scholarships for ${esc(country.adj)} students` : 'Scholarships by nationality'}</a></p></div>`;
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: country ? `Scholarship deadlines for ${country.adj} students` : 'Scholarship deadlines', url: BASE + url, numberOfItems: deadlines.length,
    itemListElement: deadlines.slice(0, 100).map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: BASE + pathFor(e.p), name: e.p.title })) };
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Deadlines', '/deadlines/'], ['Calendar', '/deadlines/calendar/']].concat(country ? [[country.name, url]] : []).map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: BASE + u })) };
  // Per-country calendars repeat the main calendar's rows, so only the main one is indexed.
  return shell(title, desc, url, body, [crumbs, ld], country ? 'noindex,follow' : 'index,follow');
}

export function calendarSitemapEntries(data, lastmod, now = new Date()) {
  const urls = ['/deadlines/calendar/'];
  return urls.map(u => `<url><loc>${esc(BASE + u)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>\n`).join('');
}

export { countryBySlug };
