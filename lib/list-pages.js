// Data-built listing pages: /scholarships/fully-funded/, /scholarships/closing-soon/
// and /scholarships/for/<nationality>/<destination>/.
// Every number and name on these pages comes from the rows shown on the page.
import { esc, human, iso, pathFor, statusView, shell } from './programme-pages.js';
import { classify, row, TABLE_CSS, phase, pathForCountry, COUNTRIES, qualifyingCountries } from './nationality-pages.js';

const BASE = 'https://oppmatcher.tech';
// Auto-collected records (external_id AUTO-...) are listed only after a manual check;
// unreviewed ones include duplicates and generic funding pages.
export const curated = p => !/^auto/i.test(String(p.external_id || '')) || /^manual_verified/.test(String(p.last_recheck_outcome || ''));
export const MIN_DEST_NAMED = 5, MIN_DEST_TOTAL = 8, MIN_CLOSING = 3, CLOSING_DAYS = 60;
export const DESTINATIONS = [
  ['uk', 'United Kingdom', 'the UK'], ['usa', 'United States', 'the USA'], ['germany', 'Germany', 'Germany'],
  ['canada', 'Canada', 'Canada'], ['australia', 'Australia', 'Australia'], ['japan', 'Japan', 'Japan'],
  ['france', 'France', 'France'], ['netherlands', 'Netherlands', 'the Netherlands'], ['south-korea', 'South Korea', 'South Korea'],
  ['switzerland', 'Switzerland', 'Switzerland'], ['china', 'China', 'China'], ['sweden', 'Sweden', 'Sweden'],
].map(([slug, name, label]) => ({ slug, name, label }));
export const destBySlug = s => DESTINATIONS.find(d => d.slug === s);
export const pathForDest = (c, d) => `/scholarships/for/${c.slug}/${d.slug}/`;
// "United Kingdom" and "United Kingdom / EBRD offices" both count; "Hybrid / UK components" does not.
export const inDest = (p, d) => String(p.destination_country || '').toLowerCase().split('/')[0].trim() === d.name.toLowerCase();

const sortRows = (a, b) => {
  const r = x => ({ open: 0, soon: 1 }[phase(x.p)] ?? 2);
  return r(a) - r(b) || String(statusView(a.p).close || '9').localeCompare(String(statusView(b.p).close || '9'));
};
const table = xs => `<div class="tablewrap"><table><thead><tr><th>Programme</th><th>Type</th><th>Study or work in</th><th>Funding</th><th>Status</th></tr></thead><tbody>${xs.map(row).join('')}</tbody></table></div>`;
const faqHtml = (faq, heading) => `<section class="faq"><h2>${esc(heading)}</h2>` + faq.map(q => `<h3>${esc(q.q)}</h3><p>${esc(q.a)}</p>`).join('') + `</section>`;
const faqLd = faq => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(q => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })) });
const crumbLd = items => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: BASE + url })) });
const listLd = (name, url, xs) => ({ '@context': 'https://schema.org', '@type': 'CollectionPage', name, url: BASE + url,
  mainEntity: { '@type': 'ItemList', numberOfItems: xs.length, itemListElement: xs.slice(0, 200).map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: BASE + pathFor(x.p), name: x.p.title })) } });
const lastChecked = xs => xs.map(x => iso(x.p.last_verified_at)).filter(Boolean).sort().pop();
const names = xs => xs.slice(0, 5).map(x => x.p.title).join('; ');
const fit = (base, brand = ' | OppMatcher') => (base + brand).length <= 65 ? base + brand : base;

