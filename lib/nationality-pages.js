// Public "Scholarships for <nationality> students" pages, built live from the
// stored country-scope eligibility rules and verified country routes.
// A page exists only when enough programmes NAME that country (explicit
// country lists or a country route); "open to any nationality" programmes are
// shown as a secondary list and never count towards that threshold, so pages
// can't become near-duplicates of each other.
import { esc, human, iso, pathFor, statusView, shell } from './programme-pages.js';

const BASE = 'https://oppmatcher.tech';
export const MIN_NAMED = 6;
// Lists this long are effectively 'all member states' and don't differentiate a nationality.
export const WIDE_LIST = 120;

// name, adjective used in headings, and other spellings found in official lists.
export const COUNTRIES = [
  ['pakistan', 'Pakistan', 'Pakistani'], ['india', 'India', 'Indian'], ['nigeria', 'Nigeria', 'Nigerian'],
  ['bangladesh', 'Bangladesh', 'Bangladeshi'], ['kenya', 'Kenya', 'Kenyan'], ['ghana', 'Ghana', 'Ghanaian'],
  ['ethiopia', 'Ethiopia', 'Ethiopian'], ['uganda', 'Uganda', 'Ugandan'], ['egypt', 'Egypt', 'Egyptian'],
  ['nepal', 'Nepal', 'Nepali'], ['sri-lanka', 'Sri Lanka', 'Sri Lankan'], ['indonesia', 'Indonesia', 'Indonesian'],
  ['philippines', 'Philippines', 'Filipino', ['The Philippines']], ['vietnam', 'Vietnam', 'Vietnamese', ['Viet Nam']],
  ['rwanda', 'Rwanda', 'Rwandan'], ['tanzania', 'Tanzania', 'Tanzanian', ['United Republic of Tanzania']],
  ['zambia', 'Zambia', 'Zambian'], ['zimbabwe', 'Zimbabwe', 'Zimbabwean'], ['malawi', 'Malawi', 'Malawian'],
  ['cameroon', 'Cameroon', 'Cameroonian'], ['south-africa', 'South Africa', 'South African'],
  ['myanmar', 'Myanmar', 'Myanmar', ['Burma']], ['cambodia', 'Cambodia', 'Cambodian'], ['morocco', 'Morocco', 'Moroccan'],
  ['sierra-leone', 'Sierra Leone', 'Sierra Leonean'], ['mozambique', 'Mozambique', 'Mozambican'],
  ['senegal', 'Senegal', 'Senegalese'], ['malaysia', 'Malaysia', 'Malaysian'], ['thailand', 'Thailand', 'Thai'],
  ['afghanistan', 'Afghanistan', 'Afghan'], ['bhutan', 'Bhutan', 'Bhutanese'], ['mongolia', 'Mongolia', 'Mongolian'],
  ['lesotho', 'Lesotho', 'Basotho'], ['botswana', 'Botswana', 'Botswanan'], ['namibia', 'Namibia', 'Namibian'],
  // Added 2026-12-20: countries named in stored eligibility rules, plus major student-source countries for the checker.
  ['tunisia', 'Tunisia', 'Tunisian'], ['algeria', 'Algeria', 'Algerian'], ['libya', 'Libya', 'Libyan'],
  ['sudan', 'Sudan', 'Sudanese'], ['south-sudan', 'South Sudan', 'South Sudanese'], ['somalia', 'Somalia', 'Somali'],
  ['liberia', 'Liberia', 'Liberian'], ['togo', 'Togo', 'Togolese'], ['benin', 'Benin', 'Beninese'],
  ['gambia', 'Gambia', 'Gambian', ['The Gambia']], ['guinea', 'Guinea', 'Guinean'], ['mali', 'Mali', 'Malian'],
  ['niger', 'Niger', 'Nigerien'], ['burkina-faso', 'Burkina Faso', 'Burkinabe'], ['cote-divoire', "Côte d'Ivoire", 'Ivorian', ["Cote d'Ivoire", 'Ivory Coast']],
  ['dr-congo', 'Democratic Republic of the Congo', 'Congolese (DRC)', ['DR Congo', 'DRC', 'Congo, Democratic Republic of the', 'Congo (DRC)']],
  ['burundi', 'Burundi', 'Burundian'], ['angola', 'Angola', 'Angolan'], ['madagascar', 'Madagascar', 'Malagasy'],
  ['eswatini', 'Eswatini', 'Eswatini', ['Swaziland']], ['mauritius', 'Mauritius', 'Mauritian'], ['gabon', 'Gabon', 'Gabonese'],
  ['turkey', 'Türkiye', 'Turkish', ['Turkey', 'Turkiye']], ['lebanon', 'Lebanon', 'Lebanese'], ['jordan', 'Jordan', 'Jordanian'],
  ['palestine', 'Palestine', 'Palestinian', ['Palestinian Territories', 'State of Palestine', 'Occupied Palestinian Territory']],
  ['syria', 'Syria', 'Syrian', ['Syrian Arab Republic']], ['iraq', 'Iraq', 'Iraqi'], ['yemen', 'Yemen', 'Yemeni'], ['iran', 'Iran', 'Iranian', ['Iran (Islamic Republic of)']],
  ['maldives', 'Maldives', 'Maldivian'], ['laos', 'Laos', 'Lao', ['Lao PDR', "Lao People's Democratic Republic"]],
  ['timor-leste', 'Timor-Leste', 'Timorese', ['East Timor']], ['papua-new-guinea', 'Papua New Guinea', 'Papua New Guinean'], ['fiji', 'Fiji', 'Fijian'],
  ['china', 'China', 'Chinese'], ['uzbekistan', 'Uzbekistan', 'Uzbek'], ['kazakhstan', 'Kazakhstan', 'Kazakh'],
  ['kyrgyzstan', 'Kyrgyzstan', 'Kyrgyz', ['Kyrgyz Republic']], ['tajikistan', 'Tajikistan', 'Tajik'],
  ['armenia', 'Armenia', 'Armenian'], ['azerbaijan', 'Azerbaijan', 'Azerbaijani'], ['georgia', 'Georgia', 'Georgian'],
  ['ukraine', 'Ukraine', 'Ukrainian'], ['moldova', 'Moldova', 'Moldovan', ['Republic of Moldova']],
  ['albania', 'Albania', 'Albanian'], ['bosnia-and-herzegovina', 'Bosnia and Herzegovina', 'Bosnian'],
  ['mexico', 'Mexico', 'Mexican'], ['brazil', 'Brazil', 'Brazilian'], ['colombia', 'Colombia', 'Colombian'],
  ['peru', 'Peru', 'Peruvian'], ['bolivia', 'Bolivia', 'Bolivian', ['Bolivia (Plurinational State of)']], ['ecuador', 'Ecuador', 'Ecuadorian'],
  ['jamaica', 'Jamaica', 'Jamaican'], ['haiti', 'Haiti', 'Haitian'],
].map(([slug, name, adj, aliases = []]) => ({ slug, name, adj, names: [name, ...aliases].map(n => n.toLowerCase()) }));
export const countryBySlug = slug => COUNTRIES.find(c => c.slug === slug);
export const pathForCountry = c => `/scholarships/for/${c.slug}/`;

