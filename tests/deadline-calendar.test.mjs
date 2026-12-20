import test from 'node:test';
import assert from 'node:assert/strict';
import { calendarEvents, eventsFor, renderIcs, renderCalendarPage, fold, subscribeLinks, calendarSitemapEntries } from '../lib/deadline-calendar.js';
import { countryBySlug } from '../lib/nationality-pages.js';

const now = new Date('2026-12-15T10:00:00Z');
const base = { official_source_url: 'https://example.org/x', last_verified_at: '2026-12-10', funding_type: 'Fully funded', destination_country: 'UK' };
const P = [
  { ...base, id: 1, external_id: 'SCH-1', title: 'Alpha, Award; Big', status: 'Open', application_close_date: '2027-01-20' },
  { ...base, id: 2, external_id: 'SCH-2', title: 'Beta', status: 'Opening Soon', application_open_date: '2027-02-01', application_close_date: '2027-04-01' },
  { ...base, id: 3, external_id: 'SCH-3', title: 'Closed one', status: 'Closed', application_close_date: '2027-03-01' },
  { ...base, id: 4, external_id: 'SCH-4', title: 'Past', status: 'Open', application_close_date: '2026-11-01' },
  { ...base, id: 5, external_id: 'AUTO-9', title: 'Unreviewed', status: 'Open', application_close_date: '2027-01-05' },
  { ...base, id: 6, external_id: 'AUTO-10', title: 'Reviewed', status: 'Open', application_close_date: '2027-01-06', last_recheck_outcome: 'manual_verified_2026-12-01: ok' },
];

test('only reviewed, non-closed, future dates become events', () => {
  const ev = calendarEvents(P, now);
  assert.deepEqual(ev.map(e => e.p.external_id + ':' + e.kind), ['AUTO-10:deadline', 'SCH-1:deadline', 'SCH-2:opens', 'SCH-2:deadline']);
});

test('nationality filter uses country_scope rules', () => {
  const pk = countryBySlug('pakistan');
  const rules = [{ opportunity_id: 1, value_json: { scope: 'explicit_list', countries: ['Pakistan'] } }, { opportunity_id: 2, value_json: { scope: 'explicit_list', countries: ['India'] } }];
  const ev = eventsFor(pk, { programmes: P, rules, routes: [] }, now);
  assert.deepEqual([...new Set(ev.map(e => e.p.external_id))], ['SCH-1']);
});

test('ICS is valid-shaped: CRLF, folded, escaped, all-day, alarm', () => {
  const ics = renderIcs(calendarEvents(P, now), null, now);
  assert.match(ics, /^BEGIN:VCALENDAR\r\n/);
  assert.match(ics, /END:VCALENDAR\r\n$/);
  assert.ok(!/[^\r]\n/.test(ics), 'bare LF found');
  for (const line of ics.split('\r\n')) assert.ok(Buffer.byteLength(line) <= 75, 'line too long: ' + line);
  assert.ok(ics.includes('SUMMARY:Deadline: Alpha\\, Award\\; Big'));
  assert.match(ics, /DTSTART;VALUE=DATE:20270120\r\nDTEND;VALUE=DATE:20270121/);
  assert.match(ics, /UID:sch-1-deadline-20270120@oppmatcher\.tech/);
  assert.match(ics, /TRIGGER:-P14D/);
  assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 4);
});

test('fold keeps multibyte characters intact', () => {
  const s = 'DESCRIPTION:' + 'é'.repeat(80);
  const out = fold(s);
  assert.equal(out.replace(/\r\n /g, ''), s);
  for (const l of out.split('\r\n')) assert.ok(Buffer.byteLength(l) <= 75);
});

test('page has subscribe links and month groups', () => {
  const html = renderCalendarPage(null, calendarEvents(P, now), [], now);
  const l = subscribeLinks(null);
  assert.match(l.apple, /^webcal:\/\/oppmatcher\.tech\/deadlines\/calendar\/feed\.ics$/);
  assert.ok(html.includes('calendar.google.com/calendar/r?cid=webcal%3A%2F%2F'));
  assert.ok(html.includes('<h2>January 2027</h2>') && html.includes('<h2>February 2027</h2>'));
  assert.ok(!html.includes('Unreviewed'));
  assert.match(html, /<link rel="canonical" href="https:\/\/oppmatcher\.tech\/deadlines\/calendar\/"/);
});

test('sitemap lists main calendar', () => {
  assert.ok(calendarSitemapEntries({ programmes: P, rules: [], routes: [] }, '2026-12-15', now).includes('/deadlines/calendar/'));
});

test('country calendars need programmes that name the country, not just worldwide ones', async () => {
  const { countryCalendarQualifies } = await import('../lib/deadline-calendar.js');
  const pk = countryBySlug('pakistan');
  const mk = (id, close) => ({ ...base, id, external_id: 'SCH-' + id, title: 'T' + id, status: 'Open', application_close_date: close });
  const progs = Array.from({ length: 8 }, (_, i) => mk(100 + i, '2027-02-0' + (i + 1)));
  const worldwide = progs.map(p => ({ opportunity_id: p.id, value_json: { scope: 'worldwide' } }));
  assert.equal(countryCalendarQualifies(pk, { programmes: progs, rules: worldwide, routes: [] }, now), false);
  const named = progs.map(p => ({ opportunity_id: p.id, value_json: { scope: 'explicit_list', countries: ['Pakistan'] } }));
  assert.equal(countryCalendarQualifies(pk, { programmes: progs, rules: named, routes: [] }, now), true);
});