// ---------- nationality x destination ----------
export function destinationSplit(country, dest, data) {
  const r = classify(country, data.programmes.filter(curated), data.rules, data.routes);
  return { named: r.named.filter(x => inDest(x.p, dest)).sort(sortRows), open: r.open.filter(x => inDest(x.p, dest)).sort(sortRows) };
}
export const destinationQualifies = s => s.named.length >= MIN_DEST_NAMED && s.named.length + s.open.length >= MIN_DEST_TOTAL;
export function qualifyingDestinations(data) {
  const out = [];
  for (const c of qualifyingCountries(data).map(q => q.c)) for (const d of DESTINATIONS) { const s = destinationSplit(c, d, data); if (destinationQualifies(s)) out.push({ c, d, n: s.named.length + s.open.length }); }
  return out;
}
export function renderDestination(country, dest, { named, open }, siblings = []) {
  const url = pathForDest(country, dest), all = named.concat(open);
  const live = all.filter(x => phase(x.p) === 'open'), soon = all.filter(x => phase(x.p) === 'soon');
  const funded = all.filter(x => /^fully funded$/i.test(String(x.p.funding_type || '')));
  // Longer nationality names fall back to shorter wordings so every title stays within 65 characters.
  const title = fit([`Scholarships in ${dest.label} for ${country.adj} Students 2027`, `Scholarships in ${dest.label} for ${country.adj} Students`,
    `${dest.name} Scholarships for ${country.adj} Students`].find(t => t.length <= 65) || `${dest.name} Scholarships: ${country.name}`);
  const desc = `${all.length} scholarships and fellowships in ${dest.label} that ${country.adj} citizens can apply for (${funded.length} fully funded). Status and deadlines checked against official pages.`;
  const checked = lastChecked(all);
  const faq = [{ q: `How many scholarships in ${dest.label} can ${country.adj} students apply for?`,
    a: `${all.length} programmes in ${dest.label} accept ${country.adj} citizens: ${named.length} name ${country.name} in their official rules and ${open.length} accept almost any nationality. ${live.length} ${live.length === 1 ? 'is' : 'are'} accepting applications now and ${soon.length} ${soon.length === 1 ? 'is' : 'are'} opening soon.` }];
  if (funded.length) faq.push({ q: `Are there fully funded scholarships in ${dest.label} for ${country.adj} students?`,
    a: `Yes. ${funded.length} of them are listed as fully funded, including ${names(funded)}. Check each official page for exactly what is covered.` });
  const next = all.filter(x => phase(x.p) !== 'other').map(x => ({ x, c: statusView(x.p).close })).filter(y => y.c && y.c >= iso(new Date())).sort((a, b) => a.c.localeCompare(b.c))[0];
  if (next) faq.push({ q: `Which deadline comes next?`, a: `${next.x.p.title} has the nearest recorded deadline, ${human(next.c)}.` });
  const body = TABLE_CSS +
    `<p class="crumbs"><a href="/">Home</a> › <a href="/scholarships/">Scholarships</a> › <a href="/scholarships/for/">By nationality</a> › <a href="${esc(pathForCountry(country))}">${esc(country.name)}</a> › ${esc(dest.name)}</p>` +
    `<p class="tag">${all.length} programmes · ${live.length} open now${soon.length ? ` · ${soon.length} opening soon` : ''}</p>` +
    `<h1>Scholarships in ${esc(dest.label)} for ${esc(country.adj)} students</h1>` +
    `<p class="lead">Scholarships and fellowships for study or work in ${esc(dest.label)} whose official rules accept citizens of ${esc(country.name)}, with each programme's status from our latest check of its official page.</p>` +
    (checked ? `<p class="updated">Statuses last checked against official pages: ${esc(human(checked))}.</p>` : '') +
    `<h2>Programmes that name ${esc(country.name)} (${named.length})</h2>` + table(named) +
    (open.length ? `<h2>Open to almost any nationality (${open.length})</h2><p>These accept applicants from almost every country, so competition is global.</p>` + table(open) : '') +
    faqHtml(faq, `Questions about studying in ${dest.label}`) +
    `<div class="related"><h2>More for ${esc(country.adj)} applicants</h2><p><a href="${esc(pathForCountry(country))}">All scholarships for ${esc(country.adj)} students</a> <a href="/scholarships/fully-funded/">Fully funded scholarships</a> <a href="/scholarships/closing-soon/">Closing soon</a>` +
    siblings.map(s => ` <a href="${esc(pathForDest(s.c, s.d))}">${esc(s.c.adj)} students in ${esc(s.d.label)}</a>`).join('') + `</p></div>`;
  return shell(title, desc, url, body, [
    crumbLd([['Home', '/'], ['Scholarships', '/scholarships/'], ['By nationality', '/scholarships/for/'], [country.name, pathForCountry(country)], [dest.name, url]]),
    listLd(`Scholarships in ${dest.label} for ${country.adj} students`, url, all), faqLd(faq)], TEMPLATE_ROBOTS);
}