const listOf = v => Array.isArray(v) ? v : Array.isArray(v?.countries) ? v.countries : null;
const norm = s => String(s || '').toLowerCase().replace(/^the\s+/, '').trim();

// rules: [{opportunity_id, value_json}] country_scope rules; routes: active country routes.
export function classify(country, programmes, rules, routes) {
  const names = country.names.map(norm);
  const has = arr => arr.some(x => names.includes(norm(x)));
  const scope = new Map(rules.map(r => [r.opportunity_id, r.value_json]));
  const routeFor = new Map();
  for (const r of routes) if (has([r.country_name])) routeFor.set(r.opportunity_id, r);
  const named = [], open = [];
  for (const p of programmes) {
    const v = scope.get(p.id), route = routeFor.get(p.id);
    const kind = Array.isArray(v) ? 'explicit_list' : String(v?.scope || '');
    if (route) { named.push({ p, route }); continue; }
    const arr = listOf(v);
    if (arr && /explicit_list/.test(kind) && has(arr)) { (arr.length >= WIDE_LIST ? open : named).push({ p }); continue; }
    if (kind === 'worldwide' || (kind === 'worldwide_except' && !has(listOf(v?.excluded) || v?.excluded || []))) open.push({ p });
  }
  const rank = x => { const k = statusView(x.p).kind; return k === 'open' ? 0 : k === 'unconfirmed' ? 1 : 2; };
  const byStatus = (a, b) => rank(a) - rank(b) || String(iso(a.p.application_close_date) || '9').localeCompare(String(iso(b.p.application_close_date) || '9'));
  return { named: named.sort(byStatus), open: open.sort(byStatus) };
}

