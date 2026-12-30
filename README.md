# iParkar Learning — iparkar.com

Static website deployed with Cloudflare Workers Builds. Public pages contain their copy, navigation and metadata in HTML; JavaScript enhances only the free practice exam only.

## Pages and navigation

Home, Certification pathways, Certificate courses, Live Quiz, Resources, Practice exam, About us.

- `/` — overview
- `/certification-pathways/` — two decision cards (professional certification vs taught course) above the fold, with the detailed comparison table below
- `/certification-pathways/select/` — Safety, Industrial Hygiene, Environmental, Training and Project Management cards (3-column grid)
- `/certification-pathways/safety/` — ASP, CSP and CFPS summary cards, each opening a detailed requirements page
- `/certification-pathways/industrial-hygiene/` — CIH and BOHS ICertOH (International Certificate in Occupational Hygiene) cards; ICertOH opens `/certification-pathways/industrial-hygiene/certoh/` (checked 10 Nov 2026)
- `/certification-pathways/environmental/` — QEP and EPI requirements
- `/certification-pathways/training/` — CIT summary card (peach; the Training card on Select is peach too), opening `/certification-pathways/training/cit/` (BCSP Certified Instructional Trainer requirements, checked 20 Dec 2026) plus the fees table, exam domain weights and eligibility guide in `citGuide` (`build.mjs`)
- `/certification-pathways/project-management/` — PMP® summary card (marigold), opening `/certification-pathways/project-management/pmp/` (PMI Project Management Professional requirements, application, fees and prep, checked 22 Nov 2026 against pmi.org/certifications/project-management-pmp). The PMP entry in `certifications.items` uses `prepCta` to point its prep button at the PMP® Exam Prep Course instead of the free HSE sample; Route A on `/certification-pathways/` has a PMP row
- `/certificate-courses/` — NEBOSH, IOSH and BOHS course cards, under a "Where are you now?" strip whose three stages open the pages below; BOHS M200/M501–M507 list lives at `/certificate-courses/bohs/` (old Industrial Hygiene URL 301-redirects). That page also has exam formats, where to start, M-series versus Proficiency and OHTA notes (`bohsBody`, checked 20 Dec 2026)
- `/certificate-courses/level-3/` — NEBOSH IGC and IOSH Level 3 Certificate side by side (stage 1)
- `/certificate-courses/level-6/` — NEBOSH Level 6 OHS Diploma, IOSH Level 6 Diploma and NEBOSH International Diploma in Environmental Management (stage 2)
- `/certificate-courses/membership-pathways/` — CertIOSH, CMIOSH, CFIOSH (IOSH membership pages) and BOHS ICertOH: requirements, how to apply, fees and next step, with a route strip (stage 3; data in `memberships` in `build.mjs`, CertIOSH checked 20 Dec 2026, the others 14 Nov 2026). `certioshGuide` holds the CertIOSH routes, documents and the IOSH levels and fees table
- `/certificate-courses/iosh/` — IOSH Level 3 Certificate on the left, Level 6 Diploma on the right (order of `courses.items` in `site-config.js`)
- `/resources/` — Self Paced Study Courses card (ASP: 7 Days Free Trial → `app.iparkar.com/learn/asp-sps`, Buy · US$120 / 365 days → `app.iparkar.com/learn/asp-sps/buy`; CSP: same pricing, marked Coming soon), free **Systematic Approach to Training (SAT)** course card (→ `app.iparkar.com/free/sat`, sign-in required; "Create a free account" → `app.iparkar.com/signup?next=%2Ffree%2Fsat`), Reference books feature card, plus official BCSP, BGC and BOHS resource links
- `/resources/reference-books/` — most-used references for ASP, CSP, CIH, QEP and CFPS with publisher purchase links; the certification chips filter the list with CSS `:target`
- `/live-quiz/` — quiz information within the website shell and same-tab launch
- `/practice-exams/` — free sample and premium packages in one layout for every screen size (Option C, Nov 2026): certification tabs, the selected exam's block (tinted info card + coloured features panel, exam colours in `.pxc-exam--<slug>`), then three plan cards with rose bands (`--rose-tint`, `--rose`, `--berry`) and their own Buy links. On phones the plan cards swipe and a sticky buy bar follows the selected card. A plan may carry its own `durations` list in `site-config.js` (CIT: US$49 / 79 / 99, all available); its buttons open `app.iparkar.com/courses/<CODE>?plan=<days>`, and plans without one use the shared `practice.durations`
- `/practice-exams/#sample` — the free sample card with an exam picker (ASP, CSP, CIH, GES/EPI, QEP, CIT, PMP); every "Try free questions" link lands here and the card is scrolled into view. The picker follows the certification tab above until the visitor picks an exam, and `?exam=<CODE>` preselects one (the per-exam pages link this way). Each exam has **10 fixed questions** taken from its own LMS bank, in `free-sample/<CODE>.json` (blueprint-weighted, correct answers spread across A–D; PMP has 4 single answer, 2 multiple response, 1 each of drop-down, matching, hotspot and drag-and-drop). `build.mjs` turns them into `questions-free.js` (`window.FREE_SAMPLES`); only their order is shuffled per attempt. These questions are public, so keep premium content out of those files. PMP has no calculator. **Start free sample** opens `free-exam.js`: a full-screen workspace mirroring the app.iparkar.com practice exams — 15-minute countdown (`practice.freeMinutes`), question navigator with flags and filters, the TI-30XS MultiView calculator (engine ported from `iparkar-lms/src/lib/calculator/engine.ts`), Check answer with explanations, Previous · Cancel · Next / Submit, and a scored review at the end
- `/practice-exams/english-b2/` — five free B2 English practice tests (→ `app.iparkar.com/english`, sign-in required) and 20 single-skill modules (→ `app.iparkar.com/english/practice`). Data and copy are in `english` in `build.mjs`; Home and Resources link to it with `englishStrip`. The header photo is CC0 (Wikimedia Commons, via the PD12M collection) and lives in `assets/english/`. Our tests are independent of PSI: keep the note at the foot of the page. The official test facts were checked 24 Dec 2026 against skillsforenglish.com/test/selt/
- `/about/` — founder and learning approach