// ---------- nationality x study level ----------
export const LEVELS = [
  { slug: 'masters', key: 'masters', name: "Master's", lower: "master's", title: 'Masters', phrase: "a master's degree" },
  { slug: 'phd', key: 'phd', name: 'PhD', lower: 'PhD', title: 'PhD', phrase: 'a PhD' },
  { slug: 'undergraduate', key: 'bachelor', name: 'Undergraduate', lower: 'undergraduate', title: 'Undergraduate', phrase: "a bachelor's degree" },
];
export const levelBySlug = s => LEVELS.find(l => l.slug === s);
export const pathForLevel = (c, l) => `/scholarships/for/${c.slug}/${l.slug}/`;
export const atLevel = (p, l) => Array.isArray(p.study_levels) && p.study_levels.includes(l.key);
export function levelSplit(country, level, data) {
  const r = classify(country, data.programmes.filter(curated), data.rules, data.routes);
  return { named: r.named.filter(x => atLevel(x.p, level)).sort(sortRows), open: r.open.filter(x => atLevel(x.p, level)).sort(sortRows) };
}
export function qualifyingLevels(data) {
  const out = [];
  for (const c of qualifyingCountries(data).map(q => q.c)) for (const l of LEVELS) { const s = levelSplit(c, l, data); if (destinationQualifies(s)) out.push({ c, l, n: s.named.length + s.open.length }); }
  return out;
}
export function renderLevel(country, level, { named, open }, siblings = []) {
  const url = pathForLevel(country, level), all = named.concat(open);
  const live = all.filter(x => phase(x.p) === 'open'), soon = all.filter(x => phase(x.p) === 'soon');
  const funded = all.filter(x => /^fully funded$/i.test(String(x.p.funding_type || '')));
  const title = fit([`${level.title} Scholarships for ${country.adj} Students 2027`, `${level.title} Scholarships for ${country.adj} Students`].find(t => t.length <= 65) || `${level.title} Scholarships: ${country.name}`);
  const desc = `${all.length} scholarships for ${level.phrase} that ${country.adj} citizens can apply for (${funded.length} fully funded). Study level and status checked against official pages.`;
  const checked = lastChecked(all);
  const v = n => n === 1 ? 'is' : 'are';
  const faq = [{ q: `How many ${level.lower} scholarships can ${country.adj} students apply for?`,
    a: `${all.length} programmes fund ${level.phrase} and accept ${country.adj} citizens: ${named.length} name ${country.name} in their official rules and ${open.length} accept almost any nationality. ${live.length} ${v(live.length)} accepting applications now and ${soon.length} ${v(soon.length)} opening soon.` }];
  if (funded.length) faq.push({ q: `Which fully funded ${level.lower} scholarships accept ${country.adj} students?`,
    a: `${funded.length} of them are listed as fully funded, including ${names(funded)}. Check each official page for exactly what is covered.` });
  const next = all.filter(x => phase(x.p) !== 'other').map(x => ({ x, c: statusView(x.p).close })).filter(y => y.c && y.c >= iso(new Date())).sort((a, b) => a.c.localeCompare(b.c))[0];
  if (next) faq.push({ q: 'Which deadline comes next?', a: `${next.x.p.title} has the nearest recorded deadline, ${human(next.c)}.` });
  const body = TABLE_CSS +
    `<p class="crumbs"><a href="/">Home</a> › <a href="/scholarships/">Scholarships</a> › <a href="/scholarships/for/">By nationality</a> › <a href="${esc(pathForCountry(country))}">${esc(country.name)}</a> › ${esc(level.name)}</p>` +
    `<p class="tag">${all.length} programmes · ${live.length} open now${soon.length ? ` · ${soon.length} opening soon` : ''}</p>` +
    `<h1>${esc(level.name)} scholarships for ${esc(country.adj)} students</h1>` +
    `<p class="lead">Scholarships that fund ${esc(level.phrase)} and whose official rules accept citizens of ${esc(country.name)}. Each programme's study level was checked on its official page; status comes from our latest check.</p>` +
    (checked ? `<p class="updated">Statuses last checked against official pages: ${esc(human(checked))}.</p>` : '') +
    `<h2>Programmes that name ${esc(country.name)} (${named.length})</h2>` + table(named) +
    (open.length ? `<h2>Open to almost any nationality (${open.length})</h2><p>These accept applicants from almost every country, so competition is global.</p>` + table(open) : '') +
    faqHtml(faq, `Questions about ${level.lower} scholarships`) +
    `<div class="related"><h2>More for ${esc(country.adj)} applicants</h2><p><a href="${esc(pathForCountry(country))}">All scholarships for ${esc(country.adj)} students</a> <a href="/scholarships/fully-funded/">Fully funded scholarships</a> <a href="/scholarships/closing-soon/">Closing soon</a>` +
    siblings.map(q => ` <a href="${esc(q.l ? pathForLevel(q.c, q.l) : pathForDest(q.c, q.d))}">${esc(q.l ? `${q.l.name} for ${q.c.adj} students` : `${q.c.adj} students in ${q.d.label}`)}</a>`).join('') + `</p></div>`;
  return shell(title, desc, url, body, [
    crumbLd([['Home', '/'], ['Scholarships', '/scholarships/'], ['By nationality', '/scholarships/for/'], [country.name, pathForCountry(country)], [level.name, url]]),
    listLd(`${level.name} scholarships for ${country.adj} students`, url, all), faqLd(faq)], TEMPLATE_ROBOTS);
}