const typeLabel = t => ({ Scholarship: 'Scholarship', Fellowship: 'Fellowship', Internship: 'Internship' }[t] || 'Programme');
export function row({ p, route }) {
  const st = statusView(p);
  // A future reopening date beats a route's text, which can describe last cycle.
  const reopen = st.reopen && !st.reopenPassed && st.kind !== 'open' ? 'Expected to reopen ' + human(st.reopen) : '';
  const when = reopen || route?.local_deadline_text || (st.close ? 'Deadline ' + human(st.close) : '');
  return `<tr><td><a href="${esc(pathFor(p))}">${esc(p.title)}</a><br><small>${esc(p.provider || '')}${route?.route_name ? ' · ' + esc(route.route_name) : ''}</small></td>` +
    `<td>${esc(typeLabel(p.opportunity_type))}</td><td>${esc(p.destination_country || '—')}</td><td>${esc(p.funding_type || '—')}</td>` +
    `<td><span class="state ${st.kind === 'open' ? '' : st.kind}">${esc(st.label)}</span>${when ? '<br><small>' + esc(when) + '</small>' : ''}</td></tr>`;
}
export const TABLE_CSS = '<style>table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #daeae7;border-radius:12px;overflow:hidden;margin:18px 0}th,td{text-align:left;padding:11px 13px;border-bottom:1px solid #e6f0ee;vertical-align:top;font-size:.95rem}th{background:#edf6f4;font-size:.8rem;text-transform:uppercase;letter-spacing:.06em}td small{color:#5b7478}.tablewrap{overflow-x:auto}@media(max-width:700px){table{min-width:640px}}</style>';

