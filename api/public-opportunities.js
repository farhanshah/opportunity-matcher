
import { db } from '../lib/db.js';
import { publishedState, categoryType, narrowFacts, publicSlug, safePublicSource, restrictionFromTitle } from '../lib/public-opportunity-seo.js';
import {liveCountries,countrySlug,COUNTRY_NAMES} from '../lib/country-opportunities.js';
import {sitemapEntries} from '../lib/programme-pages.js';
import {loadNationalityData,qualifyingCountries,nationalitySitemapEntries} from '../lib/nationality-pages.js';
import {listSitemapEntries} from '../lib/list-pages.js';
import {calendarSitemapEntries} from '../lib/deadline-calendar.js';
import {withChrome} from '../lib/site-chrome.js';

const BASE='https://oppmatcher.tech';
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const day=value=>{const d=new Date(value);return Number.isFinite(d.getTime())?d.toISOString().slice(0,10):''};
const deadlineLabel=row=>{
 const local=String(row?.raw_payload?.official_deadline_local||'').trim();
 return /^\d{1,2} [A-Za-z]+ 20\d{2}, \d{2}:\d{2} (?:EST|CAT|HKT|UTC[+-]\d{1,2})$/.test(local)
   ?local:day(row?.deadline_at);
};
const slug=row=>String(row.provider||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'-'+String(row.provider_job_id||'');
const path=row=>'/opportunities/'+slug(row);
function safeSource(raw){
  try {const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password&&u.hostname.includes('.')?u.href:''}
  catch{return ''}
}
function current(row,now=Date.now()){
  const checked=new Date(row.last_verified_at).getTime(),end=new Date(row.deadline_at).getTime();
  return row.status==='open'&&row.status_verified===true&&row.verification_level==='exact'&&
    /^[0-9]{3,15}$/.test(String(row.provider_job_id||''))&&
    String(row.provider||'').trim().length>0&&String(row.title||'').trim().length>=8&&
    safeSource(row.source_url)&&Number.isFinite(checked)&&checked>=now-7*86400000&&
    checked<=now+300000&&Number.isFinite(end)&&end>now;
}
async function getRows(){
  const sql=db();
  const rows=await sql`
    SELECT provider,provider_job_id,title,opportunity_type,location,work_mode,
           deadline_at,source_url,status,verification_level,status_verified,last_verified_at,
           closed_at, first_seen_at,
           jsonb_build_object('detail_evidence_quality',raw_payload->>'detail_evidence_quality',
             'minimum_education',raw_payload->>'minimum_education',
             'required_language',raw_payload->>'required_language',
             'official_deadline_local',facts->>'official_deadline_local') AS raw_payload
    FROM exact_vacancies
    WHERE status='open' AND status_verified=true AND verification_level='exact'
      AND deadline_at>now() AND source_url IS NOT NULL
      AND last_verified_at BETWEEN now()-INTERVAL '7 days' AND now()+INTERVAL '5 minutes'
    ORDER BY deadline_at ASC, last_verified_at DESC LIMIT 300
  `;
  return rows.filter(row=>current(row)&&publishedState(row)==='open');
}
async function getHistoricalRow(id){
  const jobId=id.split('-').at(-1),sql=db();
  const rows=await sql`
    SELECT provider,provider_job_id,title,opportunity_type,location,work_mode,
      deadline_at,source_url,status,verification_level,status_verified,last_verified_at,
      closed_at,first_seen_at,
      jsonb_build_object('detail_evidence_quality',raw_payload->>'detail_evidence_quality',
        'minimum_education',raw_payload->>'minimum_education',
        'required_language',raw_payload->>'required_language',
             'official_deadline_local',facts->>'official_deadline_local') AS raw_payload
    FROM exact_vacancies
    WHERE provider_job_id=${jobId}
      AND (status_verified=true OR verification_level='exact')
    LIMIT 30
  `;
  return rows.find(row=>slug(row)===id && safePublicSource(row.source_url))||null;
}
const css='*{box-sizing:border-box}body{margin:0;background:#f5faf8;color:#13343a;font:16px/1.6 system-ui,Arial,sans-serif}a{color:#08767c}header,footer{background:#10353b;color:white;padding:18px max(18px,calc((100vw - 1100px)/2))}header{display:flex;flex-wrap:wrap;gap:20px;align-items:center;justify-content:space-between}header a,footer a{color:white}nav{display:flex;flex-wrap:wrap;gap:15px}main{max-width:1050px;padding:40px 20px 80px;margin:auto}h1{font-size:clamp(2rem,4vw,3.1rem);line-height:1.12;margin:12px 0}h2{line-height:1.3}p{max-width:78ch}.lead{font-size:1.12rem;color:#46666a}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,295px),1fr));gap:18px;margin:28px 0}.card,.panel{background:#fff;border:1px solid #daeae7;border-radius:14px;padding:23px}.card h2{font-size:1.23rem}.tag{letter-spacing:.11em;text-transform:uppercase;font-size:.78rem;font-weight:bold;color:#08767c}.notice{padding:15px 19px;background:#e7f5f0;border-left:4px solid #08767c;margin:25px 0}.button{display:inline-block;background:#08767c;color:white;padding:10px 18px;text-decoration:none;border-radius:8px;font-weight:700} .state{display:inline-block;border-radius:99px;padding:6px 12px;font-size:.85rem;font-weight:750;background:#daf2e9;color:#00624a}.state.closed{background:#fff0dc;color:#855017}.state.unconfirmed{background:#eaf0f5;color:#3a5469}.related{margin-top:28px;padding:22px;border-radius:14px;background:#edf6f4}.related a{margin-right:18px}dt{font-weight:bold;margin-top:12px}dd{margin:0 0 14px}@media(max-width:600px){main{padding:25px 16px 50px}header,footer{padding:16px}}';
function trimSearchText(value,max=60){
 const text=String(value||'').replace(/\s+/g,' ').trim();
 if(text.length<=max)return text;
 const candidate=text.slice(0,Math.max(1,max-1));
 const breakAt=candidate.lastIndexOf(' ');
 return (breakAt>max*.55?candidate.slice(0,breakAt):candidate).trimEnd()+'…';
}
function detailMetaTitle(row,state){
 const id=String(row.provider_job_id||'').replace(/[^a-z0-9-]/gi,'').slice(0,12);
 const suffix=(id?' #'+id:'')+' | OppMatcher';
 const statePrefix=state==='closed'?'Closed: ':state==='open'?'':'Unconfirmed: ';
 return statePrefix+trimSearchText(row.title,Math.max(20,60-statePrefix.length-suffix.length))+suffix;
}
function detailMetaDescription(row,state){
 const restriction=restrictionFromTitle(row.title);
 const job=trimSearchText(row.title,restriction?39:62),provider=String(row.provider||'the provider').trim();
 const intro=state==='open'?'Verified posting':state==='closed'?'Archived posting':'Posting needing verification';
 const limit=restriction?trimSearchText(' Restriction: '+restriction+'.',52):'';
 return trimSearchText(intro+': '+job+' at '+provider+'.'+limit+' Check official eligibility and deadline.',155);
}

// "Nairobi, Kenya" -> [Nairobi, Kenya]. FAO writes "Country-City" ("Italy-Rome"), so a single
// hyphenated part is read as country then city, except for countries whose names contain a hyphen.
const HYPHEN_COUNTRIES=/^(timor-leste|guinea-bissau)$/i;
export function splitLocation(location){
  const parts=String(location).split(',').map(x=>x.trim()).filter(Boolean);
  if(parts.length===1&&!HYPHEN_COUNTRIES.test(parts[0])){const m=parts[0].match(/^([^-]+?)\s*-\s*([^-]+)$/);if(m)return [m[2].trim(),m[1].trim()];}
  return parts;
}
export function jobPostingSchema(row,now=Date.now()){
  // Only for an open, exact-verified vacancy with a real place and deadline.
  // Remote roles are skipped: Google needs applicant-location rules we do not record.
  if(publishedState(row,now)!=='open')return null;
  const location=String(row.location||'').replace(/\s+/g,' ').trim();
  const remote=/remote|home[- ]based|telecommut/i.test(String(row.work_mode||'')+' '+location);
  const posted=row.first_seen_at?day(row.first_seen_at):'',until=row.deadline_at?new Date(row.deadline_at):null;
  const title=String(row.title||'').trim();
  if(!title||!location||remote||!posted||!until||!Number.isFinite(until.getTime()))return null;
  // "Various locations" is not a place; Google would read it as the country.
  if(/^(various|multiple|several|tbd|to be (determined|confirmed))\b/i.test(location))return null;
  const parts=splitLocation(location);
  const facts=narrowFacts(row);
  const lines=[row.title+'. '+(row.opportunity_type||'Opportunity')+' with '+row.provider+' in '+location+'.',
    'Application deadline: '+(deadlineLabel(row)||day(row.deadline_at))+'.',
    facts.titleRestriction?'Restriction stated in the posting: '+facts.titleRestriction+'.':'',
    facts.education?'Education: '+facts.education:'',
    facts.language?'Language: '+facts.language:'',
    'Read the full official vacancy and apply on the provider website.'].filter(Boolean);
  const job={'@context':'https://schema.org','@type':'JobPosting',title,
    description:lines.map(l=>'<p>'+esc(l)+'</p>').join(''),
    identifier:{'@type':'PropertyValue',name:row.provider,value:String(row.provider_job_id)},
    datePosted:posted,validThrough:until.toISOString(),
    hiringOrganization:{'@type':'Organization',name:row.provider},
    jobLocation:{'@type':'Place',address:Object.assign({'@type':'PostalAddress'},
      parts.length>1?{addressLocality:parts[0]}:{},{addressCountry:parts.at(-1)})},
    directApply:false,url:BASE+path(row)};
  if(categoryType(row)==='internships')job.employmentType='INTERN';
  return job;
}
function shell(title,description,url,body,index=true,extra=null){
  const structured=JSON.stringify(extra?[{'@context':'https://schema.org','@type':'WebPage',name:title,url:BASE+url,description,
      isPartOf:{'@type':'WebSite',name:'OppMatcher',url:BASE}},extra]:{'@context':'https://schema.org','@type':'WebPage',name:title,url:BASE+url,description,
      isPartOf:{'@type':'WebSite',name:'OppMatcher',url:BASE}}).replace(/</g,'\\u003c');
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
  '<meta name="robots" content="'+(index?'index,follow':'noindex,follow')+'">'+
  '<link rel="canonical" href="'+esc(BASE+url)+'"><title>'+esc(title)+'</title>'+
  '<meta name="description" content="'+esc(description)+'">'+
  '<meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(description)+'">'+
  '<meta property="og:url" content="'+esc(BASE+url)+'">'+
  '<script type="application/ld+json">'+structured+'</script>'+
  '<link rel="icon" href="/brand-icon.svg" type="image/svg+xml">'+
  '<style>'+css+'</style></head><body>'+
  '<header><a href="/"><strong>OppMatcher</strong></a><nav aria-label="Main navigation"><a href="/scholarships/">Scholarships</a><a href="/internships/">Internships</a><a href="/fellowships/">Fellowships</a><a href="/exchange-programs/">Exchange</a><a href="/">Home</a><a href="/opportunity">All programmes</a><a href="/opportunities">Verified opportunities</a><a href="/blog/">Guides</a><a href="/tools/application-readiness">Free checklist</a><a href="/about">About</a><a href="/contact">Contact</a></nav></header>'+
  '<main>'+body+'</main><footer>© OppMatcher · Always check the latest official provider posting. <a href="/blog/methodology/">How we verify</a> · <a href="/tools/application-readiness">Free checklist</a> · <a href="/about">About</a> · <a href="/contact">Contact</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></footer></body></html>';
}
function directory(rows, category=''){
  const catLabels={internships:'Internships',fellowships:'Fellowships',scholarships:'Scholarships',other:'Other opportunities'};
  const name=catLabels[category]||'Verified internships and opportunities';
  const relevant=category?rows.filter(row=>categoryType(row)===category):rows;
  const counts={};
  for(const row of rows)counts[categoryType(row)]=(counts[categoryType(row)]||0)+1;
  const nav='<nav aria-label="Opportunity categories"><a href="/opportunities">All current listings</a>'+
    Object.entries(catLabels).filter(([key])=>counts[key]).map(([key,label])=>
      '<a href="/opportunities/'+esc(key)+'">'+esc(label)+' ('+counts[key]+')</a>').join('')+'</nav>';
  const cards=relevant.map(row=>'<article class="card"><p class="tag">'+esc(row.provider)+' · '+esc(row.opportunity_type||'Opportunity')+'</p>'+
    '<h2><a href="'+esc(path(row))+'">'+esc(row.title)+'</a></h2>'+
    '<p>'+esc(row.location||'See provider')+' · Deadline: '+esc(deadlineLabel(row))+'</p>'+
    (restrictionFromTitle(row.title)?'<p><strong>Eligibility restriction: '+esc(restrictionFromTitle(row.title))+'</strong></p>':'')+
    '<p>Official vacancy last checked: '+esc(day(row.last_verified_at))+'</p>'+
    '<a href="'+esc(path(row))+'">See posting facts and official source →</a></article>').join('');
  const body='<p class="tag">Recently checked individual postings</p><h1>'+esc(name)+'</h1>'+
    '<p class="lead">Explore currently verified openings with recorded deadlines and direct links to the official provider. New exact-verified records are published automatically.</p>'+
    '<div class="notice">These are individual vacancy records, not the entire OppMatcher programme catalogue. Verify eligibility and the latest deadline at the official provider website.</div>'+
    nav+
    (relevant.length?'<p>'+relevant.length+' current listing(s).</p><div class="grid">'+cards+'</div>':
      '<div class="panel"><h2>No currently verified '+esc(name.toLowerCase())+'</h2><p>We do not publish unverified, expired, or stale postings as open. Newly verified records will appear here automatically.</p></div>')+
    '<div class="related"><h2>Explore by location</h2><p><a href="/opportunities/countries">Countries with exact verified vacancies</a></p><h2>Application guidance</h2><p><a href="/blog/scholarship-eligibility-checklist/">Scholarship eligibility</a><a href="/blog/scholarship-application-documents/">Required documents</a><a href="/blog/international-internships-graduate-placements/">Internship applications</a></p></div>';
  return shell((category?name+' | ':'Verified Internships and Opportunities | ')+'OppMatcher',
    'Current source-verified '+(category||'internships and other opportunities')+' with locations, published deadlines and official application links.',
    category?'/opportunities/'+category:'/opportunities',body,!category||relevant.length>0);
}
function detail(row){
  const state=publishedState(row),open=state==='open';
  const closed=state==='closed',facts=narrowFacts(row);
  const heading=closed?'Closed':open?'Open, recently verified':'Verification needed';
  const className=closed?'closed':open?'':'unconfirmed';
  const category=categoryType(row);
  const evidence=[
    facts.titleRestriction?'<dt>Restriction stated in the posting title</dt><dd>'+esc(facts.titleRestriction)+'</dd>':'',
    facts.education?'<dt>Education requirement in captured official posting</dt><dd>'+esc(facts.education)+'</dd>':'',
    facts.language?'<dt>Language requirement in captured official posting</dt><dd>'+esc(facts.language)+'</dd>':''
  ].filter(Boolean).join('');
  const caution=closed
    ?'This opportunity is closed based on its recorded deadline or the provider status in our database. This is an archive of the earlier posting, not an invitation to apply.'
    :open
      ?'The individual official vacancy was checked recently. Requirements and the application link can still change, so confirm the latest details on the provider site.'
      :'This listing is awaiting a fresh provider check. It is not confirmed open and is not included in the live opportunities directory.';
  const sourceLabel=open?'Read full official posting and apply ↗':'View historical provider posting (may be unavailable) ↗';
  const source='<a class="'+(open?'button':'')+'" href="'+esc(safeSource(row.source_url))+'" target="_blank" rel="noopener noreferrer">'+sourceLabel+'</a>';
  const body='<p class="tag"><a href="/opportunity">All programmes</a><a href="/opportunities">Verified opportunities</a> / <a href="/opportunities/'+esc(category)+'">'+esc(category)+'</a></p>'+
    '<p class="state '+className+'">'+heading+'</p><h1>'+esc(row.title)+'</h1>'+
    '<p class="lead">'+esc(row.opportunity_type||'Opportunity')+' listing from '+esc(row.provider)+
    '. These are recorded vacancy facts, with the official provider remaining the source of truth.</p>'+
    '<div class="notice"><strong>'+heading+'.</strong> '+caution+'</div>'+
    '<section class="panel"><h2>Provider and application details</h2><dl>'+
    '<dt>Provider</dt><dd>'+esc(row.provider)+'</dd>'+
    '<dt>Reference</dt><dd>'+esc(row.provider_job_id)+'</dd>'+
    '<dt>Opportunity type</dt><dd>'+esc(row.opportunity_type||'Not stated')+'</dd>'+
    '<dt>Location</dt><dd>'+esc(row.location||'Check official notice')+'</dd>'+
    (row.work_mode?'<dt>Work arrangement on record</dt><dd>'+esc(row.work_mode)+'</dd>':'')+
    '<dt>Recorded deadline (official local time when available)</dt><dd>'+esc(deadlineLabel(row)||'Not established')+'</dd>'+
    '<dt>Last successful exact-posting check</dt><dd>'+esc(day(row.last_verified_at)||'Not recorded')+'</dd>'+
    evidence+'</dl>'+source+'</section>'+
    '<h2>Eligibility requirements</h2>'+
    (evidence?'<p>The specific requirements above were recorded in the posting evidence. Other eligibility rules may apply. </p>':'<p>Education, nationality, residence, language and work-authorisation requirements are not fully confirmed in the current record. We do not guess these conditions. </p>')+
    '<p>Check the official notice for programme-specific degree level, nationality and residence conditions, language skills and any experience requirements.</p>'+
    '<h2>How to apply</h2><ol><li>Check whether applications are still accepted by the official provider.</li>'+
    '<li>Read the specific vacancy instructions and confirm all eligibility rules.</li>'+
    '<li>Prepare the documents and complete the application on the provider website before its exact local deadline.</li></ol>'+
    '<p>'+(!open?'This archived or unconfirmed listing is retained for reference; do not treat it as currently accepting applications.':'OppMatcher does not accept applications on behalf of the provider.')+'</p>'+
    '<div class="related"><h2>Continue researching</h2><p><a href="/opportunities/'+esc(category)+'">More '+esc(category)+'</a><a href="/blog/scholarship-eligibility-checklist/">Eligibility checklist</a><a href="/blog/scholarship-application-documents/">Application documents</a><a href="/blog/international-internships-graduate-placements/">Internship guide</a></p></div>';
  return shell(detailMetaTitle(row,state),
    detailMetaDescription(row,state),
    path(row),body,open,jobPostingSchema(row));
}
function locationDirectory(rows,selected=''){
 const countries=liveCountries(rows);
 const match=countries.find(c=>c.slug===selected);
 const requested=COUNTRY_NAMES.find(name=>countrySlug(name)===selected);
 const isIndex=!selected;
 const title=isIndex?'Verified opportunities by location': 'Verified opportunities in '+(requested||selected);
 const result=isIndex?countries:match?[match]:[];
 const countryLinks=countries.map(c=>
  '<a href="/opportunities/country/'+esc(c.slug)+'">'+esc(c.name)+' ('+c.records.length+')</a>').join('');
 const cards=(!isIndex&&match?match.records:[]).map(row=>
  '<article class="card"><p class="tag">'+esc(row.provider)+' · '+esc(row.opportunity_type||'Opportunity')+'</p>'+
  '<h2><a href="'+esc(path(row))+'">'+esc(row.title)+'</a></h2>'+
  '<p>Official recorded location: '+esc(row.location)+'<br>Advertised deadline: '+esc(deadlineLabel(row))+'</p>'+
  (restrictionFromTitle(row.title)?'<p><strong>Restriction in title: '+esc(restrictionFromTitle(row.title))+'</strong></p>':'')+
  '<p>Last verified: '+esc(day(row.last_verified_at))+'</p>'+
  '<a href="'+esc(path(row))+'">Official vacancy record ↗</a></article>').join('');
 const intro='<p class="tag">Current official vacancies · country locations</p><h1>'+esc(title)+'</h1>'+
  '<p class="lead">These are individual recently verified vacancies whose official posting gives a specific work or study location. Location is not citizenship eligibility. Always check nationality, work authorisation, qualification and residence requirements at the provider.</p>';
 const placeName=requested||selected;
 const localityHelp='<section class="panel"><h2>'+esc(isIndex?'How country pages are selected':'How to assess a vacancy in '+placeName)+'</h2>'+
  '<p>Only individual postings with recent, official provider evidence and an identifiable location appear here. The count is not a forecast of all scholarships, programmes or internships available in the country. Some advertised programmes have no specific location and therefore do not appear in this country directory.</p>'+
  '<p>Before applying, open the official posting and check the location, country-of-citizenship restriction, permission to work or study, academic stage and any required language evidence. An internship based in a country is not necessarily open to that country’s citizens or to international applicants. Confirm the local closing time directly with the provider.</p>'+
  '<p>For broader research, explore the <a href="/scholarships/countries/">scholarships by destination hub</a>, the <a href="/internships/">internship topic hub</a>, and the <a href="/blog/scholarship-eligibility-checklist/">eligibility requirements guide</a>. These pages help with preparation but do not override official vacancy rules.</p></section>';
 const body=intro+localityHelp+(isIndex?
  '<h2>Countries with verified live postings</h2>'+
  (countryLinks?'<nav class="filters" aria-label="Locations">'+countryLinks+'</nav>':
   '<div class="panel">No country-specific vacancies are currently verified. We do not manufacture results.</div>'):
  '<p><a href="/opportunities/countries">All current countries</a> · <a href="/opportunities">All current verified openings</a></p>'+
  (cards?'<div class="grid">'+cards+'</div>':
   '<div class="panel"><h2>No currently verified vacancy in this country</h2><p>Other official programme pages may exist, but their current deadlines and eligibility are not fully verified. Try the worldwide official source directory.</p></div>'))+
  '<div class="related"><h2>Search beyond this location</h2><p><a href="/latest">Worldwide verified and source-confirmed programmes</a><a href="/worldwide">Official programmes under review</a><a href="/blog/scholarship-eligibility-nationality-rules/">Nationality eligibility guide</a></p></div>';
 return shell(title+' | OppMatcher',
  isIndex?'Explore countries with recently verified official vacancies. Compare locations, provider requirements and current deadlines.':'Check recently verified postings in '+placeName+'. Compare location, nationality restrictions and official application deadlines.',
  isIndex?'/opportunities/countries':'/opportunities/country/'+selected,body,
  isIndex?countries.length>0:Boolean(match?.records.length));
}
function sitemap(rows,programmes=[]){
  const categories=[...new Set(rows.map(categoryType))];
  const prefix='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
    '<url><loc>'+BASE+'/opportunities</loc></url>\n'+
    '<url><loc>'+BASE+'/latest</loc></url>\n';
  const countries=liveCountries(rows);
  return prefix+categories.map(category=>'<url><loc>'+BASE+'/opportunities/'+category+'</loc></url>\n').join('')+
    (countries.length?'<url><loc>'+BASE+'/opportunities/countries</loc></url>\n':'')+
    countries.map(c=>'<url><loc>'+BASE+'/opportunities/country/'+esc(c.slug)+'</loc></url>\n').join('')+
    rows.map(row=>'<url><loc>'+esc(BASE+path(row))+'</loc><lastmod>'+esc(day(row.last_verified_at))+'</lastmod></url>\n').join('')+
    // Every catalogue programme page (/opportunity/<slug>), lastmod = last verification/update.
    sitemapEntries(programmes)+
    '</urlset>\n';
}
export default async function handler(req,res){
  if(req.method!=='GET'){res.setHeader('Allow','GET');return res.status(405).end('Method not allowed')}
  const format=String(req.query?.format||''),id=String(req.query?.id||''),category=String(req.query?.category||''),
    country=String(req.query?.country||''),countryIndex=req.query?.countryIndex==='1';
  try{
    if(id){
      res.setHeader('Content-Type','text/html; charset=utf-8');
      res.setHeader('Cache-Control','public, s-maxage=90, stale-while-revalidate=120');
      if(!/^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9]{3,15}$/.test(id)){
        res.setHeader('X-Robots-Tag','noindex');return res.status(404).send('Opportunity not found');
      }
      const row=await getHistoricalRow(id);
      if(!row){res.setHeader('X-Robots-Tag','noindex');return res.status(404).send('No published opportunity record found')}
      if(publishedState(row)!=='open')res.setHeader('X-Robots-Tag','noindex');
      return res.status(200).send(withChrome(detail(row),'opportunities/'));
    }
    if(category&&!['internships','fellowships','scholarships','other'].includes(category)){
      res.setHeader('X-Robots-Tag','noindex');return res.status(404).send('Category not found');
    }
    const rows=await getRows();
    if(format==='sitemap'){
      res.setHeader('Content-Type','application/xml; charset=utf-8');
      res.setHeader('Cache-Control','public, s-maxage=300, stale-while-revalidate=300');
      const programmes=await db()`SELECT external_id,title,last_verified_at,updated_at,last_recheck_outcome FROM opportunities
        WHERE coalesce(title,'')<>'' AND official_source_url ~ '^https://' ORDER BY external_id`;
      // Nationality pages exist only for countries with enough named programmes.
      let nat='';try{const d=await loadNationalityData(db());nat=nationalitySitemapEntries(qualifyingCountries(d).map(x=>x.c),new Date().toISOString().slice(0,10))+listSitemapEntries(d,new Date().toISOString().slice(0,10))+calendarSitemapEntries(d,new Date().toISOString().slice(0,10))+'<url><loc>https://oppmatcher.tech/scholarships/checker/</loc></url>\n'}catch(e){console.error('nationality sitemap',e?.message)}
      return res.status(200).send(sitemap(rows,programmes).replace('</urlset>',nat+'</urlset>'));
    }
    res.setHeader('Content-Type','text/html; charset=utf-8');
    res.setHeader('Cache-Control','public, s-maxage=120, stale-while-revalidate=180');
    if(country||countryIndex){
      if(country&&(!/^[a-z]+(?:-[a-z]+)*$/.test(country)||
        !COUNTRY_NAMES.some(name=>countrySlug(name)===country))){
        res.setHeader('X-Robots-Tag','noindex');return res.status(404).send('Location not found');
      }
      const countryMatches=liveCountries(rows);
      if(!countryMatches.length || (country&&!countryMatches.some(c=>c.slug===country)))
        res.setHeader('X-Robots-Tag','noindex');
      return res.status(200).send(withChrome(locationDirectory(rows,country),'opportunities/'));
    }
    if(category&&!rows.some(row=>categoryType(row)===category))res.setHeader('X-Robots-Tag','noindex');
    return res.status(200).send(withChrome(directory(rows,category),'opportunities/'));
  }catch(e){
    console.error('Public SEO opportunity page unavailable',e?.message);
    // Temporary outage: ask crawlers to retry; never send noindex, which
    // de-indexes the pages (this happened during the 19-23 Nov 2026 outage).
    res.setHeader('Cache-Control','no-store');res.setHeader('Retry-After','900');
    return res.status(503).send('Opportunity listings temporarily unavailable');
  }
}