Legacy hash bookmarks continue to redirect to the corresponding static pages.

## Editing

Edit copy in `site-config.js`, page structure and curated BOHS/resources data in `build.mjs`, and styling in `styles.css`. Run `node build.mjs`, `node check.mjs` and `node --check app.js`; commit the generated HTML with the sources. No dependencies or Cloudflare build command are needed because generated files are tracked.

`wrangler.jsonc` declares static assets at the repository root, proper 404 responses and an empty previews block. `.assetsignore` excludes development files from public assets. Production uses `main`; review the `redesign/home-pathways-seo` preview before merging.

## Navigation and product pages (Nov 2026 redesign)

The header is generated from `nav` in `site-config.js` (one list for desktop and mobile) by `navHtml()` in `build.mjs`, and `nav.js` adds the behaviour. Only **Resources** and **Practice Exam** have menus: the label links to the overview page and a separate chevron button (`aria-expanded`) opens the menu. Escape closes it and returns focus to the button; at 1150px and below a Menu button opens the same list with expandable groups. The legal pages and `404.html` get the same header on every build.

New pages (existing URLs are unchanged, so no redirects were needed):

- `/resources/study-courses/` — ASP, CSP and PMP® study courses with trial and buy actions
- `/resources/study-courses/asp/`, `/csp/`, `/pmp/` — one page per course; PMP® Exam Prep Course (LMS `PMP-SPS`) buys at `app.iparkar.com/learn/pmp-sps/buy`
- `/resources/sat/` — free SAT course; `/resources/learning-resources/` — official BCSP, BGC and BOHS links (moved from `/resources/`)
- `/practice-exams/asp/`, `/csp/`, `/cih/`, `/ges-epi/`, `/qep/`, `/cit/`, `/pmp/` — one page per package. PMP went on sale 22 Nov 2026 at the ASP/CSP exam-tier prices (shared `practice.durations`; LMS course `PMP`, no calculator). A plan can still be listed without a purchase action with `comingSoon: true` in `site-config.js`