export function renderNationality(country, { named, open }, others = [], dests = []) {
  const openNow = named.filter(x => phase(x.p) === 'open').length, soonNow = named.filter(x => phase(x.p) === 'soon').length;
  const url = pathForCountry(country);
  const title = nationalityTitle(country);
  const funded = named.filter(x => /^fully funded$/i.test(String(x.p.funding_type || '')));
  const desc = `${named.length} scholarships, fellowships and internships that name ${country.name} as eligible (${funded.length} fully funded), plus ${open.length} open to almost any nationality. Checked against official sources.`;
  const checked = named.map(x => iso(x.p.last_verified_at)).filter(Boolean).sort().pop();
  const faq = nationalityFaq(country, named, open, funded);
  const body = TABLE_CSS +
    `<p class="crumbs"><a href="/">Home</a> › <a href="/scholarships/">Scholarships</a> › <a href="/scholarships/for/">By nationality</a> › ${esc(country.name)}</p>` +
    `<p class="tag">${named.length} programmes name ${esc(country.name)} · ${openNow} open now${soonNow ? ` · ${soonNow} opening soon` : ''}</p>` +
    `<h1>Scholarships and fellowships for ${esc(country.adj)} students</h1>` +
    `<p class="lead">Programmes in the OppMatcher catalogue whose official eligibility rules include citizens of ${esc(country.name)}, with the status and deadline from our latest check of the provider's own page.</p>` +
    (checked ? `<p class="updated">Statuses last checked against official pages: ${esc(human(checked))}.</p>` : '') +
    `<aside class="notice"><strong>How this list is built:</strong> a programme appears in the first table only when its official country list, or an application route specific to ${esc(country.name)}, includes it. Country lists change between cycles, so confirm eligibility on the official page before you apply.</aside>` +
    (dests.length ? `<p class="bydest"><strong>Narrow down:</strong> ` + dests.map(q => `<a href="/scholarships/for/${esc(country.slug)}/${esc(q.d.slug)}/">${esc(q.d.label)} (${q.n})</a>`).join(' · ') + ` · <a href="/scholarships/fully-funded/">Fully funded</a> · <a href="/scholarships/closing-soon/">Closing soon</a></p>` : `<p class="bydest"><a href="/scholarships/fully-funded/">Fully funded scholarships</a> · <a href="/scholarships/closing-soon/">Closing soon</a></p>`) +
    `<h2>Programmes that name ${esc(country.name)} as eligible (${named.length})</h2>` +
    `<div class="tablewrap"><table><thead><tr><th>Programme</th><th>Type</th><th>Study or work in</th><th>Funding</th><th>Status</th></tr></thead><tbody>${named.map(row).join('')}</tbody></table></div>` +
    (open.length ? `<h2>Also open to applicants from almost any country (${open.length})</h2><p>These programmes accept applicants from almost every country, ${esc(country.name)} included. Competition is global, so selection is usually harder.</p>` +
      `<div class="tablewrap"><table><thead><tr><th>Programme</th><th>Type</th><th>Study or work in</th><th>Funding</th><th>Status</th></tr></thead><tbody>${open.slice(0, 25).map(row).join('')}</tbody></table></div>` +
      (open.length > 25 ? `<p>See <a href="/opportunity">all ${open.length}+ programmes</a> for the full list.</p>` : '') : '') +
    `<section class="faq"><h2>Questions from ${esc(country.adj)} applicants</h2>` +
      faq.map(q => `<h3>${esc(q.q)}</h3><p>${esc(q.a)}</p>`).join('') + `</section>` +
    `<h2>Before you apply from ${esc(country.name)}</h2><ol>` +
    `<li><strong>Nationality, not residence.</strong> Most of these schemes check citizenship. Living in ${esc(country.name)} without citizenship, or holding a second nationality, can change your eligibility; read the official rules on dual nationality.</li>` +
    `<li><strong>Check the national route.</strong> Several government schemes are run through a local embassy, commission or nominating agency with its own earlier deadline. Where we know the ${esc(country.name)} route, it is shown under the programme name.</li>` +
    `<li><strong>Watch return conditions.</strong> Government scholarships often expect you to return home after the award. Read this before accepting.</li>` +
    `<li><strong>Never pay to apply.</strong> Official programmes on this page are free to apply for. Treat any agent asking for a fee or bank details as a warning sign.</li></ol>` +
    `<div class="related"><h2>More ways to search</h2><p><a href="/scholarships/any-university/">Scholarships you can use at any university</a> <a href="/scholarships/for/">Scholarships by nationality</a> <a href="/opportunity">All programmes</a> <a href="/tools/application-readiness">Free application checklist</a> <a href="/deadlines/calendar/${esc(country.slug)}/">${esc(country.adj)} deadline calendar</a></p>` +
    (others.length ? `<p>${others.map(c => `<a href="${esc(pathForCountry(c))}">${esc(c.adj)} students</a>`).join(' ')}</p>` : '') + `</div>`;
  return shell(title, desc, url, body, [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Scholarships', item: BASE + '/scholarships/' },
      { '@type': 'ListItem', position: 3, name: 'By nationality', item: BASE + '/scholarships/for/' },
      { '@type': 'ListItem', position: 4, name: country.name, item: BASE + url }] },
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: `Scholarships for ${country.adj} students`, url: BASE + url,
      mainEntity: { '@type': 'ItemList', numberOfItems: named.length, itemListElement: named.map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: BASE + pathFor(x.p), name: x.p.title })) } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(q => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })) }]);
}

// Year in the title: these lists are what a student applying in this cycle
// can use, so the 2027 intake is the honest label. Brand dropped if too long.
export function nationalityTitle(country, year = 2027) {
  const base = `Scholarships for ${country.adj} Students ${year}`;
  return (base + ' | OppMatcher').length <= 65 ? base + ' | OppMatcher' : base;
}