// ---------- fully funded ----------
export function fullyFunded(programmes) {
  return programmes.filter(curated).filter(p => /^fully funded$/i.test(String(p.funding_type || ''))).map(p => ({ p })).sort(sortRows);
}
export function renderFullyFunded(xs) {
  const url = '/scholarships/fully-funded/';
  const live = xs.filter(x => phase(x.p) === 'open'), soon = xs.filter(x => phase(x.p) === 'soon'), rest = xs.filter(x => phase(x.p) === 'other');
  const byType = t => xs.filter(x => x.p.opportunity_type === t).length;
  const title = fit('Fully Funded Scholarships 2027: Open Now & Opening Soon');
  const desc = `${xs.length} fully funded scholarships and fellowships checked against official pages: ${live.length} open now, ${soon.length} opening soon. Deadlines, eligibility and official links.`;
  const checked = lastChecked(xs);
  const faq = [
    { q: 'How many fully funded scholarships are open now?', a: `${live.length} of the ${xs.length} fully funded programmes in the OppMatcher catalogue ${live.length === 1 ? 'is' : 'are'} accepting applications now, and ${soon.length} ${soon.length === 1 ? 'is' : 'are'} opening soon. The rest are closed until their next call.` },
    { q: 'What does "fully funded" mean on this page?', a: 'It means the official page describes the award as covering tuition and living costs, usually with travel. What is covered still differs by programme, so read each official page before you rely on it.' },
    { q: 'Which fully funded programmes are open now?', a: live.length ? `Open now: ${names(live)}.` : 'None is accepting applications right now; the table shows when each is expected to reopen.' },
    { q: 'Do I have to pay to apply?', a: 'No official programme on this page charges an application fee. Treat any agent who asks for money to apply as a warning sign.' }];
  const body = TABLE_CSS +
    `<p class="crumbs"><a href="/">Home</a> › <a href="/scholarships/">Scholarships</a> › Fully funded</p>` +
    `<p class="tag">${xs.length} fully funded programmes · ${live.length} open now · ${soon.length} opening soon</p>` +
    `<h1>Fully funded scholarships and fellowships for 2027</h1>` +
    `<p class="lead">Every programme in the OppMatcher catalogue that its official page describes as fully funded: ${byType('Scholarship')} scholarships, ${byType('Fellowship')} fellowships and ${xs.length - byType('Scholarship') - byType('Fellowship')} other programmes. Open calls come first, then those opening soon, then closed calls with their expected reopening.</p>` +
    (checked ? `<p class="updated">Statuses last checked against official pages: ${esc(human(checked))}.</p>` : '') +
    (live.length ? `<h2>Open now (${live.length})</h2>` + table(live) : '') +
    (soon.length ? `<h2>Opening soon (${soon.length})</h2>` + table(soon) : '') +
    (rest.length ? `<h2>Closed or waiting for the next call (${rest.length})</h2>` + table(rest) : '') +
    faqHtml(faq, 'Questions about fully funded scholarships') +
    `<div class="related"><h2>Narrow your search</h2><p><a href="/scholarships/closing-soon/">Closing in the next ${CLOSING_DAYS} days</a> <a href="/scholarships/for/">Scholarships by nationality</a> <a href="/blog/fully-funded-vs-partially-funded-scholarships/">Fully vs partially funded</a> <a href="/tools/application-readiness">Free application checklist</a></p></div>`;
  return shell(title, desc, url, body, [crumbLd([['Home', '/'], ['Scholarships', '/scholarships/'], ['Fully funded', url]]), listLd('Fully funded scholarships and fellowships', url, xs), faqLd(faq)]);
}

