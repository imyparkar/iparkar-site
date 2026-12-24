/* =====================================================================
   iParkar Learning — SITE CONTENT
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit for day-to-day changes:
   text, links, certifications, prices and buttons all live here.
   Layout and styling live in styles.css; behaviour lives in app.js.

   Tips
   - Keep the quotes and commas exactly as they are around your text.
   - To add a list item, copy an existing line ("...",) and edit it.
   - To add a certification, copy a whole { id: ... } block in
     `certifications.items` and change its values.
   - Free practice questions live in questions-free.js.
   ===================================================================== */

window.SITE = {

  /* ---------- Brand & global ---------- */
  brand: {
    name: "iParkar",
    fullName: "iParkar Learning",
    wordmark: "Learning",                         // second word in the nav logo
    tagline: "HSE Training & Certification Prep", // shown in the browser tab title
    logo: "assets/iparkar-mark-primary.svg",
    contactEmail: "support@iparkar.com",          // <-- change to your real address
    linkedin: "https://www.linkedin.com/in/imran-parkar-181745160/",      // <-- your LinkedIn profile URL
  },

  /* Top-right button in the nav bar (the one blue button on the page). */
  navAction: { label: "Sign in", href: "https://app.iparkar.com/login" },

  /* ---------- Tabs (order = order on the page) ----------
     id must match a section below. Set show:false to hide a tab. */
  tabs: [
    { id: "home", label: "Home", show: true },
    { id: "certifications", label: "Certification pathways", show: true },
    { id: "courses",        label: "Certificate courses",    show: true },
    { id: "quiz", label: "Live Quiz", show: true },
    { id: "resources",      label: "Resources",              show: true },
    { id: "practice",       label: "Practice Exam",          show: true },
    { id: "about",          label: "About us",               show: true },
  ],

  /* ---------- Certification colours (Dec 2026) ----------
     ONE dedicated colour per certification and certificate course. build.mjs turns
     this list into the .cert--<id> classes in styles.css, and every card band, tab,
     chip, pill, menu dot and pathway diagram for that credential uses it. Pick a new
     colour for a new credential; never reuse one. `ink` is the text colour on it. */
  certColors: {
    asp:                  { label: "ASP",              hex: "#FFB110", ink: "#000000", name: "Marigold" },
    csp:                  { label: "CSP",              hex: "#62AEF0", ink: "#000000", name: "Sky" },
    cih:                  { label: "CIH",              hex: "#F64932", ink: "#000000", name: "Coral" },
    cfps:                 { label: "CFPS",             hex: "#A3161C", ink: "#FFFFFF", name: "Fire red" },
    qep:                  { label: "QEP",              hex: "#2E6F40", ink: "#FFFFFF", name: "Forest" },
    epi:                  { label: "GES/EPI",          hex: "#9CC54A", ink: "#000000", name: "Moss" },
    cit:                  { label: "CIT",              hex: "#F6D5B8", ink: "#000000", name: "Peach" },
    pmp:                  { label: "PMP",              hex: "#7C4DDB", ink: "#FFFFFF", name: "Violet" },
    certoh:               { label: "ICertOH",          hex: "#0B7A7A", ink: "#FFFFFF", name: "Teal" },
    bohs:                 { label: "BOHS modules",     hex: "#4E6E81", ink: "#FFFFFF", name: "Slate" },
    igc:                  { label: "NEBOSH IGC",       hex: "#E8559A", ink: "#000000", name: "Pink" },
    "nebosh-diploma":     { label: "NEBOSH Diploma",   hex: "#6A1B4D", ink: "#FFFFFF", name: "Plum" },
    "nebosh-env-diploma": { label: "NEBOSH Env Diploma", hex: "#5E7D1E", ink: "#FFFFFF", name: "Olive" },
    "iosh-certificate":   { label: "IOSH Level 3",     hex: "#2A55C9", ink: "#FFFFFF", name: "Cobalt" },
    "iosh-diploma":       { label: "IOSH Level 6",     hex: "#3B2A7A", ink: "#FFFFFF", name: "Indigo" },
    certiosh:             { label: "CertIOSH",         hex: "#FF7A2F", ink: "#000000", name: "Orange" },
    cmiosh:               { label: "CMIOSH",           hex: "#02093A", ink: "#FFFFFF", name: "Midnight" },
    cfiosh:               { label: "CFIOSH",           hex: "#8A6A2B", ink: "#FFFFFF", name: "Bronze" },
    english:              { label: "English B2",       hex: "#5CD6C0", ink: "#000000", name: "Aqua" },
  },

  /* ---------- Top navigation (desktop and mobile share this list) ----------
     Items with `menu` get a dropdown (desktop) or an expandable group (mobile);
     the label itself always opens the overview page. Only Resources and
     Practice Exam have menus. A menu entry with `children` is a group heading
     that also links to its own page. `status` shows a small label. */
  nav: [
    { id: "certifications", label: "Pathways", href: "/certification-pathways/", allLabel: "Compare all pathways", menu: [
      { id: "selection", label: "Professional certifications", href: "/certification-pathways/select/", desc: "BCSP, BGC, NFPA and PMI credentials", children: [
        { id: "safety",            label: "Safety · ASP, CSP, CFPS",       href: "/certification-pathways/safety/", dots: ["asp","csp","cfps"] },
        { id: "hygiene",           label: "Industrial hygiene · CIH, ICertOH", href: "/certification-pathways/industrial-hygiene/", dots: ["cih","certoh"] },
        { id: "environmental",     label: "Environmental · QEP, EPI",      href: "/certification-pathways/environmental/", dots: ["qep","epi"] },
        { id: "training",          label: "Training · CIT",                href: "/certification-pathways/training/", dots: ["cit"] },
        { id: "projectManagement", label: "Project management · PMP",      href: "/certification-pathways/project-management/", dots: ["pmp"] },
      ] },
      { id: "courses", label: "Certificate courses", href: "/certificate-courses/", desc: "NEBOSH, IOSH and BOHS qualifications", children: [
        { id: "level3",      label: "Level 3 certificates",  href: "/certificate-courses/level-3/", dots: ["igc","iosh-certificate"] },
        { id: "level6",      label: "Level 6 diplomas",      href: "/certificate-courses/level-6/", dots: ["nebosh-diploma","iosh-diploma","nebosh-env-diploma"] },
        { id: "memberships", label: "Membership pathways",   href: "/certificate-courses/membership-pathways/", dots: ["certiosh","cmiosh","cfiosh","certoh"] },
      ] },
    ] },
    { id: "resources",      label: "Resources",              href: "/resources/", allLabel: "All resources", menu: [
      { id: "studyCourses", label: "Self-paced Study Courses", href: "/resources/study-courses/", desc: "Paid courses with a free trial", children: [
        { id: "aspCourse", label: "ASP Course",      href: "/resources/study-courses/asp/", dots: ["asp"] },
        { id: "cspCourse", label: "CSP Course",      href: "/resources/study-courses/csp/", dots: ["csp"] },
        { id: "cihCourse", label: "CIH Course",      href: "/resources/study-courses/cih/", dots: ["cih"], status: "New" },
        { id: "pmpCourse", label: "PMP Prep Course", href: "/resources/study-courses/pmp/", dots: ["pmp"], status: "New" },
      ] },
      { id: "freeCourses", label: "Free courses", href: "/resources/#free-courses", desc: "Free with an iParkar account, with a certificate", children: [
        { id: "sat",      label: "Systematic Approach to Training", href: "/resources/sat/" },
        { id: "ohf",      label: "Foundations of Occupational Hygiene", href: "/resources/occupational-hygiene/", status: "New" },
      ] },
      { id: "books",    label: "Reference Books",    href: "/resources/reference-books/", desc: "What to read for each exam" },
      { id: "learning", label: "Learning Resources", href: "/resources/learning-resources/", desc: "Official BCSP, BGC and BOHS guidance" },
      { id: "quiz",     label: "Live HSE Quiz",      href: "/live-quiz/", desc: "Run a live quiz for your team" },
    ] },
    { id: "practice",       label: "Practice exams",         href: "/practice-exams/", allLabel: "Compare all practice exams", menu: [
      { id: "pxASP", label: "ASP",     href: "/practice-exams/asp/", dots: ["asp"], desc: "Associate Safety Professional" },
      { id: "pxCSP", label: "CSP",     href: "/practice-exams/csp/", dots: ["csp"], desc: "Certified Safety Professional" },
      { id: "pxCIH", label: "CIH",     href: "/practice-exams/cih/", dots: ["cih"], desc: "Certified Industrial Hygienist" },
      { id: "pxEPI", label: "GES/EPI", href: "/practice-exams/ges-epi/", dots: ["epi"], desc: "General Environmental Science" },
      { id: "pxQEP", label: "QEP",     href: "/practice-exams/qep/", dots: ["qep"], desc: "Qualified Environmental Professional" },
      { id: "pxCIT", label: "CIT",     href: "/practice-exams/cit/", dots: ["cit"], desc: "Certified Instructional Trainer" },
      { id: "pxPMP", label: "PMP",     href: "/practice-exams/pmp/", dots: ["pmp"], desc: "Project Management Professional", status: "New" },
      { id: "english", label: "English B2", href: "/practice-exams/english-b2/", dots: ["english"], desc: "Five free full-length tests", status: "Free" },
    ] },
    { id: "about",          label: "About us",               href: "/about/" },
  ],

  /* ---------- Tab 1: About us ---------- */
  about: {
    company: {
  "title": "About us",
  "lead": "Practical learning for safer work and professional growth.",
  "paragraphs": [
    "iParkar Learning is an independent learning platform for health, safety, environmental and occupational hygiene professionals. We help learners understand qualification pathways, strengthen their knowledge and prepare for professional examinations."
  ],
  "founder": {
    "eyebrow": "Meet our founder",
    "name": "Imran Parkar",
    "role": "Founder, iParkar Learning · HSE Manager",
    "photo": "/assets/founder/imran-parkar-circle",
    "photoAlt": "Portrait of Imran Parkar, founder of iParkar Learning",
    "credentials": ["CSP", "CIH", "CIT", "CFPS", "PMP", "CMIOSH"],
    "linkedin": "https://www.linkedin.com/in/imran-parkar-181745160/",
    "experienceHeading": "Professional background",
    "experience": [
      "Imran is an HSE professional with a Mechanical Engineering degree from the University of Mumbai and 16 years of experience in the oil and gas industry in Kuwait. His work covers:"
    ],
    "duties": [
      "Managing contract HSE compliance",
      "Overseeing controls for high-risk activities",
      "Leading site inspections and audits",
      "Managing incident investigations and emergency preparedness",
      "Monitoring and reporting HSE performance with continual improvement"
    ],
    "experienceAfter": [
      "He was also part of the item-writing team for the 2026 CIH examination."
    ],
    "storyHeading": "Why I started iParkar Learning",
    "story": [
      "Over the years, I have met many emerging safety professionals who wanted to earn a professional credential but had no clear picture of how to get there: which certification suited their career, what prerequisites they needed and where to apply. Too often, they ended up enrolling with a local training provider that recommended whichever course it happened to sell, rather than the one that fitted their goals.",
      "Preparing for certifications such as the ASP, CSP and CIH also demands an enormous amount of study and reading, and gathering the right information from many different references is a challenge in itself. Our self-paced study courses, aligned with BCSP’s exam blueprints, and our practice exam packages, which simulate the actual exam screen, are designed to ease that burden.",
      "I started iParkar Learning to address both problems. Our aim is to educate aspiring professionals with clear information on certification pathways, eligibility requirements and official awarding bodies, so they can make their own decision about the credential they actually want.",
      "I believe that when you do the research yourself, rather than relying on someone else’s advice, you are more empowered. You know the correct way to apply, study and earn your credential, and you spend less money getting there."
    ],
    "signoff": "Imran Parkar, Founder"
  },
  "sections": [
    {
      "heading": "Our purpose",
      "paragraphs": [
        "We aim to make professional learning clearer and more practical. Whether you are starting an HSE career or working towards your next credential, our focus is to help you understand what to learn and how to apply it."
      ]
    },
    {
      "heading": "What we offer",
      "paragraphs": [
        "Our website brings together certification requirements, certificate and diploma course information, practice questions, live quizzes and links to official learning resources. We organise these materials so you can explore your options and plan your next step."
      ]
    },
    {
      "heading": "Our approach",
      "paragraphs": [
        "We value clear explanations, realistic practice and transparent guidance. Our learning materials support understanding rather than memorisation, and our qualification guides link to awarding bodies so you can verify current requirements.",
        "iParkar Learning provides independent guidance and study support. Qualifications and professional certifications are awarded by their respective bodies; completing practice activities does not guarantee eligibility or an examination pass."
      ]
    }
  ]
},
    // Hero line. The word in `highlight` gets the marigold pill.
    heroBefore: "Learn safety.",
    highlight: "Pass",
    heroAfter: "with confidence.",
    lead: "Practical HSE training, quizzes and exam practice from a working HSE professional in the oil and gas sector.",
    heroButtons: [
      { label: "Try 10 free questions", href: "#practice", style: "ghost" },
      { label: "See certification pathways", href: "#certifications", style: "text" },
    ],

    name: "Imran Parkar",
    role: "Founder · HSE Professional",

    sectionTitle: "About us",
    paragraphs: [
      "iParkar Learning helps emerging HSE professionals and certification candidates build real competence and pass their exams with confidence.",
      "Health and safety is learned best through clear explanations, realistic practice and guidance from people who have done the work. Our training materials, quizzes and practice exams are designed around that idea: practical, exam-relevant and grounded in field experience rather than theory alone.",
    ],
    // Extra blocks under the intro. Each needs a heading plus paragraphs and/or a list.
    sections: [
      {
        heading: "Our founder",
        paragraphs: [
          "iParkar Learning was founded by Imran Parkar, an HSE professional with 16 years of experience in the oil and gas industry in Kuwait. He currently leads HSE for NBTC on Kuwait Oil Company’s gas facilities maintenance and operations contract, covering North Kuwait, West Kuwait and CNT Subiya. His work spans HSE compliance, Permit to Work, fleet safety and heat stress management.",
          "Imran holds the CSP, CIH, CIT, CFPS and PMP credentials and is a Chartered Member of IOSH. Having prepared for these demanding exams himself, he understands what candidates need: focused content, realistic questions and a clear path forward.",
        ],
      },
    ],
    closing: "Whether you’re entering the HSE field or preparing for your next credential, we’re here to help you take the next step.",

    credentials: ["CSP", "CIH", "CIT", "CFPS", "PMP", "CMIOSH"],

    // Feature cards under the bio: what iParkar Learning offers.
    // color: marigold | coral | sky | dark | white. `href` makes the whole card a link.
    highlights: [
      { title: "Certification pathways", body: "ASP, CSP, CIH, CFPS, QEP, EPI and CIT: what each asks of you, how to apply and how to prepare.", color: "marigold", href: "#certifications", linkLabel: "Explore pathways" },
      { title: "Certificate courses",    body: "IOSH and NEBOSH qualifications explained: what they involve and where they lead.", color: "sky", href: "#courses", linkLabel: "View courses" },
      { title: "Practice exams & live quizzes", body: "Start with 10 free questions, then take timed, blueprint-weighted mock exams or join a live quiz.", color: "dark", href: "#practice", linkLabel: "Start practising" },
    ],
  },

  /* ---------- Tab 2: Certification pathways ----------
     Each certification has three sections. Every list item is plain text;
     `links` become buttons. Content summarised from the official pages on
     the date in `lastChecked` — always confirm on the official site. */
  certifications: {
    title: "Certification pathways",
    lead: "What each credential asks of you, how to apply, and how to prepare.",
    disclaimer: "iParkar Learning is independent and is not affiliated with, endorsed by or sponsored by BCSP, BGC, BOHS, NFPA or PMI. ASP®, CSP®, CIT®, CIH®, QEP, CFPS®, PMP®, CAPM® and related marks belong to their owners. Requirements and fees change — always confirm on the official site before you apply.",
    items: [
      {
        id: "asp",
        short: "ASP",
        name: "Associate Safety Professional®",
        body: "BCSP",
        officialUrl: "https://www.bcsp.org/associate-safety-professional-asp",
        lastChecked: "24 Oct 2026",
        summary: "The foundation BCSP credential for safety practitioners — and a qualifying credential on the road to the CSP.",
        requirements: [
          "At least a bachelor’s degree in any field, or an associate degree in safety, health or environment (with at least four SH&E courses — 12 semester / 18 quarter hours — in ASP blueprint domains).",
          "One year of safety, health and environment experience, at least half of it preventive, professional-level work with breadth and depth of safety duties.",
          "Pass the ASP examination.",
          "Keep the credential active: annual renewal fee plus recertification points every five years.",
          "Degrees from outside the United States are evaluated for U.S. equivalency during the application.",
          "You must disclose any criminal convictions or actions against a professional licence or credential.",
        ],
        application: [
          "Create an account in BCSP’s “My Profile” portal and start a new application from the Applications menu.",
          "Submit the application and pay the application fee; BCSP then reviews your eligibility.",
          "Once approved, you have one year to take and pass the exam.",
          "Buy the exam (US$350 for a single attempt at the time of checking — see BCSP’s Credentials At-A-Glance for current fees), either bundled with the application or afterwards.",
          "Schedule through the single sign-on link to Pearson VUE and sit the computer-based exam at a test centre. Results are available as soon as you submit.",
          "If you need a retake, the next attempt must be at least six weeks after the last one.",
        ],
        prep: [
          "Download the ASP exam blueprint and build your study plan around its domain weightings.",
          "Work through the ASP reference list — focus on calculations, toxicology, ergonomics and management systems.",
          "Practise timed, mixed-topic questions until you consistently score well above your target.",
          "Use the free 10-question sample here, then the full premium bank for timed mock exams.",
        ],
        links: [
          { label: "ASP blueprint (PDF)",  href: "https://www.bcsp.org/hubfs/Website/Blueprints-References/ASP-Blueprint.pdf" },
          { label: "ASP references (PDF)", href: "https://www.bcsp.org/hubfs/Website/Blueprints-References/ASP-References.pdf" },
          { label: "Fees: At-A-Glance (PDF)", href: "https://www.bcsp.org/hubfs/Website/Downloads-PDFs-and-PPTs/BCSP-At-A-Glance.pdf" },
          { label: "Official ASP page", href: "https://www.bcsp.org/associate-safety-professional-asp" },
        ],
      },
      {
        id: "csp",
        short: "CSP",
        name: "Certified Safety Professional®",
        body: "BCSP",
        officialUrl: "https://www.bcsp.org/certified-safety-professional-csp",
        lastChecked: "24 Oct 2026",
        summary: "BCSP’s flagship credential for safety leaders who run safety management systems and shape culture.",
        requirements: [
          "At least a bachelor’s degree.",
          "Four years of safety, health and environment experience, at least half of it preventive, professional-level work with breadth and depth of safety duties.",
          "A BCSP qualified credential — for example ASP, GSP, TSP, CIH, CMIOSH/CFIOSH, CRSP, NEBOSH National or International Diploma, or an AICTE-recognised Diploma/Certificate in Industrial Safety (India). See BCSP’s page for the full list.",
          "Pass the CSP examination.",
          "Keep the credential active: annual renewal fee plus recertification points every five years.",
          "Degrees from outside the United States are evaluated for U.S. equivalency; all education requirements must be met.",
        ],
        application: [
          "Log in to BCSP’s “My Profile” portal and start a CSP application from the Applications menu.",
          "Upload evidence of your degree, experience and qualified credential, then pay the application fee.",
          "Once approved, you have one year to take and pass the exam.",
          "Buy the exam (US$350 for a single attempt at the time of checking — confirm current fees on BCSP’s At-A-Glance).",
          "Schedule with Pearson VUE through single sign-on and sit the computer-based exam; results are immediate.",
          "Retakes must be at least six weeks after your previous attempt.",
        ],
        prep: [
          "Map your study plan to the CSP blueprint domains and their weightings.",
          "Expect scenario-based questions on safety management systems, risk assessment and leadership — not just recall.",
          "Refresh the maths: rates, statistics, ventilation, noise and engineering economics.",
          "Finish with full-length timed mocks to build exam stamina.",
        ],
        links: [
          { label: "CSP blueprint (PDF)",  href: "https://www.bcsp.org/hubfs/Website/Blueprints-References/CSP-Blueprint.pdf" },
          { label: "CSP references (PDF)", href: "https://www.bcsp.org/hubfs/Website/Blueprints-References/CSP-References.pdf" },
          { label: "Fees: At-A-Glance (PDF)", href: "https://www.bcsp.org/hubfs/Website/Downloads-PDFs-and-PPTs/BCSP-At-A-Glance.pdf" },
          { label: "Official CSP page", href: "https://www.bcsp.org/certified-safety-professional-csp" },
        ],
      },
      {
        id: "cfps",
        short: "CFPS",
        name: "Certified Fire Protection Specialist®",
        body: "NFPA",
        officialUrl: "https://www.nfpa.org/en/for-professionals/certification/cfps",
        lastChecked: "24 Oct 2026",
        summary: "NFPA’s credential for professionals who reduce fire loss through applied fire protection knowledge.",
        requirements: [
          "Eligibility combines education and fire-protection work experience. The exact routes are set out in NFPA’s CFPS Candidate Handbook — read it before you apply.",
        ],
        application: [
          "The application steps, fees and exam rules are set out in the CFPS Candidate Handbook.",
          "Applications are made online through NFPA’s certification portal.",
        ],
        prep: [
          "Follow NFPA’s official CFPS learning path.",
          "The exam is built on the NFPA Fire Protection Handbook — know its structure well.",
          "Practise mixed questions across fire science, detection, suppression and life safety.",
        ],
        links: [
          // Paste the direct PDF link to the current handbook here when you have it:
          { label: "CFPS Candidate Handbook", href: "https://www.nfpa.org/en/for-professionals/certification/cfps" },
          { label: "NFPA learning path", href: "https://www.nfpa.org/en/for-professionals/certification/cfps#learning-path" },
        ],
      },
      {
        id: "cih",
        short: "CIH",
        name: "Certified Industrial Hygienist®",
        body: "BGC (Board for Global EHS Credentialing)",
        officialUrl: "https://gobgc.org/cih/",
        prepCta: { label: "View the CIH study course", href: "/resources/study-courses/cih/" },
        lastChecked: "24 Oct 2026",
        summary: "The leading credential for industrial hygiene and occupational and environmental health and safety (OEHS) professionals who anticipate, recognise, evaluate and control workplace health hazards.",
        requirements: [
          "A bachelor’s or higher degree from an accredited institution, including 60 semester hours in science, maths, engineering or science-based technology — at least 15 of them at junior, senior or graduate level.",
          "Industrial hygiene coursework: 180 academic hours or 240 continuing-education contact hours, at least half covering IH/OEHS fundamentals, toxicology, measurements and controls.",
          "At least two contact hours of ethics coursework.",
          "Four years (48 months) of professional-level industrial hygiene experience, and active practice at the time you apply. An ABET-accredited IH degree can reduce this by up to one year.",
          "Agree to the BGC Code of Ethics and Ethics Case Procedures.",
          "Keep the credential active with an annual maintenance fee and BGC’s certification maintenance (recertification) process.",
        ],
        application: [
          "Read the CIH Candidate Handbook in full before you start.",
          "Create an account in the BGC Portal and submit your application: transcripts (unofficial copies are accepted at first), coursework, and a description of your IH experience.",
          "Degrees from outside the U.S. or Canada need a credential evaluation.",
          "Pay the application fee (US$160 at the time of checking).",
          "Once approved, pay the exam fee (US$370 at the time of checking) and schedule at a Pearson VUE test centre.",
          "Exams run in two windows a year — spring (April–May, apply by 1 February) and fall (October–November, apply by 1 August). Approval stays active for four windows (two years).",
          "The exam has 180 multiple-choice questions (150 scored) in two 2.5-hour sections, with an on-screen calculator.",
        ],
        prep: [
          "Study across all the tested areas: air sampling and instrumentation, toxicology, ventilation and engineering controls, noise, radiation, thermal stress, ergonomics, biohazards, biostatistics and epidemiology, and IH program management.",
          "Drill the calculations — ventilation, sampling volumes, noise, radiation and exposure averaging — until they’re fast and reliable.",
          "Practise with the on-screen calculator only; personal calculators aren’t allowed.",
          "Book your exam window early and plan around the 1 February / 1 August deadlines.",
        ],
        links: [
          { label: "CIH Candidate Handbook", href: "https://gobgc.org/updated-applicant-cih-handbook/" },
          { label: "Official CIH page", href: "https://gobgc.org/cih/" },
        ],
      },
      {
        id: "qep",
        short: "QEP",
        name: "Qualified Environmental Professional",
        body: "BGC (Board for Global EHS Credentialing)",
        officialUrl: "https://gobgc.org/qep/",
        lastChecked: "24 Oct 2026",
        summary: "An international, multi-media, multidisciplinary credential for environmental professionals. The exams contain no country-specific regulations.",
        requirements: [
          "Route 1: a bachelor’s degree in environmental, physical, earth or natural sciences, engineering or mathematics, plus at least five years of professional environmental experience. An EHAC-accredited environmental master’s counts for one year of experience.",
          "Or a bachelor’s degree in any discipline plus at least eight years of professional environmental experience.",
          "Route 2 (under five years’ experience): earn the EPI designation first, then complete the QEP once you have five years of experience.",
          "Three professional references from environmental professionals (supervisors, co-workers, clients).",
          "Agree to the BGC Code of Ethics and Ethics Case Procedures.",
        ],
        application: [
          "Submit the QEP application form (there is a separate form if you already hold the CIH).",
          "Arrange for at least three environmental professionals to complete the Professional Reference Questionnaire — it’s your job to make sure all three arrive.",
          "Pass the General Environmental Science (GES) exam and the QEP exam. EPI holders don’t retake the GES.",
          "Pay fees by the due date — see the QEP Candidate Handbook for current amounts and exam details.",
        ],
        prep: [
          "Download the 2024 GES and QEP exam blueprints from the official page and map your study plan to them.",
          "Expect broad, multi-media coverage — air, water, waste, remediation, environmental management systems — rather than local law.",
          "If you hold the CIH, check the CIH-holder route in the handbook.",
        ],
        links: [
          { label: "QEP Candidate Handbook", href: "https://gobgc.org/updated-qep-handbook/" },
          { label: "Official QEP page", href: "https://gobgc.org/qep/" },
        ],
      },
      {
        id: "epi",
        short: "EPI",
        name: "Environmental Professional In-training",
        body: "BGC (Board for Global EHS Credentialing)",
        officialUrl: "https://gobgc.org/qep/",
        lastChecked: "24 Oct 2026",
        note: "EPI is an interim designation, not a credential. It is a stepping stone for students and early-career professionals working towards the QEP.",
        summary: "An in-training designation for final-year students and early-career environmental professionals, valid for up to seven years on the way to the QEP.",
        requirements: [
          "Be in the final (senior) year of a bachelor’s programme in environmental, physical, earth or natural sciences, engineering or mathematics — or an early-career professional who already holds such a degree.",
          "At least three references who know your academic work, such as professors or course instructors.",
          "Pass the General Environmental Science (GES) exam.",
        ],
        application: [
          "Confirm you meet the education requirement.",
          "Submit the EPI application form.",
          "Have at least three referees complete the Professional Reference Questionnaire.",
          "Pass the GES exam — passing awards the EPI designation.",
          "Within seven years, gain five years of professional environmental experience and pass the QEP exam to become a QEP (no GES retake needed).",
        ],
        prep: [
          "Use the GES exam blueprint on the official QEP page as your syllabus.",
          "Revise core environmental science from your degree — chemistry, biology, earth science and basic engineering maths.",
        ],
        links: [
          { label: "EPI Candidate Handbook", href: "https://gobgc.org/updated-practitioners-epi-handbook/" },
          { label: "Official QEP / EPI page", href: "https://gobgc.org/qep/" },
        ],
      },
      {
        id: "cit",
        short: "CIT",
        name: "Certified Instructional Trainer®",
        body: "BCSP",
        officialUrl: "https://www.bcsp.org/certified-instructional-trainer-cit",
        lastChecked: "20 Dec 2026",
        summary: "BCSP’s credential for safety trainers and others who design, develop and deliver safety, health and environmental training.",
        note: "You don’t need to be a full-time trainer: CIT holders include managers, directors, technicians and supervisors whose duties include training.",
        requirements: [
          "No minimum education requirement is listed.",
          "At least 135 hours of teaching, training or training development in any safety, health and environmental (SH&E) specialty.",
          "Pass the CIT examination.",
          "Keep the credential active: US$150 annual renewal fee plus 20 recertification points every five years.",
          "You must disclose any criminal convictions, and any professional licence or credential that was suspended, revoked or placed on probation.",
        ],
        application: [
          "Create an account in BCSP’s “My Profile” portal and start a new application from the Applications menu.",
          "Submit the application and pay the US$140 application fee; BCSP reviews it once both are complete.",
          "Once approved, you have one year to take and pass the exam.",
          "Buy the exam (US$300 for a single attempt), either together with the application or after approval. All fees are listed below.",
          "Schedule with Pearson VUE and sit the computer-based exam at a test centre. Official results are available as soon as you submit.",
          "If you need a retake, the next attempt must be at least six weeks after the last one.",
        ],
        prep: [
          "Download the CIT exam blueprint and plan your study around its seven domains, from communication and facilitation to course evaluation.",
          "Work through the CIT reference list — training design, adult motivation and instructional systems design.",
          "Practise scenario questions on needs assessment, design, delivery, trainee assessment and evaluation decisions.",
          "Use the premium CIT bank for timed, blueprint-weighted mock exams and domain practice.",
        ],
        links: [
          { label: "CIT blueprint (PDF)",  href: "https://www.bcsp.org/hubfs/Website/Blueprints-References/CIT-Blueprint.pdf" },
          { label: "CIT references (PDF)", href: "https://www.bcsp.org/hubfs/Website/Blueprints-References/CIT-References.pdf" },
          { label: "Fees: At-A-Glance (PDF)", href: "https://www.bcsp.org/hubfs/Website/Downloads-PDFs-and-PPTs/BCSP-At-A-Glance.pdf" },
          { label: "Official CIT page", href: "https://www.bcsp.org/certified-instructional-trainer-cit" },
        ],
      },
      {
        id: "pmp",
        short: "PMP",
        name: "Project Management Professional®",
        body: "PMI",
        officialUrl: "https://www.pmi.org/certifications/project-management-pmp",
        lastChecked: "22 Nov 2026",
        summary: "PMI’s globally recognised credential for professionals who lead and direct projects, using predictive, agile and hybrid approaches.",
        note: "PMP is not limited to one industry: HSE, engineering, construction and oil and gas professionals who lead projects can qualify. If you don’t yet meet the experience requirement, PMI points you to the CAPM® certification instead.",
        prepCta: { label: "View the PMP® Exam Prep Course", href: "/resources/study-courses/pmp/" },
        requirements: [
          "Four-year degree: 36 months of experience leading projects within the past eight years, plus 35 hours of project management education/training or an active CAPM® certification.",
          "High school diploma or associate degree: 60 months of experience leading projects within the past eight years, plus 35 hours of project management education/training or an active CAPM® certification.",
          "Pass the 180-question PMP examination, covering three domains: People, Process (predictive, agile and hybrid approaches) and Business Environment.",
          "Keep the credential active: earn 60 professional development units (PDUs) in each three-year certification cycle and renew with PMI.",
        ],
        application: [
          "Confirm you meet one of the eligibility sets, using the PMP Certification Handbook for the detailed rules and timeline.",
          "Create a PMI.org account and submit the online application, listing each project you led and your 35 hours of training.",
          "If your application is approved, pay the exam fee: US$405 for PMI members or US$555 for non-members at the time of checking. Bundling PMI membership can reduce the fee.",
          "Schedule and take the exam through myPMI.",
          "If you don’t pass, you may attempt the exam up to three times within your one-year eligibility period.",
        ],
        prep: [
          "Download the PMP Exam Content Outline from PMI and plan your study around the People, Process and Business Environment domains.",
          "Complete your 35 contact hours — the iParkar PMP® Exam Prep Course is a 35-hour self-paced online course with a completion certificate.",
          "Practise situational questions that ask what a project manager should do first, across predictive, agile and hybrid projects.",
          "Use the iParkar PMP® practice exam package for timed, full-length mock exams written to the July 2026 Examination Content Outline.",
        ],
        links: [
          { label: "Official PMP page", href: "https://www.pmi.org/certifications/project-management-pmp" },
        ],
      },
    ],
  },

  /* ---------- Tab: Certificate courses ----------
     Taught qualifications you study with an approved provider.
     Copy a { id: ... } block to add another course. */
  courses: {
    title: "Certificate courses",
    lead: "IOSH and NEBOSH qualifications for safety and environmental practice.",
    note: "Enrol through an approved IOSH study centre or a NEBOSH accredited Learning Partner. iParkar provides independent guidance and practice materials.",
    disclaimer: "iParkar Learning is independent and is not affiliated with IOSH, NEBOSH or BOHS. Course details summarised from the official pages on the date shown — always confirm with the awarding body or your Learning Partner.",
    items: [
      {
        id: "iosh-certificate",
        provider: "IOSH",
        name: "IOSH Level 3 Certificate",
        level: "Level 3",
        color: "sky",
        officialUrl: "https://iosh.com/qualifications-and-courses/qualifications/iosh-certificate",
        lastChecked: "24 Oct 2026",
        summary: "For new and aspiring OSH professionals, and supervisors and managers with safety responsibilities.",
        facts: [
          { label: "Entry", value: "No formal entry requirements stated." },
          { label: "Units", value: "1. OSH principles and management systems · 2. Risk management · 3. Incident management · 4. Improving OSH performance and culture." },
          { label: "Assessment", value: "An 80-question multiple-choice exam (2 hours, 70% pass mark) and a scenario-based assessment (2 hours, 50% pass mark) covering an inspection, a risk assessment, an incident investigation and a toolbox talk. Both online with remote invigilation." },
          { label: "Leads to", value: "Technical membership of IOSH (TechIOSH), and a strong base for the IOSH Diploma." },
        ],
      },
      {
        id: "iosh-diploma",
        provider: "IOSH",
        name: "IOSH Level 6 Diploma",
        level: "Level 6 · degree level",
        color: "dark",
        officialUrl: "https://iosh.com/qualifications-and-courses/qualifications/iosh-diploma",
        lastChecked: "24 Oct 2026",
        summary: "A business-focused qualification for OSH professionals who lead and manage safety at senior level.",
        facts: [
          { label: "Entry", value: "No mandatory entry requirements. IOSH strongly recommends the IOSH Level 3 Certificate (or equivalent) and/or relevant experience. English at IELTS 7.0 or equivalent where English isn’t widely spoken. You must join IOSH as a member before starting." },
          { label: "Units", value: "1. Advanced OSH management principles · 2. OSH integration within an organisation · 3. Leading and influencing in OSH." },
          { label: "Assessment", value: "No written exams. One workplace-based assignment per unit — a management-system self-critique, a strategic proposal with presentation and assessor questioning, and a reflective statement." },
          { label: "Duration", value: "Typically 18–24 months." },
          { label: "Leads to", value: "Certified membership (CertIOSH) — one step from Chartered membership (CMIOSH)." },
        ],
      },
      {
        id: "nebosh-diploma",
        provider: "NEBOSH",
        name: "NEBOSH Level 6 International Diploma for Occupational Health and Safety Management Professionals",
        level: "RQF Level 6 · 42 credits",
        color: "dark",
        officialUrl: "https://www.nebosh.org.uk/qualifications/international-diploma-for-health-and-safety-management-professionals/",
        lastChecked: "24 Oct 2026",
        summary: "For health and safety professionals, and those aiming to become one, who need in-depth knowledge.",
        facts: [
          { label: "Entry", value: "None mandatory. The NEBOSH General Certificate is strongly recommended, and IELTS 7.0+ is recommended." },
          { label: "Units", value: "DI1 Workplace health and safety principles (assignment, about 4 weeks) · DI2 Controlling workplace health issues (case study, about 2 weeks) · DI3 Controlling workplace safety issues (case study, about 2 weeks). Each is followed by a closing interview." },
          { label: "Study time", value: "Minimum 185 taught hours, about 144 self-study hours and 80 assessment hours. Five years to complete all units." },
          { label: "Leads to", value: "Meets the academic requirements for IOSH membership at the appropriate grade, and is a BCSP-recognised qualified credential towards the CSP." },
        ],
      },
      {
        id: "nebosh-env-diploma",
        provider: "NEBOSH",
        name: "NEBOSH International Diploma in Environmental Management",
        level: "SCQF Level 10 · comparable to RQF Level 6",
        color: "moss",
        officialUrl: "https://www.nebosh.org.uk/qualifications/international-diploma-in-environmental-management/",
        lastChecked: "24 Oct 2026",
        summary: "For aspiring environmental managers and safety practitioners who also manage environmental responsibilities.",
        facts: [
          { label: "Entry", value: "No formal requirements. The NEBOSH Certificate in Environmental Management (or equivalent) is highly recommended, and IELTS 7.0+ is recommended." },
          { label: "Units", value: "ED1 Controlling environmental aspects (3-hour written exam, 5 of 8 questions) · IDEM2 Environmental regulation (about 8,000-word assignment)." },
          { label: "Study time", value: "Minimum 119 taught hours and about 112 hours of private study. Complete both units within five years." },
          { label: "Leads to", value: "Specialist membership of IIRSM (SIIRSM) and the letters IEnvDipNEBOSH. Some UK universities accept it for MSc entry." },
        ],
      },
    ],
  },

  /* ---------- Tab 3: Live quiz ----------
     embed:true shows the quiz inside the page. Note: quiz.iparkar.com is
     currently behind Cloudflare Access (login wall), so public visitors
     can't open it until that policy is removed or set to "Bypass". */
  quiz: {
    title: "Live Quiz",
    lead: "Choose our HSE question bank or create a live quiz with your own questions.",
    url: "https://quiz.iparkar.com/",
    embed: false,
    buttonLabel: "Open the live quiz",
    howItWorks: [
      { title: "Join",   body: "Open the quiz on your phone or laptop when a session starts." },
      { title: "Answer", body: "Questions appear one at a time — answer before the timer runs out." },
      { title: "Learn",  body: "See the correct answer and a short explanation after each question." },
    ],
    topics: ["Permit to Work", "Heat stress", "Fleet safety", "Hazard identification", "Fire protection", "Confined spaces"],
  },

    /* ---------- Tab 4: Practice exam ----------
     The premium exams run in the iParkar LMS at app.iparkar.com
     (sign-in, timed blueprint-weighted exams, calculator, analytics).
     Each premium button opens that course in the LMS; the LMS shows the
     checkout or the exams depending on the student's access. */
  practice: {
    title: "Your exam. Your timeline.",
    lead: "Choose your certification and the study time that fits. One-time payment. No automatic renewal.",
    freeCount: 10,
    freeMinutes: 15,
    appUrl: "https://app.iparkar.com",
    member: { text: "Already enrolled?", label: "Sign in to your dashboard", href: "https://app.iparkar.com/login" },
    durations: [
      { name: "Exam Ready", days: 90, price: 99, description: "For a focused preparation window.", badge: "Focused prep", available: true },
      { name: "Extended Prep", days: 180, price: 149, description: "More time to balance work and study.", badge: "Recommended", available: true },
      { name: "Full-Year Prep", days: 365, price: 199, description: "Prepare at your own pace for a full year.", badge: "Best value", available: true },
    ],
    plans: [
      {
        name: "Free sample",
        price: "Free",
        period: "",
        status: "Open now",
        features: ["10 fixed questions from your chosen exam’s bank, in a new order each attempt", "Answer explanations", "No account needed"],
        button: { label: "Start free sample", action: "start-free" },
        color: "white",
      },
      {
        name: "ASP premium",
        code: "ASP",
        tagline: "9 blueprint domains",
        examName: "Associate Safety Professional",
        price: "US$99",
        period: "90 days",
        status: "Available",
        features: [
          "Full ASP bank, weighted to the 9 blueprint domains",
          "100-question / 150-minute mock exams",
          "20-question domain exams (30 minutes)",
          "On-screen scientific calculator, flagging and review",
          "Score history and domain-by-domain analytics",
        ],
        button: { label: "Buy ASP access", href: "https://app.iparkar.com/courses/ASP", sameTab: true },
        color: "marigold",
      },
      {
        name: "CSP premium",
        code: "CSP",
        tagline: "Scenario questions",
        examName: "Certified Safety Professional",
        price: "US$99",
        period: "90 days",
        status: "Available",
        features: [
          "Full CSP bank, weighted to the CSP blueprint domains",
          "Scenario-led questions on management systems, risk and leadership",
          "100-question / 150-minute mock exams",
          "On-screen scientific calculator, flagging and review",
          "Score history and domain-by-domain analytics",
        ],
        button: { label: "Buy CSP access", href: "https://app.iparkar.com/courses/CSP", sameTab: true },
        color: "sky",
      },
      {
        name: "CIH premium",
        code: "CIH",
        tagline: "1,000 questions",
        examName: "Certified Industrial Hygienist",
        price: "US$99",
        period: "90 days",
        status: "Available",
        features: [
          "1,000-question CIH bank, weighted 50 / 35 / 15 across the three domains",
          "Task-level analytics across all nine blueprint tasks",
          "Calculation practice with worked solutions and stated units",
          "On-screen scientific calculator, flagging and review",
          "Timed mock exams plus topic-by-topic practice",
        ],
        button: { label: "Buy CIH access", href: "https://app.iparkar.com/courses/CIH" },
        color: "coral",
      },
      {
        name: "GES/EPI premium",
        code: "GES/EPI",
        tagline: "800 questions",
        examName: "General Environmental Science / EPI",
        price: "US$99",
        period: "90 days",
        status: "Available",
        features: [
          "800-question GES/EPI bank, 50 questions in each of the 16 blueprint topics",
          "100-question / 150-minute mock exams weighted to the GES/EPI blueprint",
          "20-question topic exams (30 minutes)",
          "On-screen TI-30XS calculator, flagging and review",
          "Worked solutions for calculations, plus topic-by-topic analytics",
        ],
        button: { label: "Buy GES/EPI access", href: "https://app.iparkar.com/courses/EPI", sameTab: true },
        color: "moss",
      },
      {
        name: "QEP premium",
        code: "QEP",
        tagline: "800 questions",
        examName: "Qualified Environmental Professional",
        price: "US$99",
        period: "90 days",
        status: "Available",
        features: [
          "800-question QEP bank, 50 questions in each of the 16 blueprint topics",
          "100-question / 150-minute mock exams weighted to the QEP blueprint",
          "20-question topic exams (30 minutes)",
          "On-screen TI-30XS calculator, flagging and review",
          "Scenario-led questions on oversight, compliance and remedy selection",
        ],
        button: { label: "Buy QEP access", href: "https://app.iparkar.com/courses/QEP", sameTab: true },
        color: "forest",
      },
      {
        name: "CIT premium",
        code: "CIT",
        tagline: "1,000 questions",
        examName: "Certified Instructional Trainer",
        price: "US$49",
        period: "90 days",
        status: "Available",
        // CIT has its own price list; every period opens the course in the LMS with ?plan=<days>.
        durations: [
          { name: "Exam Ready", days: 90, price: 49, description: "For a focused preparation window.", badge: "Focused prep", available: true },
          { name: "Extended Prep", days: 180, price: 79, description: "More time to balance work and study.", badge: "Recommended", available: true },
          { name: "Full-Year Prep", days: 365, price: 99, description: "Prepare at your own pace for a full year.", badge: "Best value", available: true },
        ],
        features: [
          "1,000-question CIT bank, weighted to the seven CIT2 blueprint domains",
          "Every question mapped to one of the 74 blueprint knowledge and skill statements",
          "100-question / 150-minute mock exams and 20-question domain exams",
          "Explanations for the correct answer and for each incorrect option, with references",
          "Score history with domain- and statement-level analytics",
        ],
        button: { label: "Buy CIT access", href: "https://app.iparkar.com/courses/CIT", sameTab: true },
        color: "dark",
      },
      {
        name: "PMP premium",
        code: "PMP",
        tagline: "1,000 questions",
        examName: "Project Management Professional",
        price: "US$99",
        period: "90 days",
        status: "Available",
        // Same prices and periods as ASP and CSP (shared practice.durations); no calculator in the exam, as on the real PMP.
        features: [
          "1,000-question PMP bank written to the July 2026 PMP® Examination Content Outline",
          "Weighted 33 / 41 / 26 across People, Process and Business Environment, with predictive, agile and hybrid scenarios",
          "Case studies, multiple-response, drop-down, matching, drag-and-drop and hotspot questions",
          "100-question / 150-minute mock exams and 20-question domain exams, without a calculator as on the real exam",
          "Explanations for every option, with PMBOK® Guide references and task-level analytics",
        ],
        button: { label: "Buy PMP access", href: "https://app.iparkar.com/courses/PMP", sameTab: true },
        color: "sky",
      },
    ],
    note: "Practice questions are original and written for study only. They are not actual exam questions, and practice scores do not guarantee a pass.",
  },
  /* ---------- Footer ---------- */
  footer: {
    links: [
      { label: "Terms",          href: "terms" },
      { label: "Privacy",        href: "privacy" },
      { label: "Refund policy",  href: "refunds" },
      { label: "Verify a certificate", href: "verify/" },
    ],
    copyright: "© 2026 iParkar Learning™",
    social: [
      { label: "LinkedIn",  icon: "linkedin",  href: "https://www.linkedin.com/company/iparkar-learning/" },
      { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/iparkarlearning/" },
    ],
  },
};