// Answers are built only from the rows on the page, so they cannot drift from it.
// 'open' = accepting now; 'soon' = stored as Opening Soon; anything else is not open.
export function phase(p) {
  if (statusView(p).kind !== 'open') return 'other';
  return /^opening/i.test(String(p.status || '')) ? 'soon' : 'open';
}
export function nationalityFaq(country, named, open, funded) {
  const names = xs => xs.slice(0, 5).map(x => x.p.title).join('; ');
  const live = named.filter(x => phase(x.p) === 'open');
  const fundedLive = funded.filter(x => phase(x.p) !== 'other');
  const upcoming = named.filter(x => phase(x.p) !== 'other').map(x => ({ x, c: statusView(x.p).close })).filter(y => y.c && y.c >= iso(new Date()))
    .sort((a, b) => a.c.localeCompare(b.c));
  const out = [{ q: `How many scholarships can ${country.adj} students apply for?`,
    a: `${named.length} programmes in the OppMatcher catalogue name ${country.name} in their official eligibility rules, and ${live.length} of them ${live.length === 1 ? 'is' : 'are'} accepting applications now. Another ${open.length} accept applicants from almost any country.` }];
  if (funded.length) out.push({ q: `Which fully funded scholarships accept ${country.adj} students?`,
    a: `${funded.length} of the programmes that name ${country.name} are listed as fully funded. ` +
      (fundedLive.length ? `Open now or opening soon: ${names(fundedLive)}. The others are closed or waiting for their next call.` : `None is open right now; the table shows when each is expected to reopen.`) +
      ` Check each official page for what "fully funded" covers.` });
  if (upcoming.length) out.push({ q: `Which deadline for ${country.adj} applicants comes next?`,
    a: `${upcoming[0].x.p.title} has the nearest recorded deadline, ${human(upcoming[0].c)}. National routes can close earlier than the main deadline.` });
  out.push({ q: `Do ${country.adj} students need to pay to apply?`,
    a: `No. The official programmes listed here are free to apply for. Treat any agent who asks for a fee or bank details as a warning sign.` });
  return out;
}

export function nationalitySitemapEntries(countries, lastmod) {
  return countries.map(c => `<url><loc>${esc(BASE + pathForCountry(c))}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>\n`).join('');
}

export async function loadNationalityData(sql) {
  const [programmes, rules, routes] = await Promise.all([
    sql`SELECT id, external_id, title, provider, opportunity_type, destination_country, funding_type, status,
          application_close_date, expected_reopen_date, last_verified_at, updated_at, last_recheck_outcome
        FROM opportunities WHERE coalesce(title,'')<>'' AND official_source_url ~ '^https://'`,
    sql`SELECT opportunity_id, value_json FROM opportunity_eligibility_rules WHERE rule_code='country_scope'`,
    sql`SELECT opportunity_id, country_name, route_name, local_deadline_text FROM opportunity_country_routes WHERE is_active=true AND country_name<>'*'`,
    // Study levels checked against each programme's official page (opportunity_study_levels).
    sql`SELECT opportunity_id, levels FROM opportunity_study_levels`.catch(() => []),
  ]).then(([programmes, rules, routes, levels]) => {
    const byId = new Map(levels.map(l => [l.opportunity_id, l.levels]));
    for (const p of programmes) p.study_levels = byId.get(p.id) || [];
    return [programmes, rules, routes];
  });
  return { programmes, rules, routes };
}
// A country gets its own page only if enough programmes name it AND its named list is
// not (nearly) the same as a country already kept, so neighbouring countries covered by
// the same regional awards don't produce duplicate pages. COUNTRIES order sets priority.
export const DUP_JACCARD = 0.9;
const jaccard = (a, b) => { let i = 0; for (const x of a) if (b.has(x)) i++; return i / (a.size + b.size - i || 1); };
const qcCache = new WeakMap();
export function qualifyingCountries(data) {
  if (qcCache.has(data)) return qcCache.get(data);
  const kept = [];
  for (const c of COUNTRIES) {
    const r = classify(c, data.programmes, data.rules, data.routes);
    if (r.named.length < MIN_NAMED) continue;
    const ids = new Set(r.named.map(x => x.p.id));
    if (kept.some(k => jaccard(k.ids, ids) >= DUP_JACCARD)) continue;
    kept.push({ c, r, ids });
  }
  qcCache.set(data, kept);
  return kept;
}
export const countryQualifies = (country, data) => qualifyingCountries(data).some(q => q.c === country);
