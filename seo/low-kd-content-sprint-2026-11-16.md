# OppMatcher: low-difficulty, source-first content sprint
**Research date:** 16 November 2026 · **Primary metrics market:** United States (English) · **Source:** connected OpenSEO and Google Search Console.

## What the current first-party evidence shows
Search Console Web / 28 complete days, **17 Oct–13 Nov 2026**, grouped by `query,page`, returned **148 visible rows**, **one recorded click**. This is not all possible searches (private/anonymised queries can be omitted). Comparisons below are based on measured query-page results, not promises of rankings.

| GSC query | Matching URL | Impressions | Clicks | Mean position | Decision |
|---|---|---:|---:|---:|---|
| erasmus course catalogue 2026 | /blog/erasmus-mundus-course-catalogue-guide/ | 50 | 0 | 51.4 | Improve existing page later, do not add a duplicate 2026 page |
| requirements for scholarship application | /blog/scholarship-eligibility-checklist/ | 34 | 0 | 44.7 | Already expanded; measure after enough crawl time |
| scholarship criteria | /blog/scholarship-eligibility-checklist/ | 18 | 0 | 50.4 | Same intent cluster; no separate page |
| scholarship eligibility requirements | /blog/scholarship-eligibility-checklist/ | 16 | 0 | 18.4 | Near top 20; monitor CTR and position |
| erasmus mundus catalogue | /blog/erasmus-mundus-course-catalogue-guide/ | 15 | 0 | 50.9 | Focus existing article and accurate official programme catalogue |
| resume template for scholarship | /blog/scholarship-cv-format-for-students/ | 11 | 0 | 28.5 | Check currently noindex/editorial quality gate before promotion |
| overseas student placement | /blog/international-internships-graduate-placements/ | 10 | 0 | 75.8 | Lower priority until content intent is clearer |
| how to write statement of purpose for scholarship | /blog/scholarship-statement-of-purpose-examples/ | 10 | 0 | 89.4 | Lower-priority broad intent; avoid generic essay inflation |

## Keyword research: remote internships, US estimates
The connected OpenSEO keyword-ideas endpoint returned **149** suggestions for the seed “remote internships”. Filtered to four or more words, on-topic, and nominal keyword difficulty <= 20 where available.

| Keyword | Estimated monthly searches (US) | Difficulty (0–100) | Action |
|---|---:|---:|---|
| remote public health internships | 210 | 0 | **Published** official-source workstream guide |
| remote non profit internships | 70 | 2 | Research a distinct employer comparison; avoid duplicating broad remote guide |
| part time remote internships | 110 | 1 | Existing general remote-internship guide can answer schedule questions; new article only if distinct intent confirmed |
| remote computer science internships | 170 | 0 | Verify specific provider pathways before content |
| cyber security internships remote | 720 | 0 | High potential; verify official programmes and access rules first |
| graphic design internships remote | 480 | 0 | High potential; look for credible portfolio evidence and official hiring sources |
| data science internships remote | 210 | 0 | Research internship-specific entry criteria and project evidence |
| remote psychology internships for undergraduates | 70 | 0 | Exercise extra care: clinical supervision and placement credit differ from remote office roles |
| remote social work internships | 210 | 0 | Distinguish remote administrative work from supervised clinical or field placements |
| remote internships summer 2026 | 390 | 0 | **Do not target** as current 2026 dates have largely passed |
| online jobs no experience | 8,100 | 18 | **Exclude**: jobs, not internships; wrong content cluster |
| high paying jobs with no experience | 9,900 | 0 | **Exclude**: unrelated and misleading for our applicant niche |

**Important:** The head keyword “remote internships” had a previously saved US estimate of 4,400 searches and KD 4, while “remote internships for international students” returned about 20 monthly US searches and KD 29. These are different queries; do not transfer the head-term KD to the long tail.

An additional bulk metrics check found `application fee waiver for international students` US volume 10, KD **70**. The fee-waiver article is published for verified applicant usefulness, **not** because its measured KD is low.

## Search-result review on 16 November 2026
For **remote public health internships**, OpenSEO's blended Google SERP returned broad commercial job-board pages (Indeed, ZipRecruiter), a Reddit discussion about virtual internship credit, an Instagram result claiming implausible salary ranges, plus actual programme sites (SOPHE, NRHA and IMR). That suggests a useful opportunity for a fact-checked programme comparison. **It does not establish low domain rating**: DR/DA were not measured, and the multi-read SERP positions varied. Do not assert specific top-5 ranks as fixed.

## Changes committed in this sprint
- New: `/blog/application-fee-waiver-international-students/` — source-backed fee-waiver decision guide; 3 university policy sources; original SVG.
- Upgraded: `/blog/remote-internships-international-students/` — full official-source content replaced short editorial version; indexable, original SVG, published in index and sitemap.
- New: `/blog/remote-public-health-internships/` — official SOPHE, NRHA and IMR comparison; original SVG, indexable, published in index and sitemap.
- Internal linking: `/blog/`, `/internships/remote/`, `/blog/scholarship-application-documents/` and a contextual link from the remote international-student guide.
- All three updated pages date-modified **2026-11-16**; blog sitemap lastmod updated after new cards.

## Next operating rule
1. Research by actual applicant question, not a keyword count target. Reject unrelated or expired-year terms, unverifiable openings and content that would duplicate an existing page.
2. Check KD, search intent and SERP title specificity where supported; label unknown when unavailable. Do not claim a weak DR without real measurements.
3. Before publishing, use 2+ appropriate primary sources for programme-specific claims, one useful original comparison or worked example, a clear H1 and H2 hierarchy, accurate meta and canonical, meaningful original figure if explanatory, descriptive alt, and at least two relevant internal links.
4. A rushed 1,000-word draft is not sufficient by itself. Do not publish thin or unreviewed text just to accelerate indexing. For important financial, visa, eligibility or immigration claims, name the source and caveats.
5. Preserve honest `open/closed/unknown` status, country rules, `noindex` quality gates, `ads.txt` policy and AdSense load-once behaviour. Update sitemap `lastmod` only after substantive edits.
6. Run automated SEO and public-content quality checks and v5 public release QA after commits. Record any failures before claiming success. Live deployment needs separate confirmation.
7. Compare the same query-page data after 28–60 days. A page appearing in Search Console with impressions does not mean it is indexed for every keyword or moving up because of a single edit.

**Monitoring:** A separate weekly SEO Review automation is configured in ChatGPT for Monday mornings, Europe/London; it supplements the existing daily discovery reporting and should not change vacancy verification rules.

## Evening sprint: 16 November 2026 (19:00 UK)

### Search Console priorities
The connected Search Console query/page report (Web, 17 October to 13 November, finalised) identified a page with sustained impressions but no clicks:

| Query | Page | Impressions | Average position | Clicks |
|---|---|---:|---:|---:|
| erasmus course catalogue 2026 | /blog/erasmus-mundus-course-catalogue-guide/ | 50 | 51.4 | 0 |
| erasmus mundus catalogue | same page | 15 | 50.9 | 0 |
| scholarship eligibility requirements | /blog/scholarship-eligibility-checklist/ | 16 | 18.4 | 0 |

**Action:** substantively expanded the existing Erasmus catalogue guide rather than creating a conflicting 2026/2027 copy. The title now targets Erasmus Mundus Catalogue 2027. Added EACEA filter explanations, a comparison table, a 2027 application-cycle note, and a custom flowchart. The European Commission's [16 July 2026 announcement](https://erasmus-plus.ec.europa.eu/whats-new/news/87-projects-selected-under-erasmus-mundus-in-latest-call-for-proposals) distinguishes **37 new EMJMs** from **50 Design Measures**; do not call all 87 student scholarship opportunities. The [EACEA catalogue](https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en) says a listed programme may have no scholarships in the current cycle.

### New low-KD content
OpenSEO United States (English) estimates:

| Target phrase | Searches/month (estimated) | Keyword difficulty | Coverage |
|---|---:|---:|---|
| cyber security internships remote | 720 | 0 | /blog/remote-cybersecurity-internships/ |
| remote cybersecurity internships | 260 | 0 | Same article; avoid variant duplication |
| graphic design internships remote | 480 | 0 | Research queued, not published |
| data science internships remote | 210 | 0 | Research queued, not published |

