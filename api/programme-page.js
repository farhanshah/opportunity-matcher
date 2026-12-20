// Public, indexable programme pages: /opportunity and /opportunity/<slug>.
import { db } from '../lib/db.js';
import { renderProgramme, renderHub, externalIdFromSlug, slugFor, pathFor, indexable } from '../lib/programme-pages.js';
import { withChrome } from '../lib/site-chrome.js';
import { countryBySlug, classify, loadNationalityData, qualifyingCountries, countryQualifies, renderNationality } from '../lib/nationality-pages.js';
import { levelBySlug, levelSplit, qualifyingLevels, renderLevel, destBySlug, destinationSplit, destinationQualifies, qualifyingDestinations, renderDestination, fullyFunded, renderFullyFunded, closingSoon, renderClosingSoon, MIN_CLOSING } from '../lib/list-pages.js';

async function rows(sql) {
  return sql`
    SELECT external_id,title,provider,opportunity_type,destination_country,funding_type,status,
      application_open_date,application_close_date,expected_reopen_date,application_route,
      application_url,official_source_url,eligible_nationalities,education_levels,fields_of_study,
      minimum_gpa,minimum_age,maximum_age,work_experience_months,english_requirement,application_fee,
      benefits,eligibility_notes,last_verified_at,updated_at,last_recheck_outcome
    FROM opportunities
    WHERE coalesce(title,'')<>'' AND official_source_url ~ '^https://'
    ORDER BY external_id`;
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.setHeader('Allow', 'GET, HEAD'); return res.status(405).end('Method not allowed'); }
  const slug = String(req.query?.slug || '').toLowerCase();
  const nationality = String(req.query?.nationality || '').toLowerCase().replace(/\/+$/, '');
  try {
    const sql = db();
    const list = String(req.query?.list || '').toLowerCase();
    const destSlug = String(req.query?.dest || '').toLowerCase().replace(/\/+$/, '');
    const send = (html, noindex) => {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
      if (noindex) res.setHeader('X-Robots-Tag', 'noindex');
      return res.status(200).send(withChrome(html, 'scholarships/'));
    };
    if (list === 'fully-funded' || list === 'closing-soon') {
      const data = await loadNationalityData(sql);
      if (list === 'fully-funded') return send(renderFullyFunded(fullyFunded(data.programmes)));
      const xs = closingSoon(data.programmes);
      return send(renderClosingSoon(xs), xs.length < MIN_CLOSING);
    }
    if (nationality && levelBySlug(destSlug)) {
      const country = countryBySlug(nationality), level = levelBySlug(destSlug);
      const data = country && await loadNationalityData(sql);
      const split = data && countryQualifies(country, data) && levelSplit(country, level, data);
      if (!split || !destinationQualifies(split)) { res.setHeader('X-Robots-Tag', 'noindex'); return res.status(404).send('No page for this nationality and study level yet'); }
      const sib = qualifyingLevels(data).filter(q => q.c === country && q.l !== level).concat(qualifyingDestinations(data).filter(q => q.c === country));
      return send(renderLevel(country, level, split, sib));
    }
    if (nationality && destSlug) {
      const country = countryBySlug(nationality), dest = destBySlug(destSlug);
      const data = country && dest && await loadNationalityData(sql);
      const split = data && countryQualifies(country, data) && destinationSplit(country, dest, data);
      if (!split || !destinationQualifies(split)) { res.setHeader('X-Robots-Tag', 'noindex'); return res.status(404).send('No page for this nationality and destination yet'); }
      const sib = qualifyingDestinations(data).filter(q => (q.c === country) !== (q.d === dest) && (q.c === country || q.d === dest));
      return send(renderDestination(country, dest, split, sib));
    }
    if (nationality) {
      const country = countryBySlug(nationality);
      const data = country && await loadNationalityData(sql);
      const result = data && classify(country, data.programmes, data.rules, data.routes);
      if (!result || !countryQualifies(country, data)) { res.setHeader('X-Robots-Tag', 'noindex'); return res.status(404).send('No nationality page for this country yet'); }
      const others = qualifyingCountries(data).map(x => x.c).filter(c => c !== country);
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
      const dests = qualifyingLevels(data).filter(q => q.c === country).map(q => ({ d: { slug: q.l.slug, label: q.l.name }, n: q.n })).concat(qualifyingDestinations(data).filter(q => q.c === country));
      return res.status(200).send(withChrome(renderNationality(country, result, others, dests), 'scholarships/'));
    }
    const all = await rows(sql);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    // CDN keeps serving the last good copy for a day if the database is briefly unavailable.
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    if (!slug) return res.status(200).send(withChrome(renderHub(all.filter(indexable)), 'opportunity/'));
    const id = externalIdFromSlug(slug);
    const row = id && all.find(r => r.external_id === id);
    if (!row) { res.setHeader('X-Robots-Tag', 'noindex'); return res.status(404).send('Programme not found'); }
    if (slugFor(row) !== slug) { res.setHeader('Location', pathFor(row)); return res.status(301).end(); }
    const related = all.filter(r => r !== row && indexable(r) && r.opportunity_type === row.opportunity_type)
      .sort((a, b) => (a.destination_country === row.destination_country ? 0 : 1) - (b.destination_country === row.destination_country ? 0 : 1))
      .slice(0, 6);
    if (!indexable(row)) res.setHeader('X-Robots-Tag', 'noindex');
    return res.status(200).send(withChrome(renderProgramme(row, related), 'opportunity/'));
  } catch (e) {
    console.error('Programme page unavailable', e?.message);
    // Temporary outage: tell crawlers to come back, never to de-index.
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Retry-After', '900');
    return res.status(503).send('Temporarily unavailable – please try again shortly');
  }
}
