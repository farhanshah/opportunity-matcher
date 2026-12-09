import test from 'node:test';
import assert from 'node:assert/strict';
import { indexable, renderProgramme, sitemapEntries } from '../lib/programme-pages.js';
import { hubRows } from '../tools/build-programme-links.mjs';

const base = { title: 'Example Award', provider: 'Uni', opportunity_type: 'Scholarship', status: 'Open', official_source_url: 'https://example.org/a' };
const auto = { ...base, external_id: 'AUTO-ABC123' };
const checked = { ...base, title: 'Checked Award', external_id: 'AUTO-DEF456', last_recheck_outcome: 'manual_verified_2026-12-09: page' };
const curated = { ...base, title: 'Curated Award', external_id: 'SCH-001' };

test('unreviewed auto records are not indexable; curated and hand-checked ones are', () => {
  assert.equal(indexable(auto), false);
  assert.equal(indexable(checked), true);
  assert.equal(indexable(curated), true);
});
test('auto programme page carries noindex, curated page stays indexable', () => {
  assert.match(renderProgramme(auto), /<meta name="robots" content="noindex,follow">/);
  assert.match(renderProgramme(curated), /<meta name="robots" content="index,follow">/);
});
test('sitemap leaves out unreviewed auto records', () => {
  const xml = sitemapEntries([auto, checked, curated]);
  assert.ok(!xml.includes('auto-abc123'));
  assert.ok(xml.includes('auto-def456'));
  assert.ok(xml.includes('sch-001'));
});
test('static hubs only link auto records that were checked by hand', () => {
  const ids = hubRows([auto, { ...checked, manual: true }, curated]).map(r => r.external_id);
  assert.deepEqual(ids.sort(), ['AUTO-DEF456', 'SCH-001']);
});
