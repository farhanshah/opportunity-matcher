import test from 'node:test';
import assert from 'node:assert/strict';
import { qualifyingCountries, countryQualifies, countryBySlug } from '../lib/nationality-pages.js';

const mk = id => ({ id, external_id: 'SCH-' + id, title: 'P' + id, status: 'Open', official_source_url: 'https://x.org' });
const programmes = Array.from({ length: 14 }, (_, i) => mk(i + 1));
const list = (ids, countries) => ids.map(id => ({ opportunity_id: id, value_json: { scope: 'explicit_list', countries } }));

test('a country whose named list duplicates an earlier country gets no page', () => {
  // Lesotho (earlier in COUNTRIES) and Togo share the same 7 programmes; Sudan has its own 7.
  const rules = [...list([1, 2, 3, 4, 5, 6, 7], ['Lesotho', 'Togo']), ...list([8, 9, 10, 11, 12, 13, 14], ['Sudan'])];
  const data = { programmes, rules, routes: [] };
  const slugs = qualifyingCountries(data).map(q => q.c.slug);
  assert.ok(slugs.includes('lesotho'));
  assert.ok(!slugs.includes('togo'));
  assert.ok(slugs.includes('sudan'));
  assert.equal(countryQualifies(countryBySlug('togo'), data), false);
});

test('countries below the named threshold get no page', () => {
  const data = { programmes, rules: list([1, 2, 3], ['Brazil']), routes: [] };
  assert.equal(countryQualifies(countryBySlug('brazil'), data), false);
});
