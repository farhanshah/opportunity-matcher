import test from 'node:test';
import assert from 'node:assert/strict';
import { parseParams, checkResults, renderChecker } from '../lib/checker-page.js';

const base = { official_source_url: 'https://x.org', destination_country: 'United Kingdom', opportunity_type: 'Scholarship', last_verified_at: '2026-12-10' };
const programmes = [
  { ...base, id: 1, external_id: 'SCH-1', title: 'PK only', status: 'Open', funding_type: 'Fully Funded', application_close_date: '2027-02-01', study_levels: ['masters'] },
  { ...base, id: 2, external_id: 'SCH-2', title: 'World', status: 'Open', funding_type: 'Partially Funded', application_close_date: '2027-03-01', study_levels: ['phd'] },
  { ...base, id: 3, external_id: 'SCH-3', title: 'India only', status: 'Open', funding_type: 'Fully Funded', study_levels: ['masters'] },
  { ...base, id: 4, external_id: 'AUTO-1', title: 'Unreviewed', status: 'Open', funding_type: 'Fully Funded', study_levels: ['masters'] },
];
const rules = [
  { opportunity_id: 1, value_json: { scope: 'explicit_list', countries: ['Pakistan'] } },
  { opportunity_id: 2, value_json: { scope: 'worldwide' } },
  { opportunity_id: 3, value_json: { scope: 'explicit_list', countries: ['India'] } },
  { opportunity_id: 4, value_json: { scope: 'worldwide' } },
];
const data = { programmes, rules, routes: [] };

test('parseParams ignores unknown values', () => {
  const p = parseParams({ nationality: 'Pakistan', level: 'bogus', funding: 'full', type: 'scholarship' });
  assert.equal(p.country.slug, 'pakistan'); assert.equal(p.level, null); assert.equal(p.funding, 'full'); assert.equal(p.type, 'Scholarship');
  assert.equal(parseParams({ nationality: 'atlantis' }).country, null);
});

test('results apply nationality rules and filters, excluding unreviewed', () => {
  const r = checkResults(parseParams({ nationality: 'pakistan' }), data);
  assert.deepEqual(r.named.map(x => x.p.external_id), ['SCH-1']);
  assert.deepEqual(r.open.map(x => x.p.external_id), ['SCH-2']);
  const m = checkResults(parseParams({ nationality: 'pakistan', level: 'phd' }), data);
  assert.deepEqual([...m.named, ...m.open].map(x => x.p.external_id), ['SCH-2']);
  const f = checkResults(parseParams({ nationality: 'pakistan', funding: 'full' }), data);
  assert.deepEqual([...f.named, ...f.open].map(x => x.p.external_id), ['SCH-1']);
});

test('landing is indexable; results are noindex with canonical to landing', () => {
  const land = renderChecker(parseParams({}), null);
  assert.match(land, /content="index,follow"/);
  assert.match(land, /<h1>Which scholarships can I apply for\?<\/h1>/);
  const p = parseParams({ nationality: 'pakistan' });
  const html = renderChecker(p, checkResults(p, data));
  assert.match(html, /content="noindex,follow"/);
  assert.match(html, /rel="canonical" href="https:\/\/oppmatcher\.tech\/scholarships\/checker\/"/);
  assert.match(html, /2 programmes accept Pakistani citizens/);
  assert.match(html, /<option value="pakistan" selected>/);
});