Published a 1,447-word 2027 guide sourced to the original employer notices:
- [CrowdStrike UK incident response R30403](https://crowdstrike.wd5.myworkdayjobs.com/crowdstrikecareers/job/United-Kingdom---London/Incident-Response-Internship---Professional-Services---Summer-2027--Remote--UK-_R30403)
- [CrowdStrike UK red team R30404](https://crowdstrike.wd5.myworkdayjobs.com/crowdstrikecareers/job/United-Kingdom---London/Professional-Services-Red-Team-Intern---Summer-2027--Remote--GBR-_R30404)
- [KnowBe4 US-remote compliance internship](https://job-boards.greenhouse.io/knowbe4/jobs/8926721002)
- [FTI Consulting UK hybrid cybersecurity internship JR260836](https://fticonsulting.wd108.myworkdayjobs.com/en-US/FTIConsultingCareers/job/XMLNAME-2027-Summer-Internship--Cybersecurity_JR260836)

The page distinguishes real remote restrictions (e.g., UK right-to-work), student-stage rules, and job versus job-simulation evidence. **Do not report the dated employer examples as currently open without an exact source recheck.**

The new guide was linked from the public blog index, the technology and remote internship hubs, and the general international-student remote guide. Two original diagrams were added. The updated sitemap records **2026-11-16** for the Erasmus article and the new cybersecurity guide.

### Actual checks and indexing
- [SEO sitemap coverage workflow](https://github.com/farhanshah/opportunity-matcher/actions/runs/43936740304): passed on commit `170de299dc9eb290d1e431b85d17c5e7fda6ae77`.
- [Public content quality workflow](https://github.com/farhanshah/opportunity-matcher/actions/runs/43936740299): passed on same commit.
- Vercel production deployment `dpl_3QSybmw4gn13Mq14dmiQygGAUVcT` reported **READY** for that same commit and had `oppmatcher.tech` among aliases with no alias error.
- GitHub's separate v5 browser QA surfaced **two homepage card-demo/header overlaps at 1280px** on an earlier run. These are unrelated to the SEO articles and need follow-up in homepage UI testing. Do not claim all browser QA passed.
- Browser-based direct fetch from a separate web reader could not access the site's routes; Vercel deployment metadata is the basis for the deployment confirmation, **not** a visual audit of live HTML.

**Search Console URL Inspection results on 16 November:**
- `/blog/erasmus-mundus-course-catalogue-guide/`: submitted and indexed, last Google crawl **2026-10-24**. This predates today's content revision.
- `/blog/scholarship-eligibility-checklist/`: submitted and indexed, last crawl **2026-10-16**.
- `/blog/remote-public-health-internships/`: discovered, currently not indexed.
- `/blog/remote-cybersecurity-internships/`: URL unknown to Google at inspection time, expected for a just-published page.

**Measurement rule:** compare subsequent 28-day equivalent Search Console periods, query/page pairs, and URL Inspection status without promising immediate crawl or ranking. Confirm Google has recrawled an existing article before attributing changes to the new content.

## Remote design and data science content sprint: 16 November 2026

### US keyword evidence (OpenSEO)
These values are country-specific estimates, not guarantees and not to be summed as unique traffic:

| Query | Estimated monthly searches | Difficulty | Intended page |
|---|---:|---:|---|
| graphic design internships remote | 480 | 0 | /blog/remote-graphic-design-internships/ |
| remote graphic design internships | 260 | 0 | Same page, variant not a duplicate article |
| data science internships remote | 210 | 0 | /blog/remote-data-science-internships/ |
| remote data science internships | 110 | 0 | Same page, variant not a duplicate article |

The OpenSEO SERP snapshots for these keywords were dominated by broad job boards (ZipRecruiter, Indeed, Glassdoor, Jooble, Handshake), with occasional employer pages, paid placement sellers and Reddit discussions. This makes source-backed comparisons worth testing, but does **not** establish that the top results have weak domain authority or guarantee OppMatcher ranks above them. No authoritative domain-rating measurement was performed.

### Original content published
1. `/blog/remote-graphic-design-internships/`: 1,336-word practical guide; primary employers [ACLU spring 2027](https://job-boards.greenhouse.io/acluinternships/jobs/8919464002), [Pacvue](https://job-boards.greenhouse.io/pacvue/jobs/6261128004), and [GigFinesse spring 2027](https://job-boards.greenhouse.io/gigfinesse/jobs/4725799006). Distinguishes US-based/US-remote arrangements and paid versus credit-only arrangements. Includes an original portfolio diagram, comparison table, three-project portfolio sample, FAQs and application checklist.
2. `/blog/remote-data-science-internships/`: 1,436-word practical guide; official [Amgen undergraduate internship R-255704](https://careers.amgen.com/en/job/washington-d-c/undergrad-intern-data-scientist-amgen-s-technology-and-medical-organizations-summer-2027/87/100494061088), [Stryker R572731](https://careers.stryker.com/data-science-intern-remote/job/FCFB9F72FB31AE2D62E4D399306A99B6), [Amplify 2027 data analytics](https://jobs.ashbyhq.com/amplify/7b859cc1-1354-43c5-bbd4-0571e85f7c51), and [Simbe Robotics](https://jobs.lever.co/SimbeRobotics/96ee45fb-f094-4751-a43d-3e376f32667f). Differentiates data analytics from data science and engineering; clarifies requirements including the US work-location and sponsorship restrictions. Includes an original decision diagram, comparison table, project portfolio and FAQs.

Both articles are editorial comparison guides, **not** new entries in the exact-vacancy database. Employer status may change. Do not mark any cited role OPEN without the backend's current evidence and date checks. Both pages are `index,follow` with one AdSense loader, structured Article metadata, original SVG explanatory figures with alt text and canonical URLs.

### Discovery, submission and verification
- Cross-linked both guides from `/blog/`, `/internships/tech/`, `/internships/remote/` and `/blog/remote-internships-international-students/`.
- Added both URLs to `sitemap.xml` with truthful publication lastmod `2026-11-16`.
- [GitHub SEO sitemap/publisher checks](https://github.com/farhanshah/opportunity-matcher/actions/runs/43939259339) **passed** for `ac2f494b4090a8fedbca3ba26f41c1000564885e`.
- [GitHub public content quality checks](https://github.com/farhanshah/opportunity-matcher/actions/runs/43939259183) **passed** for that same commit.
- Vercel deployment `dpl_8wA1eGYxDrgCRFCmb7PXJRCQnFKj` **READY** at production SHA `ac2f494b4090a8fedbca3ba26f41c1000564885e`, with alias `oppmatcher.tech` and no alias error.
- IndexNow accepted 6 changed URLs (the two guides, blog index, two topic hubs and the pre-existing international-student guide). **Google does not use IndexNow.**
- Google Search Console inspection immediately after publication reported `URL is unknown to Google` for both new pages. This is not proof of exclusion; check crawl status again during subsequent reviews.
- Do not treat earlier failures during partial sitemap edits as failures of the final commit; the two final SEO workflows are green. Do not claim separate real-browser QA passed unless it is confirmed on the exact final commit.

### Follow-up
At the next weekly review, compare the two exact page URLs in Search Console and only then revise titles, FAQs or section answers. Check that Google has crawled before judging results. Keep monthly keyword estimates separate from actual impressions/clicks and avoid duplicate content for reversed-word keyword variants.


## Weekly search review: 23 November 2026

### Search Console final data
Connected property: `sc-domain:oppmatcher.tech`.

- Current final 28 days: **24 Oct–20 Nov 2026**, **1,827 impressions**, **12 clicks**, about **0.66% CTR**.
- The requested preceding 28-day window, **26 Sep–23 Oct**, contains only 10 days with reported rows in the connected property (14–23 Oct); those rows total **163 impressions and 4 clicks**. GSC returned no rows for 26 Sep–13 Oct, so this is **not a valid full 28-day comparison** and is recorded as incomplete.
- Dated repo baseline from the previous SEO work: **17 Oct–13 Nov 2026**, 1,303 impressions and 13 clicks. It overlaps the current period, so it is a historical baseline, not a clean control period.
- Versus that dated baseline, current impressions are **+40.2%** (1,827 vs 1,303) while clicks are **-7.7%** (12 vs 13). Current CTR is lower, about 0.66% vs 1.00%.
- Current page-level coverage: 77 pages with Search Console rows. This is performance data, not proof that 77 pages are indexed.

### Highest-value query/page pairs in the current period
| Query | Page | Impressions | Clicks | Position |
|---|---|---:|---:|---:|
| scholarship eligibility requirements | /blog/scholarship-eligibility-checklist/ | 11 | 0 | 18.5 |
| research fellowship | /blog/research-fellowships-uk-funding-guide/ | 7 | 0 | 19.0 |
| msca mobility rule | /blog/msca-postdoctoral-mobility-rules/ | 6 | 0 | 9.7 |
| knight hennessy application | /blog/knight-hennessy-scholars-application/ | 4 | 0 | 12.3 |
| oecd application status | /blog/oecd-internship-programme-guide/ | 3 | 0 | 8.0 |
| scholarship eligibility | /blog/scholarship-eligibility-checklist/ | 3 | 0 | 11.3 |
| graduate assistantship or fellowship | /blog/us-graduate-assistantship-vs-fellowship/ | 2 | 0 | 19.5 |
| mext university route | /blog/mext-japan-scholarships-embassy-route/ | 2 | 0 | 5.0 |
| how to apply for mext scholarship undergraduate | /blog/mext-japan-scholarships-embassy-route/ | 2 | 0 | 5.5 |
| internship application via the undp vacancy | /blog/undp-internships-application-guide/ | 2 | 0 | 10.0 |
| scholarship documents | /blog/scholarship-application-documents/ | 2 | 0 | 5.5 |

### Page-level priority
- `/blog/scholarship-application-documents/`: **160 impressions, 1 click, position 8.7**.
- `/blog/scholarship-eligibility-checklist/`: **228 impressions, 1 click, position 22.3**. The page is high-demand but outside the requested 5–20 page band overall; query-level terms are entering page 1.
- `/blog/msca-postdoctoral-mobility-rules/`: **111 impressions, 0 clicks, position 9.7**.
- `/blog/oecd-internship-programme-guide/`: **91 impressions, 0 clicks, position 14.0**.
- `/blog/un-internship-application-checklist/`: **77 impressions, 0 clicks, position 7.7**.
- `/blog/daad-vs-university-scholarship-germany/`: **48 impressions, 0 clicks, position 17.4**.
- `/blog/research-fellowships-uk-funding-guide/`: **13 impressions, 0 clicks, position 20.8**.

### Keyword metrics and competitor evidence
Fresh OpenSEO metrics for the core terms:
- `scholarship eligibility requirements`: US volume **30**, KD **18**.
- `scholarship documents required`: US volume **10**, KD **2**.
- `un internship application`: US volume **140**, KD **14**, navigational intent.
- `daad scholarship germany eligibility`: US volume **10**, KD **unknown**.
- `msca mobility rule`: US volume **10**, KD **unknown**.
- `oecd internship application`: US volume **10**, KD **unknown**.

OpenSEO SERPs were checked for scholarship eligibility/documents and DAAD eligibility, plus the programme-specific queries. Results include broad informational publishers, forums and third-party scholarship/job sites alongside official provider pages. No domain-rating claim was made because no paid Ahrefs/SEMrush measurement was used.

### Content changes published
Existing pages were improved instead of creating duplicates:
1. `/blog/scholarship-application-documents/` — updated Chevening stage-specific document evidence, added a stage-by-stage checklist and original SVG decision aid, updated dateModified to 2026-11-23.
2. `/blog/msca-postdoctoral-mobility-rules/` — added original mobility decision aid and refreshed 2026/2027 call-status and nationality wording from European Commission guidance.
3. `/blog/oecd-internship-programme-guide/` — added original eligibility visual, clarified official vacancy/application route and distinguished the Trento Centre's current no-open-call statement from the broader OECD internship programme.
4. `/blog/un-internship-application-checklist/` — replaced the editorial-review warning with a clear UN Secretariat scope, added original checklist visual and separated Secretariat terms from other UN entities.
5. `/blog/daad-vs-university-scholarship-germany/` — added original funding-route visual and a provider-backed explanation that DAAD eligibility is programme-specific.

Sitemap `lastmod` was updated to **2026-11-23** for these five substantive page changes.

### Official sources used
- Chevening application guidance and references.
- European Commission / MSCA Postdoctoral Fellowships 2026–2027 work programme and current fellowship guidance.
- OECD internship FAQ and current internship pages.
- UN Careers and UN Secretariat applicant guide.
- DAAD official scholarship overview.

### QA status
Automated/public release checks and production deployment must be verified after the final GitHub commit chain. No ranking guarantee is made. No new vacancy was marked open by this editorial work.

## Weekly SEO review: 30 November 2026

### Search Console final 28 days
Connected property: `sc-domain:oppmatcher.tech`. Final available period: **31 Oct–27 Nov 2026**.

- **1,905 impressions**
- **13 clicks**
- **0.68% CTR**
- 89 page rows and 169 visible query/page rows

The immediately preceding requested 28-day window, **3–30 Oct**, returned only **17 dated rows** from 14–30 Oct, with **728 impressions and 9 clicks**. GSC did not return data for 3–13 Oct in that query, so this is not treated as a full 28-day comparison. The valid returned data shows impressions rising sharply, but it is not a clean like-for-like period.

The dated baseline already recorded in this repo was **17 Oct–13 Nov: 1,303 impressions and 13 clicks**. It overlaps the current period, so it is not a control period. Against that overlapping baseline, the current window has **+46.2% impressions and the same 13 clicks**, with CTR falling from roughly 1.0% to 0.68%.

### Query/page pairs to improve
Current query/page rows with zero clicks and average position 5–20 include:
- `what eligibility requirements should i check before applying?` → `/blog/scholarship-eligibility-checklist/`: **16 impressions, position 5.1**
- `scholarship eligibility requirements` → same page: **6 impressions, position 19.2**
- `scholarship documents` → `/blog/scholarship-application-documents/`: **2 impressions, position 5.5**
- `scholarship documents required` → same page: **1 impression, position 8**
- `cv for scholarship` → `/blog/scholarship-cv-format-for-students/`: **1 impression, position 10**
- `cv scholarship` → same page: **1 impression, position 5**
- `daad scholarship germany undergraduate` → `/blog/daad-vs-university-scholarship-germany/`: **1 impression, position 11**
- `daad scholarship in germany` → same page: **1 impression, position 8**
- `erasmus mundus course catalogue` → `/blog/erasmus-mundus-course-catalogue-guide/`: **1 impression, position 14**
- `erasmus mundus joint masters catalogue` → same page: **1 impression, position 16**
- `graduate assistantship or fellowship` → `/blog/us-graduate-assistantship-vs-fellowship/`: **2 impressions, position 16.5**
- `assistantship or fellowship` → same page: **1 impression, position 19**
- `do international students get paid internships` → `/blog/international-internship-work-visa-requirements/`: **1 impression, position 15**
- `paid vs unpaid internships abroad` → `/blog/paid-vs-unpaid-internships-abroad/`: **4 impressions, position 7.3**
- `msca mobility rule` → `/blog/msca-postdoctoral-mobility-rules/`: **1 impression, position 10**
- `oecd application status` → `/blog/oecd-internship-programme-guide/`: **4 impressions, position 8.3**
- `oecd internship programme` → same page: **2 impressions, position 9**
- `oecd stages` → same page: **1 impression, position 11**
- `internship application via the undp vacancy` → `/blog/undp-internships-application-guide/`: **2 impressions, position 10**
- `internship cern` → `/programmes/cern-summer-student-programme/`: **1 impression, position 6**

No separate article was created for these variants. The existing pages are the correct intent containers.

### Official-source and competitor review
- European Commission confirms **37 new Erasmus Mundus Joint Masters** were selected on **16 July 2026**, with student applications expected to open in autumn 2026 for programmes starting in September 2027. It also distinguishes these from **50 Erasmus Mundus Design Measures**. Use this distinction when describing catalogue growth.
- EACEA/Erasmus guidance states that students apply to the consortium running the chosen master’s and that a catalogue listing does not by itself prove a current funded scholarship. The updated Erasmus guide now states this directly.
- OECD's internship FAQ says applications are made through published vacancies and that the OECD does not accept spontaneous applications. The OECD Istanbul Centre separately currently accepts applications through its online platform. Do not reduce the whole OECD to one vacancy status.
- Chevening's current official pages show the **2027–2028 cycle is closed**. The guide should use cycle-specific status rather than implying applications are currently open.
- Search-result comparisons were used to check intent and source quality. No DR/DA or paid Ahrefs/SEMrush competitor score was assumed.

### Content changes published
1. `/blog/scholarship-eligibility-checklist/`
   - Reworked title/meta for the actual query intent.
   - Added a direct H2 answering “What eligibility requirements should I check before applying?”
   - Replaced the generic stock image with an original inline SVG screening map and descriptive SVG title/desc.
   - Updated editorial date to **30 Nov 2026**.
   - Preserved indexability, canonical, AdSense and official-source links.
   - Commit: `5d8e12a5f3d55076726af057f4842b75028bb084`

2. `/blog/erasmus-mundus-course-catalogue-guide/`
   - Reworked title/meta around “Erasmus Mundus Course Catalogue 2027”.
   - Added a direct FAQ answering whether every catalogue course has a scholarship.
   - Added an original inline SVG showing the correct catalogue → consortium → verification → application workflow.
   - Updated editorial date to **30 Nov 2026**.
   - Preserved the warning that programme-specific funding and deadlines must be checked on the consortium site.
   - Commit: `fe5a61bc1806a1b12cb45a6211e56de1911bd314`

3. `/sitemap.xml`
   - Updated the two substantive page `lastmod` values to **2026-11-30**.
   - Commit: `aa72641c08732f2f08793fb0214a4dc6aa56763c`

### Verification
- Vercel production deployment for final sitemap commit: `dpl_MR753rNg9EKmjzC7wRHhkF8RTaZ5`, **READY**, production alias `oppmatcher.tech`, alias error null.
- Google URL Inspection: both edited URLs are **Submitted and indexed**, robots allowed, indexing allowed, successful fetch and canonical match. Scholarship eligibility was crawled **27 Nov 2026**. Erasmus catalogue's latest recorded crawl is **24 Oct 2026**, before this edit, so its revised content still needs a post-change Google crawl.
- A fresh 20-page OpenSEO audit was started at **09:54 UTC**. At the latest check it was still running at **5/20 pages**. No completed audit result is claimed.
- `package.json` contains no test script, and the previously documented GitHub workflow files were not found at their old paths. Therefore no full repository test suite is claimed as passed for this run.
- Vercel deployment is independently confirmed. Visual browser QA was not performed in this run.

### Keyword metrics
OpenSEO supplied metrics for some related terms. Where a metric was not returned, this log keeps it **unknown**. For example, `research fellowship` returned US volume **2,400** and KD **43**, while `scholarship resume template` returned US volume **480** and KD **3**. These are discovery metrics, not GSC traffic and not guarantees of ranking.

### Next priorities
1. Re-measure the scholarship eligibility and Erasmus pages after Google recrawls them.
2. Improve the existing assistantship/fellowship page if its query cluster grows beyond the current low-volume signal.
3. Review the UNDP, OECD and CERN programme pages for exact vacancy-status freshness before changing copy.
4. Do not create duplicate articles for reversed-word variants such as “erasmus mundus catalogue” vs “erasmus mundus course catalogue”.
5. Keep year-specific claims tied to provider evidence. Chevening 2027–28 is currently closed, while Erasmus 2027 programmes are entering their programme-specific application windows.

## 1 Dec 2026 — CTR pass on page-1 guides (Claude session, from GSC export 22–28 Nov)
Pages already at average position ≤ 10 with impressions but 0 clicks got query-matched titles/meta descriptions (content unchanged):
chevening-work-experience-calculation (33 impr, pos 6.6; "2800 hours of work experience"), msca-postdoctoral-mobility-rules (31, 9.6), phd-fellowship-vs-research-grant (22, 7.6), scholarship-essay-common-mistakes (19, 7.2), mext-japan-scholarships-embassy-route (15, 8.8), un-internship-application-checklist (14, 8.2); plus international-internship-work-visa-requirements (81, 18.8) and unesco-internship-programme-guide (37, 21.7).
Re-measure CTR on these after ~2 weeks. Do not rewrite them again before then.

**Process note for this routine:** the repo does have a test suite — run `node --test tests/*.test.mjs` before pushing. The baseline is exactly 13 known failures; anything above 13 is a regression. Titles must be ≤ 65 characters and meta descriptions 50–165 (tests/seo-sitemap-integrity.test.mjs). On 30 Nov two titles and one description exceeded these and were shortened on 1 Dec (commit cd5e6ec).

## 2 Dec 2026 — Weekly lead run (Claude scheduled session)
**Search data:** no Search Console-capable connector (Windsor.ai/Supermetrics/GSC) was available in this run, so no search-data pull and no SEO page edits this week. Pages changed on 30 Nov and 1 Dec remain frozen until ~15 Dec.

**Data health (Neon, read-only first):** 12 Open/Opening Soon records with last_verified_at > 30 days; 6 records with expected_reopen_date in the past; 15 monitored sources blocked (403/429, no success in 30 days: IMF, OneBeat, Rotary, State Dept exchanges, UNHCR, Oxford). 15 checked against official pages; 8 updated (recorded as `manual_verified_2026-12-02: …`):
- Knight-Wallace 2027–28: Opening Soon → Open, close 1 Feb 2027 (US; international closed 1 Dec 2026)
- Radcliffe Fellowship 2027/28: Open → Closed (deadline passed)
- UNFPA Global Internship Roster 2026: Open confirmed, close date → 31 Dec 2026
- Commonwealth Startup Fellowship Cohort 3: Open → Closed
- Mastercard Foundation Scholars at UBC Winter 2027: Opening Soon → Closed (faculty round ended 20 Nov 2026)
- Acumen UK Fellowship: close date 3 Nov 2026, stale expected_reopen_date cleared
- Community Solutions Program: Expected to Reopen → Closed (2027 deadline 24 Nov 2026)
- University of Melbourne GRS: Open confirmed ("Open for automatic consideration")
Not changed (official page silent or ambiguous): Cambridge Trust, Gates Cambridge (source URL is the 2026/27 page), EPFL (15 Dec, no year), ILO (roster opens Apr/Oct), CERN Summer 2027 (listing exists, no deadline), IMF (no dates), Nieman (official URL serves 2014-era content).

**Nationality pages:** /scholarships/for/pakistan/, /nigeria/, /india/ all 200 with programme tables. Pakistan page still shows Swiss Government Excellence Scholarships 2027/28 as "Open / Varies by Country" with a 31 Oct 2026 deadline — needs re-verification next run.

**Review queue:** 27 detected_changes pending_review (11 from the last 7 days).

**Outreach:** no new replies needing a response. Suggested new targets: Southampton external funding page, Aston external scholarships page, USC Academic Honors & Fellowships external databases page.

## 2026-12-02 — OpenSEO Search Console link
- OpenSEO project e039e2ea-ca44-4667-8eff-e37d0b1f1510 is bound to sc-domain:oppmatcher.tech; GSC reads cost no credits.
- 28 days (2–29 Nov): 2,206 impressions, 16 clicks. Daily impressions rose from ~50 to ~199.
- blog/scholarship-cv-template: about 95 impressions from "scholarship resume template" queries at position 24–30, but the page never said "resume". Retitled to "Scholarship Resume & CV Template 2027", rewrote the description and added a "resume or CV" section.

## 3 Dec 2026 — Weekly lead run (Claude scheduled session)
**Search data (OpenSEO/GSC, 3–30 Nov):** 2,437 impressions, 16 clicks (0.66% CTR) vs 2,206 / 16 last run (+10.5% impressions, clicks flat). Daily impressions reached 281 on 30 Nov. No query/page row met the 5–20 position, ≥20-impression striking-distance filter.

**SEO changes (3 pages, none touched in the last 14 days):**
1. `/blog/us-graduate-assistantship-vs-fellowship/` — title → "What Is a Graduate Assistantship? vs Fellowship"; new meta; new H2 "What is a graduate assistantship?" with a direct definition and "Do graduate assistantships cover tuition?" answer (sources: EducationUSA, ICE SEVIS, already cited on page). Query cluster "what is a graduate assistantship" (13 query variants, pos 6–76). dateModified + sitemap lastmod 2026-12-03.
2. `/blog/knight-hennessy-scholars-application/` — title/meta only (69 impr, pos 11.4, 0 clicks). No dates added.
3. `/blog/fully-funded-vs-partially-funded-scholarships/` — title/meta only (20 impr, pos 8.3, 0 clicks).
`tests/reviewed-guides.test.mjs` hard-coded `dateModified 2026-11-2x` and "Updated 2"; widened to accept later re-review dates. Suite back to the 13-failure baseline (needs `npm install` first, otherwise 16 fail on the missing `@neondatabase/serverless`).
Do not re-edit these three before ~17 Dec.

**Data health (Neon):** previous flag resolved — Swiss Government Excellence 2027/28 is now Closed (SBFI country list PDF dated 26 Oct 2026: every country deadline was 3–30 Nov 2026; Pakistan 31 Oct). 9 country routes still marked Open with elapsed deadlines (Chevening ×7, Swiss–Pakistan, UN–Nippon) set to Closed. Records updated (`manual_verified_2026-12-03: …`):
- CERN Summer Student Programme: Expected to Reopen → Open, close 21 Jan 2027 (member and non-member states; careers.cern posting)
- Gates Cambridge 2027/28: Opening Soon → Open / Varies by Country, close 8 Dec 2026 (non-US; some courses 6 Jan 2027; US round closed 14 Oct)
- Nieman 2027–28: Opening Soon → Closed, close 1 Dec 2026 (international); US deadline 31 Jan 2027 in eligibility_notes; source URL fixed (old URL 404)
- Swiss SGES China embassy listing: Opening Soon → Closed (30 Nov 2026)
- Commonwealth Shared, Eiffel: stale expected_reopen_date cleared (both verified Open)
Not changed (official page silent): EPFL (15 Dec, no year), Cambridge Trust (course-specific), Oxford Pershing (page shows 2025 cycle only), IMF ("typically open in early December", no 2027 dates), ILO.

**Needs re-verification next run:** IMF Fund Internship 2027 window (expected early Dec); EPFL Excellence Fellowship year; Gates Cambridge after 8 Dec (auto-close will mark it Closed though some courses run to 6 Jan); Pakistan page route notes for Humphrey ("20 May 2026") and Fulbright ("1 April 2026") under "Varies by Country".

**Nationality pages:** /pakistan/, /kenya/, /bangladesh/ all 200 with programme tables; no 5xx.

**Review queue:** 6 pending_review (all last 7 days; was 27).

**Outreach:** no new replies (Sheffield answered by Farhan 27 Nov; Aberdeen auto-reply only). Suggested targets: Nottingham "External sources of funding", Cambridge "External funding searches", SOAS "External scholarships".

## 2026-12-05 — Week 1 of the competitor plan (manual session)
Competitor teardown: Claude Docs "OppMatcher competitor SEO teardown". JobPosting + hub ItemList were already shipped by the 4 Dec lead run (05a31f7).
- Nationality pages: title now "Scholarships for <Adj> Students 2027" (brand kept when ≤65), fully-funded count in description, "statuses last checked" line, data-built FAQ section + FAQPage schema (answers built only from the rows on the page).
- Retitled 8 guides (none edited in the last 14 days): chevening-scholarship-application-guide, daad-scholarships-germany-guide, erasmus-mundus-joint-masters-application, who-internships-guide, unhcr-internships-guide, australia-awards-scholarships-guide, gates-cambridge-scholarship-application, marie-curie-postdoctoral-fellowships-guide.
- Added official-source fact boxes/comparison tables (checked 5 Dec 2026): Chevening (what it pays, 2,800 h, 2-yr return, 6 Oct 2026 close, 8 Jul 2027 offer), DAAD (master's €992; EPOS doctoral €1,400 from Feb 2026; overview example €1,300), Erasmus Mundus (€1,400/month, max 24 months/€33,600, no fees for holders), WHO (living allowance for eligible interns since 2020), UNHCR (allowance for non-sponsored interns, return travel), Australia Awards (2027 intake benefits).
- Do not re-edit these 8 guides before 19 Dec. Measure CTR/position for them on 19 Dec vs 22 Nov–1 Dec.

## 2026-12-05 — Week 2 (manual session)
- New data-built pages (api/programme-page.js + lib/list-pages.js, in dynamic sitemap): /scholarships/fully-funded/ (all Fully Funded programmes, open → opening soon → closed), /scholarships/closing-soon/ (open/opening with official deadline in next 60 days; noindex below 3), /scholarships/for/<nationality>/<uk|usa|germany|…>/ (indexed only with ≥5 programmes naming the country and ≥8 in total).
- Nationality pages link to their qualifying destination pages; /scholarships/ and the fully-funded guide link to the new lists.
- NOT built: nationality × level pages — education_levels is empty on 118 records and stores prior-degree requirements, not study level. Needs a verified study-level field first.
- NOT built: per-agency UN hubs — vacancy feed only has live roles for UNICEF, FAO, UNDP.
- Data issue spotted: "Scholarships Coordinator, NCP MASS" (a job) appears in the scholarships index; review auto-ingested items.
- List pages (fully-funded, closing-soon, nationality×destination) exclude AUTO-* records unless last_recheck_outcome is manual_verified_… (73 auto records include duplicates, 13 UNESCO sector entries and generic "Scholarships and funding" pages). Nationality pages already only use curated country rules.
- Build fix: Vercel caps buildCommand at 256 chars; deploy-guard test list now lives in tools/deploy-guard.sh.

## 2026-12-05 — Week 3 (manual session)
- New table opportunity_study_levels (opportunity_id, levels ⊂ {bachelor,masters,phd}, source_url, note, verified_at). Filled for all 42 curated SCH-* records from each programme's official site (5 Dec 2026). Not used by the matcher.
- New pages /scholarships/for/<nationality>/<masters|phd|undergraduate>/ — same thresholds as destination pages (≥5 naming the country, ≥8 total); records without a verified level never appear. Expected live: master's for PK, IN, NG, BD, KE, GH, ET, UG, ID, NP; PhD for PK.
- Next: add verified study levels to fellowships, and add new verified university awards (only from official pages).
- /internships/paid/ rebuilt as the linkable asset: "Paid UN Internships 2027: Who Pays Interns and How Much" — 21 organisations, each row linked to the official page with its check date; UNESCO and ITU noted as unpaid. Rows dated 19 Aug 2026 need re-checking (lead run: re-verify 5 per run). Benefits stored for INT-001/004/005/006/007/009.

## 2026-12-05 — University awards batch 1 (SCH-043 to SCH-062, manual session)

20 awards added. Each was checked on its official page (or the British Council GREAT page plus the university page). Every award has a country_scope rule, an opportunity_study_levels row and `manual_verified_2026-12-05` evidence.

- UK: Imperial President's PhD, Warwick Chancellor's PhD, Bristol Think Big, Glasgow Global Leadership, Edinburgh CAHSS Research Awards.
- UK, GREAT 2027: Bristol (India, Malaysia, USA), Glasgow (Pakistan, Bangladesh, Vietnam), Brunel (India, Indonesia; marked Opening Soon because Brunel says applications are not open yet).
- Netherlands: NL Scholarship, Leiden LExS (closed 1 Dec), TU Delft van Effen (closed 1 Dec), UvA Amsterdam Merit.
- Sweden: Uppsala Global, Anders Wall (African citizens), Lund Global (expected to reopen; no date guessed), KTH, Chalmers.
- Other: Hong Kong PhD Fellowship (closed 1 Dec), Monash Graduate Research Round 1, Monash International Leadership.

Left out because the sources were missing or conflicting:
- Nottingham, Reading and Cranfield GREAT (university and British Council country lists don't match).
- Utrecht Excellence (discontinued).
- Westminster full scholarships (page unreachable).
- Invest Your Talent Italy (2027 call not open, country list unknown).
- SINGA (no dates on the official page).
- Edinburgh Mastercard (eligibility not on the page).
- ANU Chancellor's (2027 availability unconfirmed).

Next batch candidates:
- Germany foundations: Heinrich Böll, KAS, FES.
- Canada university awards.
- Chinese Government Scholarship.
- More GREAT 2027 universities, once their own pages confirm the countries.

### Batch 1 follow-up: left-outs re-checked (SCH-063 to SCH-069)

- Nottingham GREAT: the university page now confirms 2027 (BD/GH/GR/MX, open, closes 21 Apr 2027; this differs from the British Council's 5 May, and the university date is used).
- Reading GREAT: the university and British Council pages agree (BD/GH, 3 May 2027). Neither says whether the form is open, so the status is "Deadline Announced" (shown as unconfirmed, not open).
- Cranfield GREAT: the scholarship page confirms BD/KE/Türkiye, 17 May 2027, listed as ongoing. Old course pages still list Nigeria; noted in the record.
- Westminster GREAT: India and Vietnam, 2 × £10k, closes 28 Jun 2027. Status "Deadline Announced". The British Council page is stale (2026-27, Mexico).
- SINGA: the A*STAR page gives the benefits, and the SIT page gives the windows (2 Dec–1 Jun / 2 Jun–1 Dec). The January 2028 intake is open now.
- Edinburgh Mastercard 2027/28: eligibility is African citizens, residents or refugees. Closed 19 Nov 2026. Funding is "See official page" because the coverage wasn't stated on the pages checked.
- Invest Your Talent Italy: "Expected to Reopen". The country rule uses the 2026-27 call's 23 countries with effective_cycle 2026/27, flagged as subject to change.

Still not added:
- Westminster undergraduate full scholarship: the page won't load, so no deadline and an incomplete excluded-country list.
- ANU Chancellor's: ANU's page says it is currently unavailable and only mentions 2026.
- Utrecht Excellence: discontinued from 2026-27. Utrecht applicants are covered by the NL Scholarship (SCH-051).

## 2026-12-07 — Weekly Search Console review

**Final GSC window:** 4 Nov–1 Dec 2026 (final), query/page and page dimensions from the connected `sc-domain:oppmatcher.tech` property.

- Current: **2,666 impressions, 15 clicks, 0.56% CTR**, 103 pages with impressions.
- Prior final 28 days: **7 Oct–3 Nov 2026: 991 impressions, 11 clicks, 1.11% CTR**, 60 pages.
- Change: impressions **+169.1%**, clicks **+36.4%**, CTR down from **1.11% to 0.56%**. The larger impression base is positive, but click efficiency fell.
- The dated 3 Dec repo baseline (3–30 Nov) recorded **2,437 impressions and 16 clicks**; it overlaps the current final window, so it is not treated as an independent control period.

**Striking-distance query/page pairs (5–20 average position, zero/weak CTR):**
- scholarship level → `/blog/scholarship-eligibility-checklist/`: 30 impressions, pos 10.1, 0 clicks.
- paid vs unpaid internships abroad → `/blog/paid-vs-unpaid-internships-abroad/`: 5 impressions, pos 7.4, 0 clicks.
- GovAI fellowship → `/programmes/govai-fellowship/`: 5 impressions, pos 9.6, 0 clicks.
- Gov AI fellowship → same: 4 impressions, pos 9.3, 0 clicks.
- scholarship eligibility requirements → `/blog/scholarship-eligibility-checklist/`: 5 impressions, pos 18.2, 0 clicks.
- OECD application status → `/blog/oecd-internship-programme-guide/`: 3 impressions, pos 7.7, 0 clicks.
- OECD internship programme → same: 3 impressions, pos 6.7, 0 clicks.
- Erasmus Mundus course catalogue → `/blog/erasmus-mundus-course-catalogue-guide/`: 1 impression, pos 14, 0 clicks.
- Erasmus Mundus Joint Masters catalogue → same: 1 impression, pos 16, 0 clicks.
- Knight Hennessy application → `/blog/knight-hennessy-scholars-application/`: 2 impressions, pos 6, 0 clicks.
- MSCA mobility rule → `/blog/msca-postdoctoral-mobility-rules/`: 1 impression, pos 10, 0 clicks.
- internship application via the UNDP vacancy → `/blog/undp-internships-application-guide/`: 1 impression, pos 10, 0 clicks.
- internship with visa sponsorship in Europe → `/internships/europe/`: 1 impression, pos 20, 0 clicks.
- UNESCO internship application → `/blog/unesco-internship-programme-guide/`: 2 impressions, pos 10, 0 clicks.
- what is a master's fellowship → `/blog/us-graduate-assistantship-vs-fellowship/`: 1 impression, pos 11, 0 clicks.

**Content action:** improved the existing UNESCO internship guide rather than creating a duplicate. Added a direct H2 for “Are UNESCO internships paid?”, a current-status section checked 7 Dec 2026, an original SVG funding/status visual with descriptive accessible text, and updated Article `dateModified`. Official UNESCO sources confirm internships are unpaid and the current All Sectors/Bureaus notice has a 31 Dec 2026 deadline; the notice is a candidate pool, not a guaranteed placement.

- Content commit: `896ca13869df428e3e20d57ac08704c558debb7e`
- Sitemap commit: `466191e32dfa640ff0142b2a5a06077455bedad8`
- Sitemap lastmod for the UNESCO guide: `2026-12-07`
- Production deployment for the sitemap commit: `dpl_DTUpDycc2UzHBFTs8fdT5Kgeycdm`, currently **BUILDING**. Publication/deployment is therefore **not yet verified READY**.
- GitHub combined status for that commit currently reports Vercel **pending**.
- No package.json test script exists. The repo contains test files, but a runnable npm test command is not declared. Full test execution was not claimed.
- OpenSEO keyword-metrics request failed because the organisation has insufficient credits; KD/volume for new keyword ideas are therefore **unknown** this run.

**Official-source checks:** OECD confirms its internship programme accepts students enrolled for the full internship and primarily allocates internships to OECD-member nationals, with specific non-member exceptions. OECD's current application vacancy says applications are accepted until 31 Dec 2026 before a new vacancy is published. UNESCO's current programme page says interns are unpaid, while current sector notices show 31 Dec 2026 deadlines. Erasmus+ says EMJM students apply directly to the programme institution and full scholarships are available for the best students. Do not treat catalogue presence as proof of scholarship availability.

**Competitor/SERP note:** current SERPs include OECD's own careers pages, SmartRecruiters' OECD vacancy, Eurodesk, IES Abroad, Go Overseas and other third-party internship guides. No paid Ahrefs/SEMrush authority metrics were used.

**Next action:** wait for the UNESCO deployment to become READY, then re-check the final URL and sitemap; do not make another edit to pages changed in the previous 14 days unless a factual error is found. Monitor the 5–20 position query clusters for 1–2 weeks before further title/meta rewrites.
## 7 Dec 2026 — Weekly lead run (Claude scheduled session)
**Search data (OpenSEO/GSC, 7 Nov–4 Dec):** 3,167 impressions, 16 clicks (0.51% CTR) vs 2,437 / 16 last run (+30% impressions, clicks flat). Daily impressions peaked at 327 on 2 Dec. Only striking-distance row (pos 5–20, ≥20 impr): "scholarship level" → /blog/scholarship-eligibility-checklist/ (62 impr, pos 9.4, 0 clicks) — page frozen (edited 30 Nov); handle after 14 Dec.

**SEO changes (title/meta only, 3 pages last modified before 23 Nov; content unchanged, no dateModified change):**
1. `/blog/commonwealth-masters-scholarship-guide/` — "Commonwealth Master's Scholarship: Requirements and Nomination"; meta names citizenship/residence, no earlier UK master's, CSC + nominator (45 impr, pos 26.6; queries "commonwealth scholarship requirements for masters").
2. `/blog/internships-after-graduation-eligibility/` — "Internships After Graduation: How Long Can You Apply?"; meta states UNICEF 2 yrs / UNDP 1 yr by start / OECD enrolment, from the page's own sourced table (22 impr, pos 7.1, 0 clicks).
3. `/blog/remote-internships-international-students/` — "Remote Internships for International Students: Who Can Apply" (14 impr, pos 7.5, 0 clicks).
Do not re-edit these before 21 Dec. Tests: 13 failures (baseline).

**Deferred (frozen until ~14 Dec):** /blog/scholarship-application-documents/ (264 impr, pos 11.9, 0.76% CTR) — best CTR candidate next run; /programmes/govai-fellowship/ (120 impr, pos 26.5; "govai fellowship" pos 11–19).

**Data health (Neon):** re-checked last run's flags. Updated (`manual_verified_2026-12-07: …`):
- EPFL Master Excellence Fellowship (SCH-026): Opening Soon → Deadline Announced, close 15 Dec 2026 (epfl.ch: "New deadline for the 2027 EPFL Master Excellence Fellowship"; external candidates by 15 December; page does not say "open").
- ILO Internship Programme (INT-014): Opening Soon → Expected to Reopen (roster normally opens April and October; no current call).
- IMF FIP (INT-003): stale expected_reopen_date (1 Dec) cleared; imf.org gives no 2027 dates (aggregators list a "2027 FIP – Economists" vacancy — owner to confirm on IMF careers site before marking Open).
Confirmed unchanged: Gates Cambridge (8 Dec 2026 or 6 Jan 2027 by course — auto-close on 8 Dec will mark it Closed although some courses run to 6 Jan); USEFP Fulbright (1 Apr 2026) and Humphrey (20 May 2026) Pakistan routes are correctly Closed for the 2027 cycle (USEFP pages "Closed", no 2028 dates). Rotary 2027-28 closed, 2028-29 opens Feb 2027 (matches DB).
Not changed (official page silent or stale): Cambridge Trust (course funding deadlines; no explicit open statement), Oxford Pershing (page still shows 6 Jan 2025), OneBeat (page cache shows 2024 cycle).
Paid-internships table re-checks (5 rows dated 19 Aug) not done this run.

**Needs re-verification next run:** Gates Cambridge status after 8 Dec (6 Jan courses); IMF 2027 FIP on IMF careers site; EPFL after 15 Dec; Cambridge Trust status wording.

**Nationality pages:** /nigeria/, /ghana/, /india/ all 200 with 20-row tables; no 5xx, no Open rows with past deadlines. India tag line counts EBRD (Rolling) in "4 open now" while only 3 rows say Open — minor.

**Review queue:** 23 pending_review (all from the last 7 days; was 6). Biggest groups: Study in Lithuania ×5, Rachel and Alan Wyatt STS ×2; 9 high-risk items incl. Maastricht NL-High Potential (SCH-027).

**Outreach:** no new replies. Suggested targets: Imperial "External scholarships", Oxford graduate "External scholarships", Birmingham "Scholarships for international students".

## 2026-12-09: AdSense prep: unreviewed auto pages set to noindex

- The 78 AUTO-* programme pages that nobody has checked by hand now return `noindex,follow` (meta tag and X-Robots-Tag header). They are left out of the sitemap, the /opportunity hub, the "related" links and the static hub programme indexes. They still work for users inside the matcher.
- Rule: `indexable(row)` in lib/programme-pages.js. A page becomes indexable again when last_recheck_outcome starts with `manual_verified`.
- Why: in GSC these pages had 0 impressions over 28 days, and some had generic titles or machine-written notes, which put the AdSense "low-value content" review at risk.
- Plan: wait 3–5 days for a recrawl, then submit for AdSense review (target around 15 Dec).

## 10 Dec 2026 — Weekly lead run (Claude scheduled session)
**Search data (OpenSEO/GSC, 10 Nov–7 Dec):** 3,943 impressions, 17 clicks (0.43% CTR) vs 3,167 / 16 last run (+24.5% impressions, +1 click). Daily impressions peaked at 343 on 7 Dec, but average position slid from ~10–20 to ~30–37 since 28 Nov (more long-tail impressions at low positions). Only striking-distance row (pos 5–20, ≥20 impr): "scholarship level" → /blog/scholarship-eligibility-checklist/ (87 impr, pos 9.2, 0 clicks) — frozen until 14 Dec (edited 30 Nov/1 Dec); first candidate next run.

**SEO changes (3 pages, all last edited 25 Nov):**
1. `/blog/scholarship-application-documents/` (299 impr, pos 12.9, 0.67% CTR) — title "Documents Required for Scholarship Applications: Checklist", new meta/OG; new H2 "How to upload scholarship documents to an online portal" (original guidance, no programme facts). dateModified/"Updated" + sitemap lastmod 2026-12-10. Queries: "which documents are required for scholarship form", "scholarship upload documents".
2. `/blog/oecd-internship-programme-guide/` (94 impr, pos 16.8) — title/meta only: "OECD Internship Programme: Eligibility and Application Status" (queries "oecd internship programme" pos 6.7, "oecd application status" pos 7.5; page already has the status section).
3. `/blog/daad-vs-university-scholarship-germany/` (96 impr, pos 14.7) — title/meta only: "What Is a DAAD Scholarship? DAAD vs University Funding" ("what is daad scholarship", "daad scholarship in germany").
Do not re-edit these before 24 Dec. Tests: 13 failures (baseline).

**Data health (Neon):** stale list: Cambridge Trust (SCH-032), Oxford Pershing (SCH-035) >30 days; Humboldt ICF (AUTO-4462447B20B31B2A) expected_reopen 7 Dec passed. 15 blocked monitored sources (IMF, OneBeat, Rotary ×2, State Dept ×4, UNHCR ×3, Oxford ×4) — unchanged; the related records were manually verified 27 Nov. Updated (`manual_verified_2026-12-10: …`):
- Oxford-Pershing Square (SCH-035): Opening Soon → Deadline Announced, close 6 Jan 2027 (sbs.ox.ac.uk: "You must apply by 6 January 2027 for the 1+1 MBA"; no open statement).
- Humboldt International Climate Protection Fellowship (AUTO-4462447B20B31B2A): Expected to Reopen → Open, expected_reopen cleared (Humboldt info-event page: current call "starts on 7 December 2026"; closes when the application quota — 35 per programme PDF — is reached, no fixed deadline). Now indexable as a manually verified record.
- Stamped, unchanged: Gates Cambridge SCH-021 (Open, 6 Jan 2027 for some courses; 8 Dec for others; US closed 14 Oct — notes already say so), Reuters Institute FEL-016 (reopens January 2027), Cambridge Trust SCH-032 (no open statement; course funding deadlines), IMF INT-003.
**Needs re-verification next run:** IMF — Workday posting 26-R9863 "2027 FIP – Economists" (7 Jun–27 Aug 2027) exists but shows no closing date or open statement; imf.org says FIP "typically open in early December". EPFL SCH-026 after 15 Dec. Humboldt ICF — check the call has not closed on quota. AUTO Gates duplicate (AUTO-9856C24B25F7D4B1) notes say "earliest used" but close is 6 Jan — candidate for merge/unpublish via Admin.

**Nationality pages:** /pakistan/, /ethiopia/, /egypt/ all 200 with tables; no 5xx; no Open rows with past deadlines. Egypt tag line says "2 open now" but no first-table row is Open (likely counts Rolling rows, like India's EBRD last week) — minor display bug. Pakistan still shows Humphrey "20 May 2026" and Fulbright "1 April 2026" under "Varies by Country/Programme".

**Review queue:** 39 pending_review (33 from the last 7 days; was 23). Biggest groups: application+eligibility ×6 (high), Commonwealth Shared ×2 (high), Rachel and Alan Wyatt ×2 (high), Chinese Government Scholarship ×2, Maastricht NL-High Potential, NL MPP.

**Outreach:** no new replies (Sheffield answered 27 Nov; Aberdeen auto-reply; IBA, TechJuice, Southampton silent). Search Console "Some fixes failed — Excluded by noindex" email (3 Dec) is expected: AUTO pages are now intentionally noindex; don't re-request validation for that issue. Suggested targets: Leeds "Scholarships from external organisations", Manchester "External funding for international students", LSE "External funding" page.
## 2026-12-13: backlink outreach drafts (22, in Gmail Drafts, not sent)

Targets are resource pages that already link to scholarship search tools. Every contact address comes from the organisation's own website.
- UK: Sheffield, Aberdeen Careers, Imperial, Oxford, Nottingham, Bath, Cambridge.
- US: Utah ISSS, Indiana OIS, WSU, Augsburg, Idaho, Coastal Carolina, K-State, Purdue, BU Medical, USC, UNC GFIC, UW-Madison library.
- Other: AUB library guide (invites suggestions), LUMS Career Services, MRC Pakistan.
- Pitch: a free site that links each listing to the official source, shows the date it was last checked, and lets students browse by nationality. Each email asks the reader to forward it if they are the wrong team.
- Not used: WES (comments only), Bowdoin (conflicting director names), Weill Cornell (no suitable address).

## 2026-12-14 — Weekly final-GSC review and scholarship-level update

**Search data (OpenSEO/GSC, final 14 Nov–11 Dec 2026):** 4,332 impressions, 19 clicks (0.44% CTR). Prior final 17 Oct–13 Nov: 1,475 impressions, 12 clicks (0.81% CTR). Current impressions are +193.7% and clicks +58.3%; CTR fell because visibility expanded faster than clicks. The previous period is a valid 28-day final window. The dated 10 Dec repo baseline was 3,943 impressions / 17 clicks for 10 Nov–7 Dec and overlaps the current window, so it is not treated as an independent control.

**Striking-distance query/page signals:** “scholarship level” → /blog/scholarship-eligibility-checklist/ (118 impressions, position 8.7, 0 clicks); “govai fellowship” → /programmes/govai-fellowship/ (11 impressions, position 19, 0 clicks); “gov ai fellowship” (6, pos 20); “2800 hours of work experience” → /blog/chevening-work-experience-calculation/ (9, pos 7.7); “oecd internship programme” → /blog/oecd-internship-programme-guide/ (3, pos 6.7); “paid vs unpaid internships abroad” → /blog/paid-vs-unpaid-internships-abroad/ (6, pos 7.8); “what is a graduate assistantship” → /blog/us-graduate-assistantship-vs-fellowship/ (6, pos 17.5). No new article was created for these clusters.

**Content action:** expanded the existing scholarship eligibility page with a direct H2, “What scholarship level can I apply for?”, a table covering undergraduate, master’s, PhD/doctoral and postdoctoral/professional fellowship levels, and official-provider examples. The page already had an original eligibility screening SVG with descriptive title/description text, so no duplicate visual was added. The new section links directly to Chevening, Erasmus Mundus and Commonwealth provider guidance. Updated page/editorial dates to 14 Dec 2026.

- Content commit: `b2549dbf611779677f8607c4d05989608c1301fd`
- Follow-up cleanup commit: `f00652dccb50b2f92586aef9ac41a89177ce4cb4`
- Sitemap commit: `4e34658c43f3c2b85cdb5da95a5db3eddd1ae966`
- Production deployment: `dpl_3NN5PW2RiLuHb3qXFnaRL4cipRey`, READY, alias `oppmatcher.tech`, no alias error.
- Google inspection for the edited page: PASS / Submitted and indexed / indexing allowed / successful fetch / matching canonical. Last crawl reported 14 Dec 2026 08:13 UTC, which predates the final sitemap commit, so Google has not yet been proven to have recrawled the newest HTML.
- GitHub SEO sitemap/publisher workflow: success (run 49252325249).
- GitHub public content quality workflow: success (run 49252325272).
- A consolidated public-release QA run on an earlier content-fix commit had contracts tests passing, while its real-browser job was still installing Chromium at the time of review. Do not describe browser QA as passed from that run.
- package.json has no npm test script. Repository QA is therefore reported from the actual GitHub Actions jobs above rather than claiming an npm test command.
- OpenSEO keyword-metric/KD data was not available this run; new KD/volume values are unknown. No paid Ahrefs/SEMrush authority metrics were used.

**Official-source checks:** Chevening says its Scholarship is for a one-year UK master’s degree and requires an undergraduate degree that qualifies for UK postgraduate study; Erasmus Mundus Joint Masters require a bachelor’s degree/equivalent or final-year status with graduation before the master’s starts; Commonwealth has separate Master’s and PhD routes and nominating-agency conditions. These sources support the new level-specific explanation.

**SERP/competitor check:** live results include official university scholarship pages (Brunel, Kingston, Aberystwyth, Dundee, LJMU) and third-party scholarship directories. Competitor authority was not estimated without paid tools.

**Next:** allow the scholarship eligibility page to collect new data before another title/content rewrite; monitor the GovAI, OECD, Chevening work-experience and assistantship/fellowship clusters. Do not create duplicate articles for reversed keyword variants.

## 14 Dec 2026 — Weekly lead run (Claude scheduled session)
**Search data (OpenSEO/GSC, 14 Nov–11 Dec):** ~4,330 impressions, ~19–20 clicks (0.45% CTR) vs 3,943 / 17 last lead run (+10% impressions, +2–3 clicks). Same window as this morning's final-GSC review, so no new data beyond it. Only striking-distance row (pos 5–20, ≥20 impr) is still "scholarship level" → /blog/scholarship-eligibility-checklist/ (118 impr, pos 8.7) — edited today by the SEO process; frozen to 28 Dec.

**SEO changes (2 pages, both last edited 27 Nov):**
1. `/programmes/govai-fellowship/` (183 impr, pos 25.6; "govai fellowship" pos 19, "govai summer fellowship 2027" pos 26) — title "GovAI Summer Fellowship 2027: Dates, Pay and Status"; new meta; status row now says Closed for Summer and Winter 2027 (governance.ai pages: "Applications for the Summer Fellowship 2027 are now closed" / "Winter Fellowship are now closed"); new H3 on the DC Summer Fellowship (7 Jun–27 Aug 2027, $24,500, US work authorisation only, no visa sponsorship, closed) and a short "if you missed the 2027 deadlines" section. Sitemap lastmod 2026-12-14.
2. `/blog/commonwealth-scholarship-nominating-agency/` (133 impr, pos 7.9; 0 clicks in the last 7 days at pos 9.2; queries "what is a nominator in commonwealth scholarship") — title "Commonwealth Scholarship Nominator: What It Means"; meta/OG/JSON-LD description now defines a nominator. Body unchanged.
Do not re-edit these before 28 Dec. Tests: same 13 failing tests as baseline (17 "fail" lines incl. 4 file-level rollups; identical before/after).

**Data health (Neon):** stale/past lists: Cambridge Trust SCH-032 (Opening Soon, last verified Aug), Humboldt ICF (expected_reopen 7 Dec passed). Blocked hosts (403/429, no success in 30 days): ADB ×2 (new), IMF, OneBeat, Rotary ×2, State Dept ×4, UNHCR ×3, Oxford ×4. Updated (`manual_verified_2026-12-14`):
- Humboldt ICF (AUTO-4462447B20B31B2A): the nightly auto-recheck had flipped it back to Expected to Reopen (from generic quota wording) → Open, expected_reopen cleared (info-event page: current call "starts on 7 December 2026", closes when the application cap is reached; no closure notice). The programme PDF says the cap is 105, not 35 — the eligibility_notes "35" figure needs owner correction.
- Stamped, unchanged: EPFL SCH-026 (15 Dec), IMF INT-003 (no 2027 dates on imf.org), ADB INT-016 (2026 deadline 16 Mar passed, "no open opportunities"), Cambridge Trust SCH-032 (page silent on dates/open).
**Needs re-verification next run:** Humboldt ICF — whether the auto-checker flips it again and whether the call has closed on quota; EPFL after 15 Dec (should auto-close); IMF FIP Workday posting; Cambridge Trust "Opening Soon" label (owner decision).

**Nationality pages:** /kenya/, /bangladesh/, /indonesia/ all 200 with tables (26/25/16 rows); no 5xx; no Open rows with past deadlines. Kenya tag line "2 open now" counts EBRD Rolling (same quirk as India/Egypt).

**Review queue:** 57 pending_review (34 in last 7 days, 32 high-risk). Biggest groups: Study in Lithuania ×6, Commonwealth Shared ×4, Research Fellowships ×3, UWRA Aging ×3, University of Cambridge ×3.

**Outreach:** no replies in Gmail to the 13 Dec drafts or earlier targets.

## 2026-12-15 — Subscribable deadline calendar
- New: /deadlines/calendar/ (all verified deadlines, grouped by month) and /deadlines/calendar/<nationality>/ (filtered by country_scope rules and country routes).
- iCalendar feeds: /deadlines/calendar/feed.ics and /deadlines/calendar/<nationality>/feed.ics, with all-day events, a reminder 14 days before each deadline and a 12h refresh hint. Subscribe buttons for Google, Apple and Outlook.
- Only curated (reviewed) records with a future official date; closed and past items are excluded. Nationality pages with fewer than 3 deadlines are noindexed and left out of the sitemap.
- Launch data: 30 future deadlines and 6 future opening dates.
- Linked from /deadlines/ and every nationality page; added to the dynamic sitemap. Tests: tests/deadline-calendar.test.mjs (6).
- Backlink angle: a free calendar feed is something university and NGO pages can link to or embed, unlike a plain list.

## 2026-12-16: Awards batch (SCH-070 to SCH-082)
- 13 awards checked against official pages, each with a country_scope rule and study levels: Radboud Scholarship Programme, Twente UTS, Helsinki scholarship programme (window 5–19 Jan 2027), Aalto Excellence (master's, closes 5 Jan 2027), Felix at SOAS (India, 26 Feb 2027), Sciences Po Émile Boutmy (bachelor's, 13 Jan 2027), UCD Global Excellence (regional deadlines in notes, no single date), Sussex Chancellor's International (master's, 11 Jun 2027), Manchester GREAT (Germany/Greece/Nigeria, 4 May 2027), Sydney VC International (S2 rounds to 3 May 2027), Mandela Rhodes 2028 (African citizens, 9 Mar–14 Apr 2027), GOI-IES 2027 (Expected to Reopen) and Aga Khan ISP 2027 (Expected to Reopen).
- GOI-IES and Aga Khan rules are marked next_cycle_pending; no dates were guessed.
- Skipped, not verifiable yet: Eric Bleumink (nomination closed 1 Dec, full country list not on page), Master Mind Flanders (2027-28 under review), Padova (2027/28 call not published), Trinity Global Excellence (2027 dates not posted), Taiwan MOE (dates set per office).
- Live check: the Indian calendar went from 22 to 29 deadlines.

## 2026-12-16: Scholarship eligibility checker
- New page /scholarships/checker/, rendered on the server so it works without JavaScript. Filters: nationality (required), level, destination, type, funding, open-only. Uses the same country_scope rules as the nationality pages and covers only reviewed programmes.
- The empty form is indexable (WebApplication, FAQPage and BreadcrumbList structured data). Result URLs with ?nationality= are noindex and canonicalise to the landing page, so filter combinations don't create thin pages.
- Linked from /scholarships/, /scholarships/for/ and /deadlines/, and added to the dynamic sitemap. Tests: tests/checker.test.mjs (3).
- Target queries: "scholarship eligibility checker", "which scholarships can I apply for", "scholarships I am eligible for".

## 17 Dec 2026 — Weekly lead run (Claude scheduled session)
**Search data (OpenSEO/GSC, 17 Nov–14 Dec):** 4,770 impressions, 20 clicks (0.42% CTR) vs ~4,330 / ~19–20 last lead run (+10% impressions, clicks flat). Weekly impressions fell: 1,260 (8–14 Dec) vs 1,868 (1–7 Dec), −33%. Only striking-distance row (pos 5–20, ≥20 impr) is still "scholarship level" → /blog/scholarship-eligibility-checklist/ (120 impr, pos 8.8) — frozen to 28 Dec.

**Re-measure of the 1 Dec title/meta pass (28 days):** chevening-work-experience 157 impr / 1 click (pos 7.5); msca-mobility-rules 116 / 0 (11.1); phd-fellowship-vs-research-grant 100 / 1 (6.7; 7-day pos 4.7); essay-common-mistakes 79 / 0 (12.2); un-internship-checklist 59 / 1 (7.8); mext 55 / 0 (9.8). No second title rewrite this week; GSC shows almost no query rows for these pages.

**SEO change (1 page):** `/blog/chevening-work-experience-calculation/` — factual fix plus new H2 "How many years is 2,800 hours of work experience?" (hours-per-week → weeks table, two-year-minimum explanation). The page said the hours "can be built up over a different period"; chevening.org/scholarships/who-can-apply/work-experience/ says "you must have acquired this experience over a minimum of two years". Queries: "2800 hours of work experience" (pos 7.7), "2800 hours work experience in years" (9.5), "chevening work experience requirement" (11). Title/meta unchanged. dateModified + sitemap lastmod 2026-12-17. Commit 066afc9; deployment dpl_62v8avneiPVR2gafDFWNxrF5dwfV READY, live page checked. Do not re-edit before 31 Dec. Tests: same 17 "not ok" lines as before the change (13 tests + 4 file rollups).

**Data health (Neon):** stale/past list: EPFL SCH-026 (close 15 Dec passed), Humboldt ICF (expected_reopen 7 Dec). 17 blocked monitored sources (same set as 14 Dec). Updated (`manual_verified_2026-12-17`):
- EPFL Master Excellence Fellowship (SCH-026): Deadline Announced → Closed (epfl.ch: "Deadline: December 15"; only 31 Jan for EPFL consecutive-Master students). eligibility_notes corrected: removed an unconfirmed "31 March" external round.
- Stamped, unchanged: IMF INT-003 (imf.org: FIP "typically open in early December", no 2027 dates); Clarendon SCH-007 and Weidenfeld-Hoffmann SCH-008 (ox.ac.uk: apply by the course's December or January deadline; W-H interviews April 2027).
- **Blocked by the safety check, not done:** Humboldt ICF (AUTO-4462447B20B31B2A) Expected to Reopen → Open. The nightly checker flipped it back again on 16 Dec; the info-event page still says the call "starts on 7 December 2026" with no closure notice. Owner to set it in Admin and fix the auto-checker rule (third flip in 10 days).
**Needs re-verification next run:** Humboldt ICF status; IMF FIP Workday posting; Gates Cambridge after 6 Jan; Cambridge Trust "Opening Soon" label (owner decision); AUTO Gates duplicate AUTO-9856C24B25F7D4B1.

**Nationality pages:** /philippines/, /vietnam/, /nepal/ all 200 with tables (13/15/8 named rows); no 5xx; no Open rows with past deadlines.

**Review queue:** 66 pending_review (27 in last 7 days, 36 high-risk overall). Biggest groups: Study in Lithuania ×6, Research Fellowships ×3, UWRA Aging ×2, Orlando Health APP ×2, University of Cambridge ×2, Commonwealth Shared ×2.

**Outreach:** the 22 drafts were sent on 13 Dec. Only reply: Sheffield (14 Dec, declined; Farhan replied 15 Dec). No bounces or other replies. Not-yet-contacted suggestions: Leeds, Manchester, LSE external-funding pages.

## 2026-12-20: Data fix and admin dashboard clarity
- SCH-058 KTH Scholarship: the record used 1 April 2027 (results day) as the application deadline. The official page says applications open 1 Dec 2026 and close 15 Jan 2027, so the record is now Open, 2026-12-01 to 2027-01-15. A scan of all future-dated records found no other case where the results date was used as the deadline.
- Admin "What visitors can use right now": "Official calls currently advertised open" counts only the fixed list of 11 auto-rechecked calls in lib/official-open-calls.js, all past deadline, so it showed 0. Added a "Reviewed programmes open or opening soon" metric (46 today, 35 with a future deadline) and relabelled the old one.
- Test suite: 17 known failures (design-preview and isolation tests, plus home-openings, job-posting-schema, provider-expansion and review-queue-groups). They are identical with and without this change.

## 2026-12-20: 55 more nationalities
- COUNTRIES grew from 35 to 90: countries named in stored eligibility rules (Tunisia, Liberia, Togo, Algeria, Libya, Guinea, Madagascar, Eswatini, Benin, Gambia, DRC, Niger, Mali, Gabon, Burundi, Burkina Faso, Angola, Sudan, South Sudan, Somalia, Côte d'Ivoire, Mauritius, Türkiye, Lebanon, Jordan, Maldives, Laos, Timor-Leste, Central Asia, Caucasus, Ukraine, Moldova, Albania, Bosnia, PNG, Fiji) plus major source countries for the checker (Iran, Iraq, Syria, Yemen, Palestine, China, Mexico, Brazil, Colombia, Peru, Bolivia, Ecuador, Jamaica, Haiti).
- Gating is unchanged: a nationality page exists only with at least 6 programmes naming the country. Country calendar pages now use the same rule (countryCalendarQualifies), so countries matched only by worldwide programmes are noindexed and left out of the sitemap instead of duplicating the main calendar. Every country still works in the checker and its ICS feed.
- Destination and level page titles fall back to shorter wording for long nationality names (title-length test covers all 90 countries).
- The /scholarships/for/ hub picks up newly qualifying countries at the daily hub refresh.
- Follow-up the same day: near-duplicate guard. Some new countries had exactly the same named-programme set as another (Sudan/South Sudan, Fiji/PNG, Togo/Lesotho, Armenia/Azerbaijan, Laos/Timor-Leste, Kyrgyzstan/Tajikistan, Burkina Faso/Burundi). qualifyingCountries now skips a country whose named set has Jaccard ≥ 0.9 with a country already kept (COUNTRIES order = priority, so the original 35 win). The same gate now applies to nationality, level, destination and calendar pages. Skipped countries return 404/noindex and stay out of the sitemap, but still work in the checker. Tests: tests/nationality-dup.test.mjs.

## Weekly GSC and content review: 21 December 2026

Final GSC window: 2026-11-23 to 2026-12-20 (Pacific Time), 110 page rows. Summed page rows: 5,098 impressions and 23 clicks, 0.45% aggregate CTR. Previous final window 2026-10-26 to 2026-11-22: 1,871 impressions and 11 clicks, 0.59% aggregate CTR, 76 page rows. Impressions increased 172.3% and clicks 109.1%; CTR decreased by 0.14 percentage points. The repo's prior dated baseline overlaps these windows, so it was not treated as an independent control.

Highest-priority query/page signals included: "2800 hours of work experience" -> Chevening work-experience guide (11 impressions, position 7.3); "govai fellowship" -> GovAI programme page (12, position 18.3); "gov ai fellowship" -> same page (6, position 20); "govai fellowship 2027" (3, position 12.7); "paid vs unpaid internships abroad" -> paid/unpaid guide (7, position 6.4); "scholarship eligibility requirements" -> eligibility checklist (10, position 18.6); "scholarship documents" -> application documents guide (2, position 5.5); "OECD internship programme" -> OECD guide (3, position 6.7); "OECD application status" (3, position 8); "graduate assistantship vs fellowship" -> assistantship guide (1, position 7); "graduate assistantship or fellowship" (2, position 16.5); "how to apply for MEXT scholarship undergraduate" -> MEXT guide (2, position 5.5); "knight hennessy application" -> Knight-Hennessy guide (3, position 13.3); and "msca mobility rule" -> MSCA guide (5, position 9.4). All had zero clicks in the cited query/page rows except the explicitly recorded page-level clicks elsewhere.

Existing page improved instead of creating a duplicate: /blog/scholarship-application-documents/. Added a clearer stage-based explanation, current Chevening source example, an original accessible SVG preparation flow, and removed a duplicated Chevening paragraph. Provider checks used current Chevening guidance and university scholarship pages. Chevening's current guidance confirms two referee details at application stage, later two reference letters and an official undergraduate degree certificate for interview-stage checks; transcripts do not replace that certificate. The page remains index,follow and retains AdSense, canonical, internal links and source links.

Content commit: 53dbc3f7a4fec2154459c4cbd5513445be37e134
Sitemap commit: 5322100af89ef3434f8dc6ce15add2229143d449 (updated this URL lastmod to 2026-12-21)
Final SEO-log commit is this documentation update.

Keyword KD/volume: OpenSEO keyword research was not completed in this run because the attempted research call schema required seeds; no paid Ahrefs/SEMrush metrics were used. Any new KD/volume not directly measured is UNKNOWN.

Deployment status at review end: Vercel production deployment for sitemap commit 5322100af89ef3434f8dc6ce15add2229143d449 was BUILDING, not READY, so publication/deployment of the final sitemap state was not yet verified. GitHub Actions: public-content-quality job for content commit was CANCELLED; consolidated QA contracts job was still IN PROGRESS after syntax checks and production tests passed; sitemap/public-page verification was IN PROGRESS. Therefore no full test-suite pass or final deployment pass is claimed.
## 21 Dec 2026 — Weekly lead run (Claude scheduled session)
**Search data (OpenSEO/GSC, 21 Nov–18 Dec):** 5,036 impressions, 22 clicks (0.44% CTR) vs 4,770 / 20 last lead run (+5.6% impressions, +2 clicks). Weekly impressions keep falling: 997 (12–18 Dec) vs 1,260 (8–14 Dec) and 1,868 (1–7 Dec). Only striking-distance row (pos 5–20, ≥20 impr) is still "scholarship level" → /blog/scholarship-eligibility-checklist/ (120 impr, pos 8.8) — frozen to 28 Dec.

**SEO changes (title/meta only, body and dateModified unchanged; both pages last edited 2–3 Dec):**
1. `/blog/international-internship-work-visa-requirements/` (332 impr, pos 25.9; "internship visa uk" 26 impr and "internship visas" 25 impr, both pos ~65) — title "Internship Visa Requirements: UK and US Rules"; meta/OG names UK GAE and Student visa rules and US J-1 intern/trainee (all already covered in the body).
2. `/blog/knight-hennessy-scholars-application/` (123 impr, pos 16.4; 7-day pos 9.9, 0 clicks; no query rows) — title "Knight-Hennessy Application: Deadline and Essays"; meta states the 2027 cohort closed 6 Oct 2026 and the 2028 application opens summer 2027 (knight-hennessy.stanford.edu application-deadlines page, checked 21 Dec).
Do not re-edit these before 4 Jan. Tests: same 13 failing tests (17 "not ok" lines incl. 4 file rollups) before and after.

**Code fix:** `api/reverify.js` — the nightly re-check now skips records whose last_recheck_outcome starts `manual_verified` and whose last_verified_at is under 30 days old. Reason: it overwrote the 20 Dec KTH fix the same evening (results day again stored as the deadline) and keeps flipping Humboldt ICF. The expired-deadline auto-closer still applies to these records. Test added in tests/manual-checks.test.mjs.

**Data health (Neon):** no Open/Opening Soon records past their close date and none unverified for 30+ days. 17 blocked monitored sources (same set as 14/17 Dec). Updated (`manual_verified_2026-12-21`):
- KTH Scholarship (SCH-058): Opening Soon, open 15 Jan / close 1 Apr 2027 → Open, open 1 Dec 2026 / close 15 Jan 2027 (kth.se: "1 December 2026: Application opens", "15 January 2027: Application closes", "1 April 2027: Scholarship results announced"). The nightly checker had reverted the 20 Dec fix.
- Stamped, unchanged: UNFPA Global Internship Roster (INT-020, closes 31 Dec 2026 23:59 New York time), IMF FIP (INT-003, imf.org still gives no 2027 dates).
- Not changed: Humboldt ICF (AUTO-4462447B20B31B2A) is Expected to Reopen again (auto, 19 Dec). The main programme page now blocks fetching (robots); the info-event page still says the call "starts on 7 December 2026"; the checker's stored text says the cap is 140 applications, the programme PDF says 105. Could not confirm the call is still open, so not set Open (last week's attempt was blocked by the safety check). Cambridge Trust SCH-032: page still gives only course funding deadlines, awarding Feb–July, no open statement. Eiffel SCH-020: Campus France news page says both 6 Jan and 8 Jan 2027 for the institutions' deadline; the record keeps 6 Jan (the earlier).
**Needs re-verification next run:** Humboldt ICF status and cap; KTH SCH-058 stays Open/15 Jan after tonight's re-check; Gates Cambridge after 6 Jan; Eiffel after 6 Jan; AUTO Gates duplicate AUTO-9856C24B25F7D4B1.

**Nationality pages:** /uganda/, /sri-lanka/, /zimbabwe/ all 200, indexable, with named and worldwide tables; no 5xx; no Open rows with past deadlines. The pages showed KTH as Opening Soon / 1 April (fixed in the DB this run).

**Review queue:** 75 pending_review (19 in the last 7 days). Biggest recent groups: Study in Lithuania ×3 (high), Current Students ×3, UCL ×3, UNESCO ×2.

**Outreach:** no new replies or bounces since Sheffield (14 Dec, answered 15 Dec). The "OppMatcher backlink targets" sheet was not found in Drive. Suggested not-yet-contacted targets: Leeds, Manchester and LSE external-funding pages.

## 2026-12-22: AdSense rejection ("Low value content"): response
- Diagnosis: about 24 GSC clicks in 28 days (not enough "user interest"); about 150 templated combination pages added in December against near-zero traffic; About page did not say who runs the site.
- Country x level and country x destination pages are now noindex,follow (TEMPLATE_ROBOTS in lib/list-pages.js) and out of the sitemap. Per-country calendars are noindex,follow plus an X-Robots-Tag header, and only /deadlines/calendar/ stays in the sitemap. All pages still work for visitors and in the checker. Indexed: programme pages, nationality pages, fully funded, closing soon, main calendar, checker, blog. Test: tests/template-noindex.test.mjs.
- About page: new "Who runs OppMatcher" section (Farhan Shah, UK-based IT project manager) with how programmes are checked, the no-guessing rule and a real correction example (the KTH deadline).
- Plan: do not request review until GSC shows sustained daily clicks; grow traffic through January outreach, deadline-channel distribution and deeper guides on queries already getting impressions.

## 2026-12-22: GSC "Job Postings structured data" email
- The 4 non-critical warnings (postalCode, addressRegion, streetAddress, baseSalary) are left as they are: exact_vacancies stores none of them and providers (UNICEF, UNDP, FAO) mostly don't publish them, so filling them in would mean inventing data. Google does not block JobPosting results for these warnings.
- Fixed real data errors found while checking: no JobPosting for blank titles or "Various Locations" (which was being sent as addressCountry). FAO "Country-City" locations ("Italy-Rome") are now split into locality and country, keeping Timor-Leste and Guinea-Bissau whole (splitLocation in api/public-opportunities.js). Tests added in tests/job-posting-schema.test.mjs.
- Test baseline note: the 4 extra failures seen 19–20 Dec came from missing node_modules after the workspace was replaced. With `npm install` the baseline is back to 13.

## 2026-12-22 (evening): full AdSense audit after the 5th "low value content" rejection
Findings and fixes:
1. **Developer notes shown to visitors on flagship pages.** 46 records (Chevening, Commonwealth, Rhodes, Knight-Hennessy, Clarendon, Weidenfeld, MEXT, GKS, the UN internships, Fulbright, etc.) displayed pipe-separated internal notes such as "Store constituency-specific rules separately before auto-matching" and "exact closing date should be captured before production launch", and 7 more had "normalized"/"parent record" jargon. All 53 were rewritten as labelled, student-facing sentences (Age / Academic record / Experience / Language), keeping every fact and dropping internal notes and stale timing that contradicted verified dates. Originals backed up in seo/backups/eligibility-notes-before-2026-12-22.json.
2. **Programme page template wording.** Removed "in our record" phrasing from facts and FAQ answers; split the raw education list into "Study level" and "Education needed" (educationFacts in lib/programme-pages.js).
3. **/latest** (main nav) listed 135 unreviewed automatic leads, each with the same sentence. Now noindex,follow, out of the sitemap, with the disclaimer shown once per section and no "0 official open calls" counter.
4. **Thin pages hidden from search:** /worldwide and /prepare (JavaScript tool pages), /scholarships/europe/ (101 original words) and /internships/international-organisations/ (53 original words), now noindex, out of the sitemap, no ad loader.
5. **Homepage counters** showed "…" to crawlers; now ship floor values (240+, 190+, 360+) that the live script replaces.
6. **Missing Terms of Use page:** added /terms and linked it from every footer (shared chrome, all 74 blog guides, /latest and /opportunities). The blog footers also gained About, Contact and Privacy links.
7. **Privacy policy lacked AdSense-required disclosures:** added the third-party vendor cookie statement, Google Ads Settings opt-out and aboutads.info.
8. **Public design-preview pages** (about-preview, launch-ready, mobile-visual-v4 and others) now redirect to the homepage; files kept for tests.
9. Duplicate title fixed (blog international-internships guide vs /internships/).
Not changed: 50 blog guides share one publish date (23 Oct 2026). Dates are left as they are, because rewriting them would be misleading. 27 rolling-intake programme pages (UN internships, Fulbright, DAAD EPOS) were last checked in August and still need re-verification.
Biggest remaining factor: traffic (~1 click/day). Do not request review until GSC shows sustained growth (check booked 20 Jan 2027).

## 24 Dec 2026 — Weekly lead run (Claude scheduled session)
**Search data (OpenSEO/GSC, 24 Nov–21 Dec):** 5,353 impressions, 24 clicks (0.45% CTR) vs 5,036 / 22 last lead run (+6% impressions, +2 clicks). Weekly impressions: 1,093 (15–21 Dec) vs 1,260 (8–14 Dec in this window) — the decline has slowed. Only striking-distance row (pos 5–20, ≥20 impr) is still "scholarship level" → /blog/scholarship-eligibility-checklist/ (120 impr, pos 8.8) — frozen to 28 Dec.

**SEO changes (2 pages; last content edits 23 Nov and 3 Dec — the 22 Dec AdSense commit only touched their footers):**
1. `/blog/masters-scholarships-international-students-guide/` (41 impr, pos 29.4; 7-day pos 7.7; query "how to get scholarship for maters in abroad" 13 impr, pos 19.3, wording not used on the page) — title "How to Get a Master's Scholarship Abroad: 4 Routes"; new meta (old one was 95 chars and generic); og:title updated; new H2 "How to get a scholarship for a master's abroad: a 12-month plan" (5 timed steps, no new provider dates — it reuses facts already on the page). dateModified + sitemap lastmod 2026-12-24.
2. `/blog/us-graduate-assistantship-vs-fellowship/` ("grad research asst fellowship" 19 impr, pos 9.1, 0 clicks) — title "Graduate Assistantship vs Fellowship (TA, RA, GA)"; meta names graduate research assistantship; new H2 "Graduate research assistantship vs fellowship" (comparison table, IRS Publication 970 wages vs fellowship tax treatment, nonresident/treaty note). dateModified + sitemap lastmod 2026-12-24.
Do not re-edit these before 7 Jan. Tests: same 13 failing tests before and after.

**Data health (Neon):** no Open/Opening Soon records past close date or unverified 30+ days. 17 blocked monitored sources (same set). Previous items: KTH SCH-058 held Open / 15 Jan (the reverify skip works); Gates Cambridge SCH-021 and its AUTO duplicate AUTO-9856C24B25F7D4B1 both Open / 6 Jan (duplicate still needs owner merge); Eiffel SCH-020 Open / 6 Jan. Updated (`manual_verified_2026-12-24`):
- UBC International Scholars Program (SCH-036): Rolling (close 2 Dec) → Closed; notes corrected from "deadline 15 November / 1 December" to the official extended deadline 2 Dec 2026 12:00 PM PT (you.ubc.ca: "Applications for the September 2027 intake are closed").
- Humboldt ICF (AUTO-4462447B20B31B2A): removed the unverified "(35)" application cap from notes (event page gives no number; checker text says 140, PDF said 105). Status not changed: main page blocks fetching, event page only says the call "starts on 7 December 2026".
- Stamped: UNICEF INT-005 (min age 18 set), WHO INT-007 (min age 20 set), FAO INT-012 (stipend amount not on main page — owner may want to drop "approximately US$700"), Manaaki SCH-010 (official dates page still only says the 2024 round closed).
- Could not read: OECD, UNDP, IFAD, DAAD EPOS (fetch errors/robots); 15 of the 24 rolling/varies records still last verified 19 Aug.
**Needs re-verification next run:** Gates Cambridge and Eiffel after 6 Jan (should auto-close); KTH after 15 Jan; Humboldt ICF; UNFPA INT-020 after 31 Dec; OECD/UNDP/IFAD/DAAD EPOS rolling records.

**Nationality pages:** /ghana/, /egypt/, /ethiopia/ all 200, index,follow, with tables (25/21/15 listed programmes); no 5xx.

**Review queue:** 79 pending_review overall (40 high-risk); 13 in the last 7 days (Study in Lithuania ×2 high, UNESCO ×2, UNOPS ×2, UCL ×2, Humboldt ×1).

**Outreach:** no new replies or bounces since Sheffield (14 Dec). Suggested targets unchanged: Leeds, Manchester, LSE external-funding pages.

## 2026-12-28 — Weekly GSC and content review

**Final GSC window:** 2026-11-30 to 2026-12-27. Page rows: 115. Summed page rows: **5,806 impressions, 16 clicks, 0.28% CTR**. Previous final 28-day window used for comparison: 2026-11-02 to 2026-11-29, **2,256 impressions, 16 clicks, 0.71% CTR**. This is +157.4% impressions, flat clicks, and CTR down 0.43 percentage points. These are page-row sums from connected GSC, not Search Console's aggregate property total; keep that distinction in future reports.

The latest repo baseline before this run was the 24 Dec lead log: 2026-11-24 to 2026-12-21, **5,353 impressions and 24 clicks (0.45%)**. It overlaps the current period and is therefore not an independent control.

**Current striking-distance query/page signals (5–20, zero clicks):**
- `2800 hours of work experience` → `/blog/chevening-work-experience-calculation/`: 10 impressions, position 7.1.
- `2800 hours work experience in years` → same page: 5 impressions, position 9.2.
- `govai fellowship` → `/programmes/govai-fellowship/`: 12 impressions, position 18.0.
- `govai fellowship 2027` → same page: 2 impressions, position 15.0.
- `ai governance fellowship` → same page: 1 impression, position 10.
- `graduate research asst fellowship` → `/blog/us-graduate-assistantship-vs-fellowship/`: 22 impressions, position 9.3.
- `graduate assistantship or fellowship` → same page: 2 impressions, position 12.
- `assistantship synonym` → same page: 2 impressions, position 17.5.
- `documents required for scholarship` → `/blog/scholarship-application-documents/`: 4 impressions, position 9.5.
- `documents required for scholarship form in college` → same page: 1 impression, position 10.
- `eligibility for scholarship` → `/blog/scholarship-eligibility-checklist/`: 2 impressions, position 5.5.
- `eligibility of scholarship` → same page: 1 impression, position 11.
- `how to qualify for scholarship` → same page: 1 impression, position 20.
- `does UNESCO pay interns` → `/blog/unesco-internship-programme-guide/`: 1 impression, position 8.
- `how to apply for UNESCO internship` → same page: 1 impression, position 7.
- `MSCA mobility rule` → `/blog/msca-postdoctoral-mobility-rules/`: 5 impressions, position 9.4.
- `Humboldt fellowship 2026` → `/programmes/humboldt-research-fellowship/`: 3 impressions, position 17.

**Page-level opportunities:** scholarship application documents = 561 impressions / 2 clicks / position 12.2; scholarship eligibility checklist = 463 / 0 / 16.2; Chevening work experience = 214 / 1 / 7.7; UNESCO internship = 173 / 2 / 13.4; MSCA mobility = 85 / 0 / 11.1; US graduate assistantship vs fellowship = 165 / 0 / 20.6; Knight-Hennessy = 97 / 0 / 17.9; OECD internship = 80 / 0 / 21.2.

**Content decision:** no new indexable article and no substantive page rewrite this week. The strongest pages have been edited recently: scholarship documents on 21 Dec; master's and assistantship guides on 24 Dec; several AdSense/indexability changes on 22 Dec. Re-editing them immediately would make attribution impossible and risks churn. The Chevening work-experience page was already updated 17 Dec and directly answers the 2,800-hour query. The current official source confirms the 2,800-hour rule, that the experience must be after the undergraduate degree, and that it must be acquired over at least two years. No duplicate article is justified.

**Live source/competitor checks:** current Chevening guidance confirms the 2,800-hour rule and eligible experience types. GovAI's official Winter Fellowship 2027 pages say applications are closed and the UK fellowship runs 18 January–9 April 2027; the official opportunities page lists the programme and says applications are accepted worldwide when a call is open. OECD's current internship vacancy says full-time students must remain enrolled for the internship, applications are rolling, and the current vacancy closes 31 December 2026. Current university sources distinguish graduate assistantships as service/work appointments from fellowships as awards without the same service obligation. MSCA guidance from UKRI and university sources confirms the 12-month-in-36-month mobility rule and nationality distinction for European vs Global Postdoctoral Fellowships. Search competitors include Go Overseas/IES for paid-vs-unpaid internship intent and university graduate-school pages for assistantship/fellowship intent. No paid Ahrefs/SEMrush metrics were used.

**Keyword metrics:** fresh OpenSEO keyword research was blocked by the account's remaining **3 credits**; the attempted request required about 17 credits. New KD/volume values are therefore **UNKNOWN**. No paid third-party metrics were substituted.

**Audit:** newest completed OpenSEO audit is `b0bc9e3c-5471-4c99-a4da-e42ce6b3f1e7`, 20/20 pages, completed 30 Nov 2026. No newer full audit was run because the account does not have enough OpenSEO credits for additional paid research. Older 50-page audit `e713e988-51f6-48d7-beae-6e297d6c0b31` completed 23 Nov. These are crawl samples, not full-site coverage.

**GitHub/Vercel:** repository HEAD is `03e3f56d58fa83644b00aa483e3b8c22068bb641` (27 Dec daily programme-index refresh). The latest relevant SEO workflow results on 24 Dec: public content quality **success** and SEO sitemap/publisher coverage **success** for `4ee43aaa41862aec88acd0b57069bcead4dfd156`; consolidated v5 QA **failure**. The current production deployment for HEAD `03e3f56d...` is **READY** on Vercel. No content/sitemap change was made this week, so no sitemap lastmod was changed.

**Remaining blockers:** CTR remains low; the final page-row CTR is 0.28%. The current site has only 16 clicks in the final 28-day page-row sum. The repo log records an AdSense low-value-content rejection and a planned review only after sustained traffic growth. Several rolling programme records still need source re-verification, including OECD/UNDP/IFAD/DAAD EPOS; Gates Cambridge and Eiffel need post-deadline verification; Humboldt ICF remains unresolved. These are data-freshness issues, not reasons to create duplicate SEO pages.

## 28 Dec 2026 — Weekly lead run (Claude scheduled session)
**Search data (OpenSEO/GSC date rows, 28 Nov–25 Dec):** 5,691 impressions, 19 clicks (0.33% CTR) vs 5,353 / 24 last lead run (+6% impressions, −5 clicks). Last 7 days (19–25 Dec): 1,280 impressions vs 1,093 the week before — first weekly rise since early December. "scholarship level" (120 impr, pos 8.8 over 28 days) had no impressions in the last 7 days after the 14 Dec edit; not touched. Striking-distance rows (pos 5–20, ≥20 impr): only "scholarship level", "grad research asst fellowship" (edited 24 Dec) and "how to get scholarship for maters in abroad" (edited 24 Dec).

**SEO changes (title/meta only; neither page edited in the last 14 days except the hub-refresh/footer commits):**
1. `/scholarships/japan/` — receives ~60 impressions for "mext scholarship 2027"-type queries at pos 45–90, but its title was "Japan Scholarships 2027". Title → "MEXT Scholarship 2027 & Japan Scholarships"; meta now names embassy vs university recommendation, who can apply, monthly support, JASSO and private awards (all already in the body).
2. `/scholarships/middle-east/` — "middle eastern scholarships" 41 impr, pos 42; meta was generic. Title → "Middle Eastern Scholarships 2027: Türkiye and Saudi"; meta names Türkiye Scholarships, Study in Saudi Arabia, KAUST and Qatar/UAE university awards (all in the body).
Do not re-edit these before 11 Jan. Tests: 13 failing before and after (a first draft of the Middle East title was 66 raw chars with &amp; and failed the title test; shortened).

**Data health (Neon):** no Open/Opening Soon records past close date or unverified 30+ days; one record with expected_reopen_date passed (Humboldt ICF, 7 Dec). Same 17 blocked monitored sources. Previous items: KTH SCH-058 still Open / 15 Jan; Gates SCH-021 + duplicate AUTO-9856C24B25F7D4B1 Open / 6 Jan (merge still pending); Eiffel SCH-020 Open / 6 Jan; UNFPA INT-020 Open / 31 Dec. Stamped `manual_verified_2026-12-28` (no field changes, official pages agree with the records): IMF FIP INT-003 (still no 2027 dates), UN ILFP FEL-020, EIB INT-025, IDB INT-026, UNESCO INT-023, ECB INT-027, WTO INT-011, WIPO FEL-015, OECD INT-004.
- Humboldt ICF (AUTO-4462447B20B31B2A): programme page is readable again. It says "The next call for applications will open on 7 December 2026" and caps each call at 140 applications (105 prospective leaders + 35 postdocs). Notes updated with the cap. Status not changed: the page does not say the call is open now.
- Not verified: Yale World Fellows FEL-006 (page now redirects to jackson.yale.edu; fetch not permitted this run), UNDP, IFAD, DAAD EPOS.
**Needs re-verification next run:** Gates Cambridge + Eiffel after 6 Jan (should auto-close); UNFPA INT-020 after 31 Dec; KTH after 15 Jan; Humboldt ICF status; Yale World Fellows new URL (update official_source_url); UNDP/IFAD/DAAD EPOS.

**Nationality pages:** /nigeria/, /bangladesh/, /kenya/ all 200, index,follow, with programme tables; no 5xx.

**Review queue:** 82 pending_review; 7 in the last 7 days (Study in Lithuania ×3 high, UNOPS Internships ×2 medium, Global Healthcare Leaders ×1 high, UCL Global Undergraduate ×1 high).

**Outreach:** no replies or bounces since Sheffield (14 Dec). Backlink-targets sheet still not found in Drive. Suggested targets unchanged: Leeds, Manchester, LSE external-funding pages.

## 31 Dec 2026 — Weekly lead run (Claude scheduled session)
**Search data (OpenSEO/GSC date rows, 1–28 Dec):** 5,772 impressions, 17 clicks (0.29% CTR) vs 5,691 / 19 last lead run (+1% impressions, −2 clicks). Last 7 days (22–28 Dec): 1,551 impressions vs 1,280 (19–25 Dec) — second weekly rise. Striking-distance rows (pos 5–20, ≥20 impr): "scholarship level" (no impressions since 14 Dec), "grad research asst fellowship" and "how to get scholarship for maters in abroad" (both edited 24 Dec), "scholarship resume" → /blog/scholarship-cv-template/ (24 impr, pos 13.3), "chevening scholarship" → Chevening guide (23 impr, pos 9.5, 1 click).

**SEO change (title/meta only, body and sitemap lastmod unchanged; last content edit 7 Dec):**
1. `/blog/unesco-internship-programme-guide/` (221 impr, pos 11.2, CTR 0.9%; queries "does unesco pay interns", "unesco paid internship program(me)", "how to apply for unesco internship", "unesco internship application" at pos 4.5–11) — title "Are UNESCO Internships Paid? Rules and How to Apply"; meta leads with "UNESCO does not pay interns" and names age 20+, final-year/recent graduates, English or French. Checked on careers.unesco.org Internship Programme page 31 Dec: "UNESCO does not remunerate interns", "at least 20 years old", 1–6 months, English or French. og:title updated to match.
Do not re-edit before 14 Jan. Tests: 13 failing before and after.

**Data health (Neon):** no Open/Opening Soon records past close date; no Opening Soon with a passed open date. Stale: Stipendium Hungaricum SCH-022 (last verified 1 Dec). Reopen date passed: Humboldt ICF only. Same 17 blocked monitored sources. Updated (`manual_verified_2026-12-31`):
- Stipendium Hungaricum (SCH-022): Opening Soon, no dates → Open, close 1 Feb 2027 (apply.stipendiumhungaricum.hu: 15 Dec "application has started", 22 Dec "extended to 1 February 2027, 2 p.m. (CET)"; Call 3.4.2: Sending Partners may set different deadlines — now in notes).
- Yale World Fellows (FEL-006): Expected to Reopen → Closed, close 2 Dec 2026; official_source_url → jackson.yale.edu/international-leadership-center/yale-world-fellows ("Applications for the 2027 World Fellows program have closed").
- DAAD EPOS (SCH-013): stamped; 2027/28 deadline list says "see website of the course" for every course.
- Not changed: Humboldt ICF (page still says "next call ... will open on 7 December 2026", cap 140; no open statement). UNDP INT-006 and IFAD INT-021 could not be fetched this run. Gates SCH-021 + duplicate AUTO-9856C24B25F7D4B1, Eiffel SCH-020: Open / 6 Jan (merge still pending). UNFPA INT-020 closes today 23:59 New York time.
**Needs re-verification next run:** UNFPA INT-020 closed; Gates + Eiffel after 6 Jan; KTH after 15 Jan; Humboldt ICF; UNDP/IFAD; Stipendium Hungaricum doctoral deadline (the 1 Feb extension notice does not name levels).

**Nationality pages:** /vietnam/, /indonesia/, /philippines/ all 200, index,follow, with programme tables; no 5xx.

**Review queue:** 87 pending_review; 8 in the last 7 days (Study in Lithuania ×4 high, NASA ×1 high, Study in Latvia ×1 high, UCL ×1 high, UN Office of Legal Affairs ×1 medium).

**Outreach:** no replies or bounces since Sheffield (14 Dec). Backlink-targets sheet still not found in Drive. Suggested targets unchanged: Leeds, Manchester, LSE external-funding pages.
