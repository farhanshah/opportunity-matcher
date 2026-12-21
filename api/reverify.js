import { db } from '../lib/db.js';
import { canonicalUrl, officialHostMatches, verifyCandidate } from '../lib/auto-discovery.js';
import { resolveOfficialRedirect } from '../lib/verification-redirects.js';
import {eligibilityRecheckCompatible} from '../lib/verification-eligibility.js';
import {verifyOfficialPage} from '../lib/verification-v2.js';
import {recheckUpdate,v2Evidence,v2Confidence} from '../lib/publish-v2.js';

const BATCH = 12;
const CONCURRENCY = 6;
function allowed(req) {
  return Boolean(process.env.CRON_SECRET) && req.headers.authorization === 'Bearer ' + process.env.CRON_SECRET;
}

async function getProviderHtml(raw) {
  const original=canonicalUrl(raw);
  if(!original) throw Error('Official URL invalid or not HTTPS');
  let current=original;
  const seenRedirects=new Set();
  for(let n=0;n<5;n++){
    if(seenRedirects.has(current))throw Error('Official provider redirect loop');
    seenRedirects.add(current);
    const r=await fetch(current,{redirect:'manual',signal:AbortSignal.timeout(8500),
      headers:{Accept:'text/html,application/xhtml+xml','User-Agent':'OpportunityMatcher-RecordVerification/1.0'}});
    if([301,302,303,307,308].includes(r.status)){
      // Security-validate each redirect, but keep its real path, including the trailing slash.
      // Canonicalization removes that slash and can otherwise create a false redirect loop.
      const next=resolveOfficialRedirect(r.headers.get('location'),current,original);
      current=next;continue;
    }
    if(!r.ok)throw Error('HTTP '+r.status);
    if(!/text\/html|application\/xhtml\+xml/i.test(r.headers.get('content-type')||''))throw Error('Non-HTML provider response');
    const size=Number(r.headers.get('content-length')||0);
    if(size>1800000)throw Error('Document exceeds safe size');
    const html=(await r.text()).slice(0,1000000);
    if(html.length<350)throw Error('Empty or unreadable provider document');
    return {html,url:current};
  }
  throw Error('Too many provider redirects');
}

// Tiered re-check against the record's own official URL. Updates ONLY the
// status, dates and verification timestamp; stored eligibility, nationality
// rules and country routes are never overwritten from page text.
async function applyTieredRecheck(sql,opp,page,v2){
  const change=recheckUpdate(opp,v2);
  if(!change)return {updated:false,outcome:'needs_evidence: '+[v2.decision,...(v2.reasons||[])].slice(0,4).join('; ')
    +(/varies/i.test(opp.status||'')?' (country-varying record left unchanged)':'')};
  const [routes]=await sql`
    SELECT count(*)::int AS count FROM opportunity_country_routes
    WHERE opportunity_id=${opp.id} AND is_active=true
  `;
  if(routes.count)return {updated:false,outcome:'needs_evidence: country-specific application routes need direct evidence'};
  const evidence=v2Evidence(v2,page.url);
  const [saved]=await sql`
    UPDATE opportunities SET status=${change.status},
      application_close_date=CASE WHEN ${Boolean(change.keepClose)}::boolean THEN application_close_date ELSE ${change.close}::date END,
      application_open_date=CASE WHEN ${Boolean(change.keepClose)}::boolean THEN application_open_date ELSE coalesce(${change.open}::date,application_open_date) END,
      expected_reopen_date=coalesce(${change.reopen||null}::date,expected_reopen_date),
      last_verified_at=now(),verification_confidence=${v2Confidence(v2)},updated_at=now()
    WHERE id=${opp.id} RETURNING id
  `;
  const quote=evidence.deadline_evidence||evidence.status_evidence||'';
  return {updated:Boolean(saved),outcome:saved
    ?'verified_current_cycle (v2 '+v2.decision+'): '+quote.slice(0,300)
    :'needs_evidence: update failed'};
}

