import test from 'node:test';
import assert from 'node:assert/strict';
import { renderLevel, renderDestination, LEVELS, DESTINATIONS, listSitemapEntries } from '../lib/list-pages.js';
import { renderCalendarPage, calendarSitemapEntries } from '../lib/deadline-calendar.js';
import { countryBySlug } from '../lib/nationality-pages.js';

// 22 Dec 2026 AdSense "low value content": templated combinations stay usable but are not indexed.
const pk = countryBySlug('pakistan'), empty = { named: [], open: [] };
const robots = html => html.match(/<meta name="robots" content="([^"]+)"/)[1];

test('country x level and country x destination pages are noindex,follow', () => {
  assert.equal(robots(renderLevel(pk, LEVELS[0], empty)), 'noindex,follow');
  assert.equal(robots(renderDestination(pk, DESTINATIONS[0], empty)), 'noindex,follow');
});

test('only the main calendar is indexable', () => {
  assert.equal(robots(renderCalendarPage(null, [], [])), 'index,follow');
  assert.equal(robots(renderCalendarPage(pk, [], [])), 'noindex,follow');
  const data = { programmes: [], rules: [], routes: [] };
  assert.equal(calendarSitemapEntries(data, '2026-12-22').match(/<loc>/g).length, 1);
  assert.doesNotMatch(listSitemapEntries(data, '2026-12-22'), /\/scholarships\/for\//);
});