// ---------- closing soon ----------
export function closingSoon(programmes, now = new Date()) {
  const today = iso(now), until = iso(new Date(now.getTime() + CLOSING_DAYS * 86400000));
  return programmes.filter(curated).map(p => ({ p })).filter(x => phase(x.p) !== 'other')
    .filter(x => { const c = statusView(x.p, now).close; return c && c >= today && c <= until; })
    .sort((a, b) => statusView(a.p).close.localeCompare(statusView(b.p).close));
}
export function renderClosingSoon(xs, now = new Date()) {
  const url = '/scholarships/closing-soon/';
  const month = d => d.toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const end = new Date(now.getTime() + CLOSING_DAYS * 86400000);
  const span = `${month(now)}–${month(end)}`;
  const title = fit(`Scholarships Closing Soon: ${span}`);
  const desc = `${xs.length} scholarships, fellowships and internships with an official deadline in the next ${CLOSING_DAYS} days, nearest first. Each deadline checked against the official page.`;
  const faq = [{ q: 'Which deadline is next?', a: xs.length ? `${xs[0].p.title} closes on ${human(statusView(xs[0].p).close)}.` : 'No recorded deadline falls in the next 60 days.' },
    { q: 'Are these deadlines in my time zone?', a: 'No. Dates are the official deadline dates; the time zone is set by each provider and some national routes close earlier. Check the official page.' }];
  const body = TABLE_CSS +
    `<p class="crumbs"><a href="/">Home</a> › <a href="/scholarships/">Scholarships</a> › Closing soon</p>` +
    `<p class="tag">${xs.length} deadlines in the next ${CLOSING_DAYS} days</p>` +
    `<h1>Scholarships and fellowships closing soon</h1>` +
    `<p class="lead">Open programmes in the OppMatcher catalogue whose official deadline falls between ${esc(human(iso(now)))} and ${esc(human(iso(end)))}, nearest deadline first. Programmes without a fixed deadline are not listed here.</p>` +
    table(xs) + faqHtml(faq, 'Questions about these deadlines') +
    `<div class="related"><h2>More ways to search</h2><p><a href="/scholarships/fully-funded/">Fully funded scholarships</a> <a href="/scholarships/for/">By nationality</a> <a href="/blog/scholarship-application-deadline-tracker/">Deadline tracker guide</a></p></div>`;
  return shell(title, desc, url, body, [crumbLd([['Home', '/'], ['Scholarships', '/scholarships/'], ['Closing soon', url]]), listLd('Scholarships closing soon', url, xs), faqLd(faq)]);
}

// Country x destination and country x level pages are templated combinations of the
// nationality pages. After the 22 Dec 2026 AdSense "low value content" decision they are
// noindex,follow and left out of the sitemap; visitors can still use them.
export const TEMPLATE_ROBOTS = 'noindex,follow';
export function listSitemapEntries(data, lastmod) {
  const urls = ['/scholarships/fully-funded/'];
  if (closingSoon(data.programmes).length >= MIN_CLOSING) urls.push('/scholarships/closing-soon/');
  return urls.map(u => `<url><loc>${esc(BASE + u)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>\n`).join('');
}
