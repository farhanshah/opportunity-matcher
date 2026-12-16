// /scholarships/checker/ — "Which scholarships can I apply for?"
// Server-rendered (crawlable, works without JavaScript). The empty form is the
// indexable landing page; result URLs (?nationality=...) are noindex and
// canonicalise to the landing page, so filter combinations never become thin pages.
import { esc, iso, shell } from './programme-pages.js';
import { classify, row, TABLE_CSS, COUNTRIES, countryBySlug, phase } from './nationality-pages.js';
import { curated, LEVELS, levelBySlug, atLevel, DESTINATIONS, destBySlug, inDest } from './list-pages.js';

const BASE = 'https://oppmatcher.tech';
export const CHECKER_PATH = '/scholarships/checker/';
const TYPES = [['', 'All types'], ['Scholarship', 'Scholarships'], ['Fellowship', 'Fellowships'], ['Internship', 'Internships']];

export function parseParams(q = {}) {
  const s = k => String(q[k] || '').trim().toLowerCase();
  const country = countryBySlug(s('nationality')) || null;
  const level = levelBySlug(s('level')) || null;
  const dest = destBySlug(s('destination')) || null;
  const funding = s('funding') === 'full' ? 'full' : '';
  const open = s('open') === '1' ? '1' : '';
  const t = TYPES.find(([v]) => v && v.toLowerCase() === s('type'));
  return { country, level, dest, funding, open, type: t ? t[0] : '' };
}

const rank = x => ({ open: 0, soon: 1 }[phase(x.p)] ?? 2);
const byStatus = (a, b) => rank(a) - rank(b) || String(iso(a.p.application_close_date) || '9').localeCompare(String(iso(b.p.application_close_date) || '9'));

export function checkResults(params, data) {
  if (!params.country) return null;
  const r = classify(params.country, data.programmes.filter(curated), data.rules, data.routes);
  const keep = x =>
    (!params.level || atLevel(x.p, params.level)) &&
    (!params.dest || inDest(x.p, params.dest)) &&
    (!params.funding || /^fully funded$/i.test(String(x.p.funding_type || ''))) &&
    (!params.open || phase(x.p) !== 'other') &&
    (!params.type || String(x.p.opportunity_type || '').toLowerCase() === params.type.toLowerCase());
  return { named: r.named.filter(keep).sort(byStatus), open: r.open.filter(keep).sort(byStatus) };
}

const opt = (v, label, cur) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(label)}</option>`;
const table = xs => `<div class="tablewrap"><table><thead><tr><th>Programme</th><th>Type</th><th>Study or work in</th><th>Funding</th><th>Status</th></tr></thead><tbody>${xs.map(row).join('')}</tbody></table></div>`;

function form(p) {
  const sel = 'width:100%;padding:10px;border:1px solid #c7dcd8;border-radius:8px;font:inherit;background:#fff';
  const lab = (t, inner) => `<label style="display:block"><span style="display:block;font-weight:700;margin-bottom:4px">${t}</span>${inner}</label>`;
  return `<form method="get" action="${CHECKER_PATH}" class="panel" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;align-items:end;margin:22px 0">` +
    lab('Your nationality', `<select name="nationality" required style="${sel}"><option value="">Choose a country…</option>${[...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name)).map(c => opt(c.slug, c.name, p.country?.slug || '')).join('')}</select>`) +
    lab('Study level', `<select name="level" style="${sel}">${opt('', 'Any level', p.level?.slug || '')}${LEVELS.map(l => opt(l.slug, l.name, p.level?.slug || '')).join('')}</select>`) +
    lab('Where you want to go', `<select name="destination" style="${sel}">${opt('', 'Anywhere', p.dest?.slug || '')}${DESTINATIONS.map(d => opt(d.slug, d.name, p.dest?.slug || '')).join('')}</select>`) +
    lab('Type', `<select name="type" style="${sel}">${TYPES.map(([v, l]) => opt(v.toLowerCase(), l, p.type.toLowerCase())).join('')}</select>`) +
    lab('Funding', `<select name="funding" style="${sel}">${opt('', 'Any funding', p.funding)}${opt('full', 'Fully funded only', p.funding)}</select>`) +
    lab('Status', `<select name="open" style="${sel}">${opt('', 'Include closed / reopening', p.open)}${opt('1', 'Open or opening soon only', p.open)}</select>`) +
    `<button type="submit" class="button" style="border:0;cursor:pointer;padding:12px 18px;font-size:1rem">Check my eligibility</button></form>`;
}