async function checkOne(sql,opp){
  let outcome='needs_evidence';
  let updated=false;
  try{
    const page=await getProviderHtml(opp.official_source_url);
    const v2=verifyOfficialPage(page.html,page.url,opp.provider,new Date(),{knownType:opp.opportunity_type||''});
    const report=v2.v1Full||verifyCandidate(page.html,page.url,opp.provider);
    const lower=v=>String(v||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
    if(!report.verified){
      ({outcome,updated}=await applyTieredRecheck(sql,opp,page,v2));
    } else if(lower(report.record.title)!==lower(opp.title)){
      outcome='needs_evidence: programme title mismatch';
    } else {
      // A matching name alone cannot confirm a different award, funding package
      // or destination. Only label the record verified when these basic
      // programme identity facts agree with the provider's explicit evidence.
      const oldType=String(opp.opportunity_type||'').toLowerCase().trim();
      const oldFunding=String(opp.funding_type||'').toLowerCase().trim();
      const oldDestination=String(opp.destination_country||'').toLowerCase().trim();
      const materialMismatch=Boolean(
        (oldType && oldType!==report.record.type.toLowerCase()) ||
        (oldFunding && oldFunding!==report.record.funding.toLowerCase()) ||
        (oldDestination && oldDestination!==report.record.destination.toLowerCase().trim())
      );
      // Only an exact country, degree and subject match can refresh a
      // verified timestamp. Legacy unknown values remain unverified.
      const sameEligibility=eligibilityRecheckCompatible(opp,report.record);
      if(materialMismatch || !sameEligibility){
        outcome='needs_evidence: verified source differs from stored eligibility';
      } else {
        // Country-specific paths are independently scoped, so a general
        // programme page must never overwrite their deadlines or rules.
        const [routes]=await sql`
          SELECT count(*)::int AS count FROM opportunity_country_routes
          WHERE opportunity_id=${opp.id} AND is_active=true
        `;
        if(routes.count){
          outcome='needs_evidence: country-specific application routes need direct evidence';
        }else{
          const r=report.record;
          const [saved]=await sql`
            UPDATE opportunities SET application_close_date=${r.deadline}, application_open_date=${r.openDate || null},
              status=${r.status},last_verified_at=now(),verification_confidence='high',
              updated_at=now()
            WHERE id=${opp.id} RETURNING id
          `;
          updated=Boolean(saved);
          outcome=updated?'verified_current_cycle':'needs_evidence: update failed';
        }
      }
    }
  }catch(e){outcome='retry_needed: '+String(e.message||e).slice(0,160)}
  await sql`
    UPDATE opportunities SET last_recheck_at=now(),
      last_recheck_outcome=${outcome.slice(0,500)}
    WHERE id=${opp.id}
  `;
  return {id:opp.external_id,outcome,updated};
}

export default async function handler(req,res){
  if(!['GET','POST'].includes(req.method)) return res.status(405).json({error:'Method not allowed'});
  if(!allowed(req)) return res.status(401).json({error:'Unauthorized'});
  res.setHeader('Cache-Control','no-store');
  try{
    const sql=db();
    // A definitively elapsed published closing date can be closed without
    // guessing the next cycle. Active country-specific routes are protected.
    const closed=await sql`
      UPDATE opportunities o SET status='Closed',updated_at=now()
      -- Any status that tells users applications are open or about to open
      -- ("Open", "Opening Soon", "Open / Varies by Country") is false once
      -- the recorded deadline has passed.
      WHERE o.status ~* '^(open|opening soon)($|[^a-z])' AND o.application_close_date < CURRENT_DATE
        AND NOT EXISTS(
          SELECT 1 FROM opportunity_country_routes r
          WHERE r.opportunity_id=o.id AND r.is_active=true
            AND r.application_close_date>=CURRENT_DATE
            AND lower(coalesce(r.status,'')) NOT IN ('closed','expired')
        )
      RETURNING o.external_id
    `;
    const records=await sql`
      SELECT id,external_id,title,provider,status,opportunity_type,funding_type,destination_country,official_source_url,eligible_nationalities,education_levels,fields_of_study
      FROM opportunities WHERE official_source_url IS NOT NULL AND official_source_url<>''
        -- A host that is refusing or rate-limiting multiple verified monitors
        -- must not consume scarce re-verification slots either.
        AND NOT EXISTS (
          SELECT 1 FROM monitored_sources blocked
          WHERE blocked.is_active=true
            AND lower(split_part(blocked.source_url,'/',3))=lower(split_part(official_source_url,'/',3))
          GROUP BY lower(split_part(blocked.source_url,'/',3))
          HAVING count(*) FILTER (WHERE blocked.last_http_status=429 AND blocked.last_checked_at > now()-interval '2 days') >= 1
             -- Sites that have refused every automated request for 30 days are
             -- checked by a person (admin "Manual checks"); retrying only
             -- overwrites the manual verification note with "HTTP 403".
             OR (count(*) FILTER (WHERE blocked.last_http_status IN (403,429)) >= 1
                 AND max(coalesce(blocked.last_success_at,'epoch'::timestamptz)) < now()-interval '30 days')
             OR count(*) FILTER (WHERE blocked.last_http_status=403 AND blocked.last_checked_at > now()-interval '7 days') >= 2
             OR count(*) FILTER (WHERE blocked.last_http_status=503 AND blocked.last_checked_at > now()-interval '24 hours') >= 3
        )
        -- A person checked this record against the official page in the last
        -- 30 days. The page parser has overwritten such checks before (KTH:
        -- results day stored as the deadline; Humboldt ICF: open call flipped
        -- to Expected to Reopen), so leave status and dates alone until the
        -- manual check is 30 days old. The expired-deadline closer above
        -- still applies to these records.
        AND NOT (coalesce(last_recheck_outcome,'') LIKE 'manual_verified%'
                 AND last_verified_at > now()-interval '30 days')
        -- Honour provider rate limits and inaccessible routes. Check eligible
        -- records first rather than retrying a known blocked page every 2h.
        AND (last_recheck_at IS NULL OR last_recheck_at <= now() -
          CASE
            WHEN last_recheck_outcome LIKE 'retry_needed: HTTP 403%' THEN interval '7 days'
            WHEN last_recheck_outcome LIKE 'retry_needed: HTTP 429%' THEN interval '2 days'
            WHEN last_recheck_outcome LIKE 'retry_needed: HTTP 503%' THEN interval '24 hours'
            WHEN last_recheck_outcome LIKE 'retry_needed: HTTP 404%' THEN interval '3 days'
            WHEN last_recheck_outcome LIKE 'retry_needed: %redirect%' THEN interval '3 days'
            WHEN last_recheck_outcome LIKE 'retry_needed: %timeout%' THEN interval '6 hours'
            ELSE interval '12 hours'
          END)
      ORDER BY last_recheck_at NULLS FIRST,external_id LIMIT ${BATCH}
    `;
    const results=[];
    for(let i=0;i<records.length;i+=CONCURRENCY){
      results.push(...await Promise.all(records.slice(i,i+CONCURRENCY).map(o=>checkOne(sql,o))));
    }
    return res.status(200).json({
      ok:true,expired_closed:closed.length,records_rechecked:results.length,
      source_verified:results.filter(x=>x.updated).length,
      needs_more_evidence:results.filter(x=>!x.updated).length,results,ran_at:new Date().toISOString()
    });
  }catch(e){console.error('Scheduled re-verification failure',e);
    return res.status(500).json({ok:false,error:'Re-verification failed safely'});
  }
}
