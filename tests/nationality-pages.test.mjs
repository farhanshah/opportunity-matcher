import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { COUNTRIES, classify, MIN_NAMED, WIDE_LIST, renderNationality, countryBySlug, nationalityTitle } from '../lib/nationality-pages.js';

const P = (id, ext, extra = {}) => ({ id, external_id: ext, title: 'Programme ' + ext, provider: 'P', opportunity_type: 'Scholarship', status: 'Open', ...extra });
const programmes = [P('a', 'SCH-1'), P('b', 'SCH-2'), P('c', 'SCH-3'), P('d', 'SCH-4'), P('e', 'SCH-5')];
const wide = Array.from({ length: WIDE_LIST }, (_, i) => 'Country ' + i).concat(['Kenya']);
const rules = [
  { opportunity_id: 'a', value_json: { scope: 'explicit_list', countries: ['Kenya', 'Ghana'] } },
  { opportunity_id: 'b', value_json: { scope: 'worldwide' } },
  { opportunity_id: 'c', value_json: { scope: 'worldwide_except', excluded: ['Kenya'] } },
  { opportunity_id: 'd', value_json: { scope: 'explicit_list', countries: wide } },
  { opportunity_id: 'e', value_json: { scope: 'provider_country_group', group: 'X members' } },
];
const routes = [{ opportunity_id: 'e', country_name: 'Kenya', route_name: 'Kenya route' }];

test('nationality classification uses only official country lists and verified routes', () => {
  const r = classify(countryBySlug('kenya'), programmes, rules, routes);
  assert.deepEqual(r.named.map(x => x.p.external_id).sort(), ['SCH-1', 'SCH-5'], 'explicit list + country route');
  assert.deepEqual(r.open.map(x => x.p.external_id).sort(), ['SCH-2', 'SCH-4'], 'worldwide and near-universal lists are secondary');
  assert.ok(!r.open.concat(r.named).some(x => x.p.external_id === 'SCH-3'), 'excluded nationality never listed');
  const g = classify(countryBySlug('ghana'), programmes, rules, routes);
  assert.deepEqual(g.named.map(x => x.p.external_id), ['SCH-1'], 'a group rule without a route does not name a country');
});

test('thin nationality pages are refused and the page is honest about how it is built', () => {
  assert.ok(MIN_NAMED >= 6);
  const api = readFileSync(new URL('../api/programme-page.js', import.meta.url), 'utf8');
  assert.match(api, /!countryQualifies\(country, data\)\) \{ res\.setHeader\('X-Robots-Tag', 'noindex'\); return res\.status\(404\)/);
  const html = renderNationality(countryBySlug('kenya'), classify(countryBySlug('kenya'), programmes, rules, routes));
  assert.match(html, /<link rel="canonical" href="https:\/\/oppmatcher\.tech\/scholarships\/for\/kenya\/">/);
  assert.match(html, /confirm eligibility on the official page/);
  assert.match(html, /Never pay to apply/);
  const faq = JSON.parse(html.match(/<script type="application\/ld\+json">(\{"@context":"https:\/\/schema.org","@type":"FAQPage".*?)<\/script>/)[1]);
  for (const q of faq.mainEntity) assert.ok(html.includes('<h3>' + q.name.replace(/&/g, '&amp;') + '</h3>'), 'FAQ schema matches visible text: ' + q.name);
  const title = html.match(/<title>([^<]*)<\/title>/)[1];
  assert.ok(title.length <= 65, title);
  for (const c of COUNTRIES) assert.ok(nationalityTitle(c).length <= 65, c.slug);
});

test('nationality pages are routed, in the dynamic sitemap and linked from the nationality hub', () => {
  const v = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  assert.ok(v.rewrites.some(r => r.source === '/scholarships/for/:nationality/' && /nationality=:nationality/.test(r.destination)));
  assert.match(readFileSync(new URL('../api/public-opportunities.js', import.meta.url), 'utf8'), /nationalitySitemapEntries\(qualifyingCountries/);
  assert.match(readFileSync(new URL('../scholarships/for/index.html', import.meta.url), 'utf8'), /href="\/scholarships\/for\/pakistan\/"/);
});