export const CHECKER_FAQ = [
  { q: 'How does the scholarship eligibility checker work?', a: 'For each programme we record which nationalities the official rules accept: open worldwide, open to everyone except certain countries, or limited to a named list. The checker applies those rules to your nationality, then filters by level, destination, type, funding and status.' },
  { q: 'Does a match mean I will qualify?', a: 'No. Nationality is only the first test. Each programme also has its own academic, age, work-experience and language requirements, so open the programme page and the official link before you apply.' },
  { q: 'Is it free? Do I need an account?', a: 'It is free, needs no account, and we do not store what you select.' },
  { q: 'Why are some programmes missing?', a: 'Only programmes we have reviewed against their official pages are included. Unreviewed automatic listings are left out until a person checks them.' },
];

export function renderChecker(params, results) {
  const asked = !!params.country;
  const total = results ? results.named.length + results.open.length : 0;
  const desc = 'Free scholarship eligibility checker: pick your nationality and study level to see scholarships, fellowships and internships whose official rules accept you. No sign-up.';
  const bits = asked ? [params.level?.name, params.dest ? 'in ' + params.dest.name : '', params.funding ? 'fully funded' : '', params.open ? 'open now' : ''].filter(Boolean).join(', ') : '';
  const resultsHtml = !asked ? '' : (
    `<h2 id="results">${total} programme${total === 1 ? '' : 's'} accept ${esc(params.country.adj)} citizens${bits ? ' (' + esc(bits) + ')' : ''}</h2>` +
    (total === 0 ? `<p>No reviewed programme matches all of these filters. Try "Any level" or "Anywhere", or include closed programmes to see what reopens next.</p>` : '') +
    (results.named.length ? `<h3>Open to ${esc(params.country.name)} by name (${results.named.length})</h3><p>These programmes list ${esc(params.country.name)} specifically, so there may be fewer competitors and a country-specific route.</p>${table(results.named)}` : '') +
    (results.open.length ? `<h3>Open to all or most nationalities (${results.open.length})</h3>${table(results.open)}` : '') +
    (total ? `<p><a href="/scholarships/for/${esc(params.country.slug)}/">All scholarships for ${esc(params.country.adj)} students →</a> · <a href="/deadlines/calendar/${esc(params.country.slug)}/">Subscribe to the ${esc(params.country.adj)} deadline calendar →</a></p>` : '')
  );
  const body = TABLE_CSS +
    `<p class="crumbs"><a href="/">Home</a> › <a href="/scholarships/">Scholarships</a> › Eligibility checker</p>` +
    `<p class="tag">Free · no sign-up · official rules only</p>` +
    `<h1>Which scholarships can I apply for?</h1>` +
    `<p class="lead">Choose your nationality to see the scholarships, fellowships and internships whose official eligibility rules accept you. Each result links to the official source.</p>` +
    form(params) + resultsHtml +
    `<aside class="warn"><strong>Nationality is only the first check.</strong> Grades, age, work experience, language tests and deadlines differ by programme and sometimes by country route. Confirm every requirement on the official page before applying.</aside>` +
    `<section class="faq"><h2>About the checker</h2>${CHECKER_FAQ.map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}</section>` +
    `<div class="related"><h2>Browse instead</h2><p><a href="/scholarships/for/">Scholarships by nationality</a> <a href="/scholarships/fully-funded/">Fully funded scholarships</a> <a href="/scholarships/closing-soon/">Closing soon</a> <a href="/deadlines/calendar/">Deadline calendar</a></p></div>`;
  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'OppMatcher scholarship eligibility checker', url: BASE + CHECKER_PATH, applicationCategory: 'EducationalApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: CHECKER_FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Scholarships', '/scholarships/'], ['Eligibility checker', CHECKER_PATH]].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: BASE + u })) },
  ];
  const title = asked ? `Scholarships for ${params.country.adj} Students: Eligibility Results` : 'Scholarship Eligibility Checker: Which Can I Apply For?';
  return shell(title, desc, CHECKER_PATH, body, ld, asked ? 'noindex,follow' : 'index,follow');
}
