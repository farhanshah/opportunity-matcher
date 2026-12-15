// /deadlines/calendar/ (+ /<nationality>/) pages and their feed.ics subscriptions.
import { db } from '../lib/db.js';
import { withChrome } from '../lib/site-chrome.js';
import { loadCalendarData, eventsFor, countriesWithCalendars, renderCalendarPage, renderIcs, countryBySlug, MIN_COUNTRY_EVENTS } from '../lib/deadline-calendar.js';

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.setHeader('Allow', 'GET, HEAD'); return res.status(405).end('Method not allowed'); }
  const slug = String(req.query?.nationality || '').toLowerCase().replace(/\/+$/, '');
  const wantIcs = String(req.query?.format || '') === 'ics';
  const country = slug ? countryBySlug(slug) : null;
  if (slug && !country) { res.setHeader('X-Robots-Tag', 'noindex'); return res.status(404).send('No calendar for this nationality'); }
  try {
    const data = await loadCalendarData(db());
    const now = new Date();
    const events = eventsFor(country, data, now);
    const thin = country && events.filter(e => e.kind === 'deadline').length < MIN_COUNTRY_EVENTS;
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    if (wantIcs) {
      res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
      res.setHeader('Content-Disposition', `inline; filename="oppmatcher-deadlines${country ? '-' + country.slug : ''}.ics"`);
      res.setHeader('X-Robots-Tag', 'noindex');
      return res.status(200).send(renderIcs(events, country, now));
    }
    if (thin) res.setHeader('X-Robots-Tag', 'noindex');
    const others = countriesWithCalendars(data, now).filter(x => x.c !== country);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(withChrome(renderCalendarPage(country, events, others, now), 'deadlines/'));
  } catch (e) {
    console.error('deadline-calendar', e?.message);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).send('Calendar temporarily unavailable');
  }
}