`/resources/` keeps the `#study-courses`, `#study-guides` and `#free-courses` anchors. `/practice-exams/` keeps `#pricing` and `#sample`; the certification tabs and each exam's "Full details" link reach all seven package pages.

PMP® course prices are in `COURSE_PRICES` in `regional-prices.js` and must equal `COURSE_PRICES` in `iparkar-lms/src/lib/payments/catalogue.ts` (Bahrain pays US$, as at checkout).

**Sign in / Dashboard:** `nav.js` calls `https://app.iparkar.com/api/session` with credentials. It answers `{ "signedIn": true|false }` only for the iparkar.com origins; the header then shows Dashboard or Sign in.

## Site-wide motion

`animations.js` is added by `build.mjs` to every generated page except Contact, and to the 404 page; Terms, Privacy and Refund policy have no motion. It needs no per-page setup:

- Page titles rise in word by word and highlights sweep in; breadcrumbs, leads and hero banners fade in on load; side panels (price box, pathway card, quiz stats) slide in.
- Below the title, each section appears once as it scrolls into view. Grids, step strips, lists and plan cards come in one item after another; table rows follow each other.
- Link cards lift and tilt slightly on hover, arrows slide, "Your next step" pills pulse once, live-quiz buttons get a pulsing dot, and the Live Quiz stats count up.
- Home page extras: 01–03 count up with drawn lines, the study-course pill shines and "35" counts up, Answer / Review / Try again cycles while visible.
- Blocks that hold fixed or sticky parts (plan buy bar, reference-book tabs, the free-exam workspace) are never moved; their children animate instead. The practice plan cards keep their own existing motion.
- Nothing runs with reduced motion turned on, and pages are fully visible without JavaScript. Once an item has arrived, its animation classes are removed so the site's own hover styles apply.

## Quiz behaviour and performance

The quiz is linked in the same tab from its page under Resources. An on-demand embedded player was tested and failed to load with the existing Cloudflare Access setup, so the broken player was removed. No quiz-service request is made until the visitor chooses to continue. Access policies, quiz infrastructure and authentication are unchanged. Keeping the full quiz in the site shell requires a compatible sign-in or hosting setup. ASP access also navigates in the same tab.

## Sources reviewed 28 October 2026

- BOHS qualifications, M200 and M501–M507: https://www.bohs.org/education/qualifications/
- BCSP exam blueprints/reference links: https://www.bcsp.org/associate-safety-professional-asp and https://www.bcsp.org/certified-safety-professional-csp
- BGC CIH library, including equation sheets: https://gobgc.org/applicants_CIH_library/
- BOHS technical guidance: https://www.bohs.org/information-guidance/technical-guidance/

Resource files remain with their publishers; links do not grant redistribution permission. Access conditions vary and some linked materials may require membership or payment. Course details retained from earlier site content keep their original review dates. Always confirm current awarding-body requirements.

## SEO follow-up

Twenty public pages have unique titles/descriptions, canonical URLs, structured data and sitemap entries. `robots.txt` references the sitemap and missing URLs use `404.html`. Check public production HTTP responses, canonical-host redirects, Search Console URL Inspection/Page Indexing, and Core Web Vitals after rollout. Search Console reports and field performance have not been verified. Indexing and rankings are not guaranteed.

Buttons and navigation follow the original flat-fill design system; the Liquid Glass experiment has been removed. Course colour bands use natural text height and CSS subgrid to align neighbouring headers without a fixed oversized band. NEBOSH and IOSH each have a provider selection card and dedicated course list. Environmental categories use Forest Green #2E6F40, with QEP in Forest and EPI in Moss Green #8A9A5B; these tokens extend the supplied palette using the owner’s Figma reference. Pills fit their labels. The IGC header includes SCQF Level 6 (comparable to RQF Level 3). Old quiz URLs redirect to /live-quiz/; old credential anchors route to the appropriate category.

A fresh unauthenticated request to https://quiz.iparkar.com/ was verified to return HTTP 302 to the existing Cloudflare Access login. An already authorised browser session may open the quiz directly. The website does not change Access policies, cookies, or session duration and does not force users to log out.

