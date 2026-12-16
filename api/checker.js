// /scholarships/checker/ — server-rendered eligibility checker.
import { db } from '../lib/db.js';
import { withChrome } from '../lib/site-chrome.js';
import { loadNationalityData } from '../lib/nationality-pages.js';
import { parseParams, checkResults, renderChecker } from '../lib/checker-page.js';

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.setHeader('Allow', 'GET, HEAD'); return res.status(405).end('Method not allowed'); }
  const params = parseParams(req.query || {});
  try {
    const results = params.country ? checkResults(params, await loadNationalityData(db())) : null;
    if (params.country) res.setHeader('X-Robots-Tag', 'noindex');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(withChrome(renderChecker(params, results), 'scholarships/'));
  } catch (e) {
    console.error('checker', e?.message);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).send('Checker temporarily unavailable');
  }
}
