import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { COUNTRIES, countryBySlug } from '../lib/nationality-pages.js';
import { DESTINATIONS, destBySlug, inDest, destinationSplit, destinationQualifies, renderDestination, fullyFunded, renderFullyFunded,
  closingSoon, renderClosingSoon, MIN_DEST_NAMED, MIN_DEST_TOTAL, CLOSING_DAYS } from '../lib/list-pages.js';

const day = n => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
const P = (i, extra) => ({ id: 'id' + i, external_id: 'SCH-' + i, title: 'Programme ' + i, provider: 'P', opportunity_type: 'Scholarship',
  status: 'Open', funding_type: 'Fully Funded', destination_country: 'United Kingdom', last_verified_at: day(-2), ...extra });
const programmes = [
  ...Array.from({ length: 5 }, (_, i) => P(i, { application_close_date: day(10 + i) })),
  ...Array.from({ length: 3 }, (_, i) => P(10 + i, {})),
  P(20, { status: 'Closed', application_close_date: day(-20) }),
  P(21, { funding_type: 'Funding Available', destination_country: 'United Kingdom / EBRD offices', status: 'Opening Soon', application_close_date: day(90) }),
  P(22, { destination_country: 'Hybrid / UK components' }),
];
const rules = [...[0, 1, 2, 3, 4, 20, 21].map(i => ({ opportunity_id: 'id' + i, value_json: { scope: 'explicit_list', countries: ['Pakistan'] } })),
  ...[10, 11, 12].map(i => ({ opportunity_id: 'id' + i, value_json: { scope: 'worldwide' } }))];
const data = { programmes, rules, routes: [] };
const pk = countryBySlug('pakistan'), uk = destBySlug('uk');
const faqMatches = html => {
  const ld = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m => JSON.parse(m[1])).find(x => x['@type'] === 'FAQPage');
  for (const q of ld.mainEntity) assert.ok(html.includes('<h3>' + q.name.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;') + '</h3>'), q.name);
};

test('destination matching uses the first destination segment only', () => {
  assert.ok(inDest({ destination_country: 'United Kingdom / EBRD offices' }, uk));
  assert.ok(!inDest({ destination_country: 'Hybrid / UK components' }, uk));
});

test('nationality x destination pages need enough named and total programmes', () => {
  const s = destinationSplit(pk, uk, data);
  assert.equal(s.named.length, 7); assert.equal(s.open.length, 3);
  assert.ok(destinationQualifies(s));
  assert.ok(!destinationQualifies({ named: s.named.slice(0, MIN_DEST_NAMED - 1), open: s.open.concat(s.open, s.open) }), 'too few named');
  assert.ok(!destinationQualifies({ named: s.named.slice(0, MIN_DEST_NAMED), open: [] }) || MIN_DEST_NAMED >= MIN_DEST_TOTAL);
  const html = renderDestination(pk, uk, s);
  assert.match(html, /<link rel="canonical" href="https:\/\/oppmatcher\.tech\/scholarships\/for\/pakistan\/uk\/">/);
  assert.match(html, /8 open now · 1 opening soon/); assert.doesNotMatch(html, /\b1 are\b/);
  faqMatches(html);
  const api = readFileSync(new URL('../api/programme-page.js', import.meta.url), 'utf8');
  assert.match(api, /!destinationQualifies\(split\)\) \{ res\.setHeader\('X-Robots-Tag', 'noindex'\); return res\.status\(404\)/);
});

test('every possible title fits in 65 characters', () => {
  for (const c of COUNTRIES) for (const d of DESTINATIONS) {
    const t = renderDestination(c, d, { named: [], open: [] }).match(/<title>([^<]*)<\/title>/)[1].replace(/&amp;/g, '&');
    assert.ok(t.length <= 65, t);
  }
});

test('fully funded page lists only fully funded programmes, open first', () => {
  const xs = fullyFunded(programmes);
  assert.ok(xs.every(x => x.p.funding_type === 'Fully Funded'));
  const html = renderFullyFunded(xs);
  assert.ok(html.indexOf('Open now (') < html.indexOf('Closed or waiting'));
  assert.ok(!html.includes('Programme 21'));
  faqMatches(html);
  const t = html.match(/<title>([^<]*)<\/title>/)[1].replace(/&amp;/g, '&'); assert.ok(t.length <= 65, t);
});

test('closing soon keeps only open or opening programmes with a deadline in the window, nearest first', () => {
  const xs = closingSoon(programmes);
  assert.deepEqual(xs.map(x => x.p.external_id), ['SCH-0', 'SCH-1', 'SCH-2', 'SCH-3', 'SCH-4']);
  assert.ok(CLOSING_DAYS < 90, 'the 90-day item stays out');
  faqMatches(renderClosingSoon(xs));
  const api = readFileSync(new URL('../api/programme-page.js', import.meta.url), 'utf8');
  assert.match(api, /renderClosingSoon\(xs\), xs\.length < MIN_CLOSING/);
});

test('new list pages are routed and in the dynamic sitemap', () => {
  const v = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  for (const src of ['/scholarships/fully-funded/', '/scholarships/closing-soon/', '/scholarships/for/:nationality/:dest/'])
    assert.ok(v.rewrites.some(r => r.source === src), src);
  assert.match(readFileSync(new URL('../api/public-opportunities.js', import.meta.url), 'utf8'), /listSitemapEntries\(d,/);
});

test('vercel.json stays within Vercel schema limits', () => {
  const v = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  assert.ok(v.buildCommand.length <= 256, 'buildCommand must be 256 characters or fewer');
});

test('unreviewed auto-collected records stay off the list pages', async () => {
  const { curated } = await import('../lib/list-pages.js');
  const auto = { ...P(30, { application_close_date: day(5) }), external_id: 'AUTO-abc' };
  assert.ok(!curated(auto));
  assert.ok(curated({ ...auto, last_recheck_outcome: 'manual_verified_2026-12-05: official page' }));
  assert.ok(!closingSoon([auto]).length && !fullyFunded([auto]).length);
});

test('nationality x study level pages use verified levels and the same thresholds', async () => {
  const { levelBySlug, levelSplit, renderLevel, atLevel } = await import('../lib/list-pages.js');
  const masters = levelBySlug('masters');
  const withLv = programmes.map((p, i) => ({ ...p, study_levels: i % 2 ? ['masters', 'phd'] : ['masters'] }));
  assert.ok(!atLevel({ study_levels: [] }, masters), 'no verified level means no listing');
  const s = levelSplit(pk, masters, { programmes: withLv, rules, routes: [] });
  assert.ok(destinationQualifies(s));
  const html = renderLevel(pk, masters, s);
  assert.match(html, /<link rel="canonical" href="https:\/\/oppmatcher\.tech\/scholarships\/for\/pakistan\/masters\/">/);
  faqMatches(html);
  for (const c of COUNTRIES) for (const l of ['masters', 'phd', 'undergraduate']) {
    const t = renderLevel(c, levelBySlug(l), { named: [], open: [] }).match(/<title>([^<]*)<\/title>/)[1];
    assert.ok(t.length <= 65, t);
  }
  const none = levelSplit(pk, masters, { programmes, rules, routes: [] });
  assert.equal(none.named.length + none.open.length, 0, 'records without study_levels never appear');
});