## Sign-in placement

The header shows a quiet Sign in link (Dashboard when signed in), see above. Returning students sign in from the "Already enrolled?" panel beside the practice exam heading, or from the "Student sign in" link in every page footer.

## Reference book sources reviewed 31 October 2026

BCSP ASP/CSP blueprint reference lists, BGC CIH Selected References (2025), the BGC QEP candidate handbook reading list, and the NFPA CFPS programme (Fire Protection Handbook, 21st edition). Purchase links go to the publisher (CRC Press, ASSP, NSC, AIHA, ACGIH, Wiley, Pearson, Elsevier, McGraw Hill, Waveland, NFPA).

## Self Paced Study Courses and study guides

The Resources "Self Paced Study Courses" card (anchor `#study-courses`; the old `#study-guides` anchor still lands on it), the ASP and CSP reference-books sections and the home banner point to the study courses on app.iparkar.com. Each course includes its exam study guide PDF: the LMS (repo `iparkar-lms`) serves the ASP guide only to learners with trial or paid access to ASP-SPS, and the CSP guide only with CSP-SPS (both open since 16 Nov 2026). PDFs stream from the private R2 bucket `iparkar-study-guides` (binding `STUDY_GUIDES`) and downloads are logged in `study_guide_downloads`. No PDF is hosted on this site. Course copy and prices live in `studyCourses` in `build.mjs`; both courses have `open:true`; the Buy button leads to the LMS Request for Access page until Paddle checkout is set up.

## Country-specific prices (branch `regional-pricing`, pending review)

`regional-prices.js` holds fixed prices per country (India, Kuwait, UAE, Saudi Arabia, Qatar, Bahrain, Oman, UK, euro area); every other country sees the US$ prices. `worker.js` answers `/api/geo` with the visitor's country from Cloudflare (`request.cf.country`); all other requests are static assets. The practice-exam cards and the Self Paced Study Course prices switch to the visitor's currency. Add `?country=IN` (any two-letter code) to a page URL to preview another country's prices. Keep the Paddle catalogue's per-country price overrides identical to this table.

## Dec 2026 refresh

- **One colour per credential.** `certColors` in `site-config.js` gives every certification and certificate course its own colour (ASP marigold, CSP sky, CIH coral, CFPS fire red, QEP forest, GES/EPI moss, CIT peach, PMP violet, ICertOH teal, BOHS modules slate, NEBOSH IGC pink, NEBOSH Diploma plum, NEBOSH Env Diploma olive, IOSH Level 3 cobalt, IOSH Level 6 indigo, CertIOSH orange, CMIOSH midnight, CFIOSH bronze). `build.mjs` writes the `.cert--<id>` classes between the `CERT-COLORS` markers at the end of `styles.css`; `certCls(id)` (build) and `cert(id)` (app.js) add them to card bands, study-course cards, study-guide and reference-book chips, practice tabs, the sample exam picker, practice heroes, pathway cards, certificate-course and membership heads, and the menu dots. Never reuse a colour for a new credential.
- **Header.** Pathways (certifications + certificate courses), Resources (study courses, free courses, books, learning resources, Live HSE Quiz) and Practice exams open panels with descriptions and colour dots; Home is the logo; Sign in plus a "Try free questions" button sit on the right. Each menu's footer link text is `allLabel` in `nav`.
- **Plan cards.** Exam Ready / Extended Prep / Full-Year Prep show a "Selected" tag, lift and outline when chosen, at every width, on `/practice-exams/` and each `/practice-exams/<code>/` page (click or arrow keys; radio semantics). The selected card's Buy button turns primary.
- **Resources.** SAT and Foundations of Occupational Hygiene sit together in one "Free courses" block (`#free-courses`, cards `#free-sat` and `#free-oh`). Net banking is no longer listed in the "Secure payment by Razorpay" line (the refund policy still lists refund times for it).
- **Fonts.** Inter and Source Serif 4 (400/600/700 + italic) load with a `<link>` in every page head (`FONT_LINK`), not `@import`; buttons and form controls use the design-system font.
