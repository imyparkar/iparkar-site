/* =====================================================================
   iParkar Learning — page behaviour
   Reads everything from site-config.js and questions-free.js.
   You normally don't need to edit this file.
   ===================================================================== */
(function () {
  "use strict";
  const S = window.SITE;

  /* ---------- tiny helpers ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const isExternal = (href) => /^https?:\/\//.test(href);
  const linkAttrs = (href) => isExternal(href) ? ' target="_blank" rel="noopener"' : "";
  const btn = (b, fallbackStyle = "ghost") => {
    const style = b.style || fallbackStyle;
    if (b.disabled) return `<button class="ip-btn ip-btn--${style}" disabled>${esc(b.label)}</button>`;
    if (b.action) return `<button class="ip-btn ip-btn--${style}" data-action="${esc(b.action)}">${esc(b.label)}</button>`;
    return `<a class="ip-btn ip-btn--${style}" href="${esc(b.href)}"${b.sameTab ? "" : linkAttrs(b.href)}>${esc(b.label)}</a>`;
  };
  const header = (title, lead) => `
    <header class="ip-section-header">
      <h2 class="ip-section-header__title">${esc(title)}</h2>
      ${lead ? `<p class="ip-section-header__lead">${esc(lead)}</p>` : ""}
    </header>`;
  const cardClass = (c) => (c && c !== "white" ? `ip-card ip-card--${c}` : "ip-card");
  // Certification colours (site-config.js certColors): one dedicated colour per credential.
  const certId = (x) => { const k = String(x || "").toLowerCase().replace("ges/epi", "epi").replace("ges-epi", "epi"); return k === "icertoh" ? "certoh" : k; };
  const cert = (x) => (S.certColors && S.certColors[certId(x)] ? ` cert cert--${certId(x)}` : "");
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } },
  };

  // Build the public HTML ahead of time; the browser enhances only interactive tools.
  if (window.IPARKAR_BUILD) {
    window.IPARKAR_RENDER = { about: renderAbout, courses: renderCourses,
      quiz: renderQuiz, practice: renderPractice, practiceExam: renderPracticeExam, cert: renderCert };
    return;
  }

  /* ---------- Tab 1: About ---------- */
  function renderAbout() {
    const a = S.about.company;
    return `<article class="company-about"><header class="ip-section-header"><h1 class="ip-section-header__title">${esc(a.title)}</h1><p class="ip-section-header__lead">${esc(a.lead)}</p></header>${a.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}${a.founder ? renderFounder(a.founder) : ''}${a.sections.map(section=>`<section><h2>${esc(section.heading)}</h2>${section.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}</section>`).join('')}<div class="ip-btn-row"><a class="ip-btn ip-btn--ghost" href="/certification-pathways/">Explore learning pathways</a><a class="ip-btn ip-btn--text" href="/contact/">Contact iParkar Learning</a></div></article>`;
  }

  function renderFounder(f) {
    return `<div class="founder" id="founder"><div class="founder__intro"><picture class="founder__photo"><source srcset="${f.photo}.webp" type="image/webp"><img src="${f.photo}.jpg" alt="${esc(f.photoAlt)}" width="480" height="480" loading="lazy" decoding="async"></picture><div class="founder__id"><span class="ip-pill founder__eyebrow">${esc(f.eyebrow)}</span><h2 id="founder-name">${esc(f.name)}</h2><p class="founder__role">${esc(f.role)}</p><ul class="founder__creds" aria-label="Credentials">${f.credentials.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>${f.linkedin?`<a class="founder__linkedin" href="${f.linkedin}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>Connect on LinkedIn</a>`:''}<h3>${esc(f.experienceHeading)}</h3>${f.experience.map(p=>`<p>${esc(p)}</p>`).join('')}${f.duties?`<ul class="founder__duties">${f.duties.map(d=>`<li>${esc(d)}</li>`).join('')}</ul>`:''}${(f.experienceAfter||[]).map(p=>`<p>${esc(p)}</p>`).join('')}</div></div><blockquote class="founder__story"><h3>${esc(f.storyHeading)}</h3>${f.story.map(p=>`<p>${esc(p)}</p>`).join('')}<footer>— ${esc(f.signoff)}</footer></blockquote></div>`;
  }

  /* ---------- Tab 2: Certifications ---------- */
  function renderCerts() {
    const c = S.certifications;
    return `
      ${header(c.title, c.lead)}
      <div class="seg" role="tablist" aria-label="Certification">
        ${c.items.map((it, i) => `<button role="tab" data-cert="${it.id}" aria-selected="${i === 0}">${esc(it.short)}</button>`).join("")}
      </div>
      <div id="cert-body"></div>
      <p class="fineprint page-note">${esc(c.disclaimer)}</p>`;
  }
  function renderCert(id, options = {}) {
    const it = S.certifications.items.find((x) => x.id === id) || S.certifications.items[0];
    const list = (arr) => `<ol class="step-list">${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`;
    const h = options.detail ? "h2" : "h4"; // detail pages have no section heading above these cards
    $("#cert-body").innerHTML = `
      <div class="cert-head">
        <div>
          <p class="eyebrow">${esc(it.body)} · checked ${esc(it.lastChecked)}</p>
          ${options.detail ? "" : `<h3>${esc(it.name)} (${esc(it.short)})</h3><p>${esc(it.summary)}</p>`}
          ${it.note ? `<p class="cert-note"><span class="ip-pill ip-pill--progress">Note</span> ${esc(it.note)}</p>` : ""}
        </div>
        <a class="ip-btn ip-btn--outlined" href="${esc(it.officialUrl)}" target="_blank" rel="noopener">Official page</a>
      </div>
      <div class="cert-cols">
        <article class="ip-card"><${h} class="ip-card__title">Requirements</${h}>${list(it.requirements)}</article>
        <article class="ip-card"><${h} class="ip-card__title">Application process</${h}>${list(it.application)}</article>
        <article class="ip-card ip-card--tint"><${h} class="ip-card__title">Exam preparation</${h}>${list(it.prep)}
          ${it.prepCta ? `<a class="ip-btn ip-btn--dark" href="${esc(it.prepCta.href)}">${esc(it.prepCta.label)}</a>` : `<a class="ip-btn ip-btn--dark" href="#practice">Try free practice questions</a>`}</article>
      </div>
      <div class="link-list">${it.links.map((l) => `<a class="ip-btn ip-btn--ghost" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>`;
    document.querySelectorAll("[data-cert]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.cert === it.id)));
  }

  /* ---------- Tab: Certificate courses ---------- */
  function renderCourses(provider) {
    const c = provider ? {...S.courses, title:provider+" courses", lead:provider+" qualifications for safety and environmental practice.", note:provider === "NEBOSH" ? "Enrol through an approved NEBOSH accredited Learning Partner. iParkar provides independent guidance and practice materials." : "Enrol through an approved IOSH Study Centre. iParkar provides independent guidance and practice materials.", items:S.courses.items.filter(it=>it.provider===provider)} : S.courses;
    const h = provider ? "h2" : "h3";
    return `
      ${header(c.title, c.lead)}
      <div class="notice ip-card ip-card--tint" role="note"><span class="ip-pill ip-pill--progress">Note</span><span>${esc(c.note)}</span></div>
      <section class="grid grid--2 course-grid">
        ${c.items.map((it) => `
          <article class="ip-card course">
            <div class="course__head ${cert(it.id) ? "ip-card" + cert(it.id) : cardClass(it.color)}">
              <div style="display:flex;justify-content:space-between;gap:8px;align-items:center">
                <span class="ip-pill ip-pill--white">${esc(it.provider)}</span>
                <span class="course__level">${esc(it.level)}</span>
              </div>
              <${h} class="course__title">${esc(it.name)}</${h}>
            </div>
            <p class="ip-card__body">${esc(it.summary)}</p>
            <dl class="facts">${it.facts.map((f) => `<dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd>`).join("")}</dl>
            <div class="course__foot">
              <span class="fineprint" style="margin:0">Checked ${esc(it.lastChecked)}</span>
              <a class="ip-btn ip-btn--outlined" href="${esc(it.officialUrl)}" target="_blank" rel="noopener">Official page</a>
            </div>
          </article>`).join("")}
      </section>
      <p class="fineprint page-note">${esc(c.disclaimer)}</p>`;
  }

  /* ---------- Tab 3: Live quiz ---------- */
  function renderQuiz() {
    const q = S.quiz;
    const tones = ["coral", "marigold", "sky"];
    const topicTones = ["marigold", "sky", "coral", "forest", "peach", "tint"];
    return `<section class="quiz-banner"><div class="quiz-banner__text"><p class="quiz-banner__eyebrow">Live HSE quizzes for teams and classrooms</p><h1 class="quiz-banner__title">Live <span class="ip-highlight ip-highlight--marigold">Quiz.</span></h1><p class="quiz-banner__lead">${esc(q.lead)}</p></div><ul class="quiz-banner__stats"><li><strong>500</strong><span>HSE questions</span></li><li><strong>40s</strong><span>per question</span></li><li><strong>QR</strong><span>join from any phone</span></li></ul></section>
      <div class="grid grid--2 quiz-choices"><section class="ip-card ip-card--marigold quiz-choice"><span class="quiz-choice__icon" aria-hidden="true">01</span><span class="ip-pill ip-pill--white">Ready to present</span><h2 class="ip-card__title">Live HSE Quiz</h2><p>Present a live quiz from our 500-question HSE bank. Choose your topics and difficulty, share the QR code and watch the leaderboard.</p><ul class="quiz-choice__list"><li>Topic and difficulty picker</li><li>Live leaderboard and podium</li><li>Download results as CSV</li></ul><a class="ip-btn ip-btn--dark ip-btn--lg" href="${esc(q.url)}">Open Live HSE Quiz</a></section><section class="ip-card ip-card--sky quiz-choice"><span class="quiz-choice__icon" aria-hidden="true">02</span><span class="ip-pill ip-pill--white">Your questions, live</span><h2 class="ip-card__title">Custom Quiz</h2><p>Create a free account to write your own questions, choose the correct answers and save quizzes to your profile. Present live with a QR code, timer and leaderboard.</p><ul class="quiz-choice__list"><li>Free creator account</li><li>Save, edit and reuse quizzes</li><li>Resume sessions and download results</li></ul><a class="ip-btn ip-btn--dark ip-btn--lg" href="${esc(q.url)}custom.html?mode=signup">Create Quiz</a></section></div>
      <section class="quiz-steps" aria-labelledby="quiz-steps-heading"><h2 id="quiz-steps-heading" class="quiz-steps__title">How a live round works</h2><ol>${q.howItWorks.map((s, i) => `<li class="quiz-step quiz-step--${tones[i % 3]}"><span class="quiz-step__num">${i + 1}</span><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p></li>`).join("")}</ol></section>
      <section class="quiz-topics" aria-labelledby="quiz-topics-heading"><h2 id="quiz-topics-heading">Popular topics</h2><ul>${q.topics.map((t, i) => `<li class="topic topic--${topicTones[i % topicTones.length]}">${esc(t)}</li>`).join("")}</ul></section>
      <p class="fineprint page-note">Participants join using the presenter’s QR code or room code. No creator account is needed to play.</p>`;
  }

  /* ---------- Tab 4: Practice exam ---------- */
  // Purchase links: available periods open the course in the LMS (?plan=<days>) for Razorpay checkout; the rest open an email request.
  // A plan may carry its own `durations` (prices per period); otherwise the shared list applies.
  function durs(code) { const exam = S.practice.plans.find(pl => pl.code === code); return (exam && exam.durations) || S.practice.durations; }
  // Country-specific prices come from regional-prices.js (window.IP_PRICES); without it, US$ prices apply.
  function local(code, i) { const plan = durs(code)[i], P = window.IP_PRICES; return P ? P.price(code, i, plan.price) : { amount: plan.price, currency: "USD" }; }
  function money(p, dec) { const P = window.IP_PRICES; if (P) return P.parts(p.amount, p.currency, dec); const num = dec ? p.amount.toFixed(dec) : String(p.amount); return { sym: "US$", num, text: "US$" + num }; }
  function perDayText(code, i) { const p = local(code, i), a = p.amount / durs(code)[i].days; return money({ amount: a, currency: p.currency }, a >= 10 ? 0 : 2).text; }
  function planHref(code, i) {
    const p = S.practice, exam = p.plans.find(pl => pl.code === code), plan = durs(code)[i];
    if (plan.available) return `${exam.button.href}?plan=${plan.days}`;
    return `mailto:support@iparkar.com?subject=${encodeURIComponent(code + " - " + plan.name + " - " + plan.days + " days")}&body=${encodeURIComponent("Hello iParkar, I would like " + code + " " + plan.name + " access for " + plan.days + " days at " + money(local(code, i)).text + ". Please share the purchase details.")}`;
  }
  function planLabel(code, i) { const plan = durs(code)[i]; return `${plan.available ? "Buy" : "Request"} ${code} · ${durationLabel(plan)}`; }
  function durationLabel(plan) { return plan.days === 365 ? "1 year" : `${plan.days} days`; }


  /* ---------- Practice exam: one page per package (/practice-exams/<code>/) ---------- */
  // Function declarations (not const): build.mjs calls these before the rest of this file runs.
  // Free sample card: what the selected exam's 10 questions cover.
  function sampleNote(code) {
    const pl = S.practice.plans.find((x) => x.code === code) || {};
    if (code === "PMP") return "PMP® · 10 questions in six exam question styles: single answer, multiple response, drop-down, matching, drag-and-drop and hotspot. No calculator.";
    return `${code} · 10 questions from the ${pl.examName || code} bank, spread across its blueprint domains. On-screen calculator included.`;
  }
  function examSlug(code) { return code === "GES/EPI" ? "ges-epi" : code.toLowerCase(); }
  function examPage(code) { return `/practice-exams/${examSlug(code)}/`; }
  function examPlans() { return S.practice.plans.filter((pl) => pl.code); }
  function fromPrice(pl) { const d = durs(pl.code)[0]; return `<span data-local-price="${esc(pl.code)}" data-i="0" data-usd="${d.price}">US$${d.price}</span>`; }
  // Directory of every package, including the PMP practice exam (Coming soon, no purchase).
  function renderPackages() {
    return `<section class="px-directory" id="packages" aria-labelledby="packages-heading"><div class="px-directory__head"><h2 id="packages-heading">All practice exam packages</h2><p>Open a package to see its features and access periods.</p></div><div class="px-grid">${examPlans().map((pl) => `<a class="px-card px-card--${examSlug(pl.code)}${cert(pl.code)}${pl.comingSoon ? " px-card--soon" : ""}" href="${examPage(pl.code)}"><span class="px-card__top"><strong class="px-card__code">${esc(pl.code)}</strong><span class="px-card__status${pl.comingSoon ? " px-card__status--soon" : ""}">${esc(pl.comingSoon ? "Coming soon" : pl.status)}</span></span><span class="px-card__name">${esc(pl.examName)}</span><span class="px-card__price">${pl.comingSoon ? "In preparation · not yet on sale" : `From ${fromPrice(pl)} · ${durationLabel(durs(pl.code)[0])}`}</span><span class="card-link__cta">${pl.comingSoon ? "View details" : `View ${esc(pl.code)} practice exam`} →</span></a>`).join("")}</div></section>`;
  }
  function renderPracticeExam(code, extra = {}) {
    const p = S.practice, pl = p.plans.find((x) => x.code === code);
    const head = `<section class="px-hero px-hero--${examSlug(code)} px-theme--${examSlug(code)}${cert(code)}" aria-labelledby="px-title"><div><p class="px-hero__eyebrow"><span class="px-hero__code">${esc(code)}</span> Practice exam${pl.comingSoon ? ' <span class="px-card__status px-card__status--soon">Coming soon</span>' : ""}</p><h1 id="px-title" class="px-hero__title">${esc(pl.examName)} practice exam</h1><p class="px-hero__lead">${pl.comingSoon ? `Timed ${esc(code)} practice exams are in preparation. This package is not on sale yet.` : esc(p.lead)}</p></div></section>`;
    const features = `<section class="course-section px-features px-theme--${examSlug(code)}${cert(code)}" aria-labelledby="px-feat"><h2 id="px-feat">${pl.comingSoon ? "What the package will include" : "Included in every period"}</h2><ul class="tick-list">${pl.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></section>`;
    const study = extra.course ? `<section class="course-cross" aria-labelledby="px-study"><div><p class="eyebrow">Separate product</p><h2 id="px-study">${esc(extra.course.title)}</h2><p>${pl.comingSoon ? "Study for the exam now with the self-paced course, sold separately." : "Learn the material chapter by chapter with the self-paced study course, sold separately from this practice exam."}</p></div><a class="ip-btn ip-btn--outlined" href="${extra.course.href}">View the study course</a></section>` : "";
    if (pl.comingSoon) {
      return `${head}<div class="course-cols">${features}<section class="course-section px-soon" aria-labelledby="px-soon"><h2 id="px-soon">Coming soon</h2><p>There is nothing to buy yet. When the ${esc(code)} practice exam opens, it will be listed here with its access periods and prices.</p><div class="ip-btn-row"><a class="ip-btn ip-btn--outlined" href="/practice-exams/">See available practice exams</a><a class="ip-btn ip-btn--text" href="/practice-exams/#sample">Try free questions</a></div></section></div>${study}<p class="fineprint page-note">${esc(extra.mark || p.note)}</p>`;
    }
    // Plan cards match the /practice-exams/ overview: rose bands, small currency symbol, one solid Buy button.
    const cards = durs(code).map((d, i) => `<article class="px-plan plan-mcard plan-mcard--t${i}${i === 1 ? " plan-mcard--featured is-selected" : ""}" data-px-plan="${i}" role="radio" tabindex="${i === 1 ? 0 : -1}" aria-checked="${i === 1}" aria-labelledby="px-plan-${d.days}"><div class="plan-mcard__band"><span class="plan-mcard__head"><h3 id="px-plan-${d.days}" class="plan-mcard__name">${esc(d.name)}</h3><span class="plan-mcard__days">${durationLabel(d)} of access</span></span>${i ? `<span class="plan-mcard__badge">${esc(d.badge)}</span>` : ""}</div><div class="plan-mcard__body"><p class="plan-mcard__price"><span data-local-price="${esc(code)}" data-i="${i}" data-usd="${d.price}" data-split><small>US$</small>${d.price}</span><span class="plan-mcard__once">one-time</span></p><p class="plan-mcard__per"><span data-local-perday="${esc(code)}" data-i="${i}" data-usd="${d.price}" data-days="${d.days}">US$${(d.price / d.days).toFixed(2)}</span> a day · ${esc(d.description)}</p><a class="ip-btn plan-mcard__cta${i === 1 ? " ip-btn--primary" : ""}" href="${esc(planHref(code, i))}">${esc(planLabel(code, i))}</a></div></article>`).join("");
    return `${head}<section class="px-plans pxc" aria-labelledby="px-plans-h"><h2 id="px-plans-h" class="pxc-plans-title">How long do you want to study?</h2><div class="px-plans__grid" role="radiogroup" aria-label="Access period">${cards}</div><p class="pay-methods"><span>Secure payment by Razorpay:</span> <span class="pay-methods__group" role="list" aria-label="Accepted payment methods"><span role="listitem"><img src="/assets/pay-visa.svg" alt="Visa" width="45" height="29"></span><span role="listitem"><img src="/assets/pay-mastercard.svg" alt="Mastercard" width="45" height="29"></span><span role="listitem"><img src="/assets/pay-upi.svg" alt="UPI" width="45" height="29"></span><span role="listitem"><img src="/assets/pay-gpay.svg" alt="Google Pay" width="45" height="29"></span><span role="listitem"><img src="/assets/pay-paytm.svg" alt="Paytm" width="45" height="29"></span><span role="listitem"><img src="/assets/pay-phonepe.svg" alt="PhonePe" width="45" height="29"></span><span role="listitem"><img src="/assets/apple-pay-mark.svg" alt="Apple Pay" width="45" height="29"></span></span></p><p class="fineprint pricing-terms"><span data-local-currency-note data-for="${esc(code)}"></span>One-time payment, no automatic renewal. Each package covers one certification. Applicable taxes are calculated at checkout. Access begins when payment is confirmed. <a href="/refunds">Refund policy</a>.</p></section>
      <div class="course-cols">${features}<section class="course-section" aria-labelledby="px-try"><h2 id="px-try">Try before you buy</h2><p>Take ten free questions in a 15-minute timed sample with the same calculator, navigator and explanations. No account needed.</p><div class="ip-btn-row"><a class="ip-btn ip-btn--outlined" href="/practice-exams/?exam=${encodeURIComponent(code)}#sample">Try free ${esc(code)} questions</a><a class="ip-btn ip-btn--text" href="${esc(p.member.href)}">${esc(p.member.label)}</a></div></section></div>${study}<p class="fineprint page-note">${esc(p.note)}</p>`;
  }

  function renderPractice() {
    const p = S.practice;
    const exams = p.plans.filter(pl => pl.period);
    const codes = exams.map(pl => pl.code);
    const soon = examPlans().filter(pl => pl.comingSoon);
    const perDay = plan => (plan.price / plan.days).toFixed(2);
    const links = [];
    codes.forEach(code => durs(code).forEach((plan, i) => links.push({ code, i, label: planLabel(code, i), href: planHref(code, i), price: plan.price })));
    const d0 = durs("ASP");
    // Option C (Nov 2026): certification tabs → selected exam block → three plan cards. One layout for every screen size.
    const examBlocks = exams.map((pl, i) => `<article class="pxc-exam pxc-exam--${examSlug(pl.code)}${cert(pl.code)}" data-feature-exam="${pl.code}" aria-label="${esc(pl.code)} practice exam"${i ? " hidden" : ""}>
              <div class="pxc-exam__info"><p class="pxc-exam__stat">${esc(pl.code)} · ${esc(pl.tagline || "")}</p><h3 class="pxc-exam__name">${esc(pl.examName)}</h3><p class="pxc-exam__lead">Original questions written to the current blueprint, with the tools you will see on exam day.</p><p class="pxc-exam__links"><a href="${examPage(pl.code)}">Full ${esc(pl.code)} details →</a><a href="#sample" data-sample-for="${esc(pl.code)}">Try 10 free ${esc(pl.code)} questions →</a></p></div>
              <div class="pxc-exam__panel"><p class="pxc-exam__panel-title">Included with every ${esc(pl.code)} package</p><ul class="pxc-ticks">${pl.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul></div>
            </article>`).join("");
    const planCards = p.durations.map((dd, i) => { const d = d0[i] || dd; return `<div class="plan-mcard plan-mcard--t${i}${i === 1 ? " is-selected plan-mcard--featured" : ""}" data-m-plan="${i}" role="radio" tabindex="${i === 1 ? 0 : -1}" aria-checked="${i === 1}" aria-label="${esc(d.name)}, ${durationLabel(d)} of access">
              <div class="plan-mcard__band"><span class="plan-mcard__head"><span class="plan-mcard__name">${esc(d.name)}</span><span class="plan-mcard__days">${durationLabel(d)} of access</span></span>${i ? `<span class="plan-mcard__badge">${esc(d.badge)}</span>` : ""}</div>
              <div class="plan-mcard__body"><p class="plan-mcard__price"><small data-m-sym>US$</small><span data-m-price>${d.price}</span><span class="plan-mcard__once">one-time</span></p><p class="plan-mcard__per"><span data-m-per>US$${perDay(d)}</span> a day</p><a class="ip-btn plan-mcard__cta${i === 1 ? " ip-btn--primary" : ""}" data-m-cta href="${esc(planHref("ASP", i))}">${esc(planLabel("ASP", i))}</a></div>
            </div>`; }).join("");
    return `
      <div class="practice-heading"><div class="practice-heading__text">${header(p.title, p.lead).replace(/(\S+)(<\/h2>)/, '<span class="ip-highlight ip-highlight--rose">$1</span>$2')}
      <div class="practice-assurances"><span>90 to 365 days of access</span><span>One certification per package</span><span>No automatic renewal</span></div></div></div>
      <div id="plans">
        <section class="practice-pricing" id="pricing" aria-labelledby="pricing-heading">
          <h2 id="pricing-heading" class="plan-sr">Choose your package</h2>
          <p class="plan-sr" aria-live="polite" id="pricing-selection">Selected: ASP, ${esc(p.durations[1].name)}, ${p.durations[1].days} days, US$${p.durations[1].price}</p>
          <div class="pxc" data-plan-mobile>
            <div class="plan-tabs" role="group" aria-label="Certification">${codes.map((code, i) => `<button type="button" class="plan-tab${cert(code)}" data-m-exam="${code}" aria-pressed="${i === 0}">${esc(code)}</button>`).join("")}${soon.map(pl => `<a class="plan-tab plan-tab--soon${cert(pl.code)}" href="${examPage(pl.code)}">${esc(pl.code)} <small>Coming soon</small></a>`).join("")}</div>
            <div class="pxc-exams">${examBlocks}</div>
            <h2 class="pxc-plans-title">How long do you want to study?</h2>
            <div class="plan-rail" role="radiogroup" aria-label="Access period">${planCards}</div>
            <div class="plan-dots" aria-hidden="true">${p.durations.map((dd, i) => `<span class="plan-dot${i === 1 ? " is-on" : ""}"></span>`).join("")}</div>
          </div>
          <noscript><p class="fineprint">JavaScript is off. Choose a package directly:</p><ul class="plan-noscript">${links.map(l=>`<li><a href="${esc(l.href)}">${esc(l.label)} · US$${l.price}</a></li>`).join("")}</ul></noscript>
          <div class="plan-buybar" data-plan-buybar role="region" aria-label="Selected package">
            <p class="plan-buybar__text"><span data-plan-bar-title>ASP · ${esc(p.durations[1].name)}</span><strong><span data-plan-bar-price>US$${p.durations[1].price}</span> <span data-plan-bar-days>· ${p.durations[1].days} days</span></strong></p>
            <a class="ip-btn ip-btn--primary" data-plan-bar-cta href="${esc(planHref("ASP", 1))}">${p.durations[1].available ? "Buy" : "Request"}</a>
          </div>
          <p class="pay-methods"><span>Secure payment by Razorpay:</span> <span class="pay-methods__group" role="list" aria-label="Accepted payment methods"><span role="listitem"><img src="/assets/pay-visa.svg" alt="Visa" width="45" height="29"></span><span role="listitem"><img src="/assets/pay-mastercard.svg" alt="Mastercard" width="45" height="29"></span><span role="listitem"><img src="/assets/pay-upi.svg" alt="UPI" width="45" height="29"></span><span role="listitem"><img src="/assets/pay-gpay.svg" alt="Google Pay" width="45" height="29"></span><span role="listitem"><img src="/assets/pay-paytm.svg" alt="Paytm" width="45" height="29"></span><span role="listitem"><img src="/assets/pay-phonepe.svg" alt="PhonePe" width="45" height="29"></span><span role="listitem"><img src="/assets/apple-pay-mark.svg" alt="Apple Pay" width="45" height="29"></span></span></p>
          <p class="fineprint pricing-terms" data-price-terms>Prices are in USD and cover one certification package. Applicable taxes are calculated at checkout. All durations include the same features for your selected exam. Access begins when payment is confirmed.</p>
        </section>
        <section class="practice-sample" id="sample" aria-labelledby="sample-heading"><div class="practice-sample__text"><span class="eyebrow">START WITH A SAMPLE</span><h2 id="sample-heading">Ten questions. A clearer starting point.</h2><p>Choose your exam, then try 10 questions from that exam’s own question bank in a 15-minute timed sample, with the same question navigator and answer explanations as the full practice exams. Free, with no account needed.</p></div>
          <div class="practice-sample__pick"><p class="practice-sample__label" id="sample-exam-label">Choose your exam</p><div class="sample-exams" role="group" aria-labelledby="sample-exam-label">${codes.map((code, i) => `<button type="button" class="sample-exam${cert(code)}" data-sample-exam="${esc(code)}" aria-pressed="${i === 0}">${esc(code)}</button>`).join("")}</div><p class="sample-note" data-sample-note aria-live="polite">${esc(sampleNote(codes[0]))}</p><button class="ip-btn ip-btn--primary" data-action="start-free" data-sample-start>Start free ${esc(codes[0])} sample</button></div></section>
        <section class="home-guide english-strip" id="english" aria-labelledby="practice-english"><div class="home-guide__text"><span class="ip-pill ip-pill--progress">New · free practice tests</span><h2 id="practice-english">B2 English practice tests</h2><p>Five full-length tests in speaking, listening, reading and writing, with audio, timing and marked results. Free with an iParkar account.</p></div><div class="ip-btn-row"><a class="ip-btn ip-btn--primary ip-btn--lg" href="/practice-exams/english-b2/">View English tests</a></div></section>
        <section class="pricing-faq" aria-labelledby="pricing-faq-heading"><h2 id="pricing-faq-heading">Before you choose</h2><details><summary>Does one purchase include every certification?</summary><p>Each purchase covers one selected exam: ${esc(codes.slice(0, -1).join(", "))} or ${esc(codes[codes.length - 1])}. The same three access durations are offered for each exam; prices can differ by exam.</p></details><details><summary>How do I get a 180-day or 365-day package?</summary><p>Choose your certification, pick the access period and click Buy. You pay securely online with Razorpay and your access opens as soon as the payment is confirmed.</p></details><details><summary>Where can I find the refund policy?</summary><p>Read our <a href="/refunds">refund policy</a> before purchasing. For purchase questions, <a href="/contact/">contact iParkar Learning</a>.</p></details></section>
      </div>
      <p class="fineprint">${esc(p.member.text)} <a href="${esc(p.member.href)}">${esc(p.member.label)}</a></p>
      <p class="fineprint">${esc(p.note)}</p>`;
  }

  // Option C (Nov 2026): certification tabs, the selected exam's block and three plan cards, on every screen size.
  // Every link is rendered statically; JS only switches prices, labels, hrefs and the visible exam block.
  // On phones the plan cards swipe and a sticky buy bar follows the selected card.
  const reduceMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = () => window.matchMedia && window.matchMedia("(max-width: 760px)").matches;
  function replay(el, cls) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  const mobileState = { exam: "ASP", plan: 1 };
  function showFeatures(code, animate) {
    document.querySelectorAll("[data-feature-exam]").forEach(panel => {
      panel.hidden = panel.dataset.featureExam !== code;
      if (animate && !panel.hidden && !reduceMotion()) replay(panel, "plan-swap");
    });
  }
  function announce(code, i) {
    const plan = durs(code)[i], el = $("#pricing-selection");
    if (el) el.textContent = `Selected: ${code}, ${plan.name}, ${plan.days} days, ${money(local(code, i)).text}`;
  }
  function updateMobile(change = {}, scroll = true) {
    const box = $("[data-plan-mobile]");
    if (!box) return;
    Object.assign(mobileState, change);
    const { exam: code, plan: i } = mobileState, plan = durs(code)[i];
    // Prices, per-day rates and Buy links on the plan cards follow the selected exam.
    box.querySelectorAll("[data-m-plan]").forEach((c, k) => {
      const d = durs(code)[k]; if (!d) return;
      const pr = c.querySelector("[data-m-price]"), per = c.querySelector("[data-m-per]"), sym = c.querySelector("[data-m-sym]"), cta = c.querySelector("[data-m-cta]"), m = money(local(code, k));
      if (pr) pr.textContent = m.num;
      if (sym) sym.textContent = m.sym;
      if (per) per.textContent = perDayText(code, k);
      if (cta) { cta.href = planHref(code, k); cta.textContent = planLabel(code, k); }
      const was = c.classList.contains("is-selected");
      c.classList.toggle("is-selected", k === i);
      c.setAttribute("aria-checked", String(k === i)); c.tabIndex = k === i ? 0 : -1;
      if (cta) cta.classList.toggle("ip-btn--primary", k === i);
      if (k === i && !was && change.plan !== undefined && !reduceMotion()) replay(c, "plan-pop");
      if (change.exam && !reduceMotion()) replay(c.querySelector(".plan-mcard__body"), "plan-swap");
    });
    box.querySelectorAll("[data-m-exam]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mExam === code)));
    box.querySelectorAll(".plan-dot").forEach((d, k) => d.classList.toggle("is-on", k === i));
    const set = (sel, text) => { const el = $(sel); if (el) el.textContent = text; };
    set("[data-plan-bar-title]", `${code} · ${plan.name}`);
    set("[data-plan-bar-price]", money(local(code, i)).text);
    set("[data-plan-bar-days]", `· ${plan.days} days`);
    const barCta = $("[data-plan-bar-cta]");
    if (barCta) { barCta.href = planHref(code, i); barCta.textContent = plan.available ? "Buy" : "Request"; }
    if (change.exam || change.plan !== undefined) replay($(".plan-buybar__text"), "plan-swap");
    if (change.exam) showFeatures(code, true);
    if (change.exam || change.plan !== undefined) announce(code, i);
    if (scroll && change.plan !== undefined && isMobile()) centerCard(i, reduceMotion() ? "auto" : "smooth");
  }
  function centerCard(i, behavior) {
    const rail = $(".plan-rail"), card = $(`[data-m-plan="${i}"]`);
    if (rail && card) rail.scrollTo({ left: card.offsetLeft - (rail.clientWidth - card.offsetWidth) / 2, behavior });
  }
  function initPricing() {
    const box = $("[data-plan-mobile]");
    if (!box) return;
    updateMobile();
    showFeatures(mobileState.exam); announce(mobileState.exam, mobileState.plan);
    box.addEventListener("click", e => {
      const tab = e.target.closest("[data-m-exam]"), card = e.target.closest("[data-m-plan]");
      if (tab) updateMobile({ exam: tab.dataset.mExam });
      else if (card && !e.target.closest("a")) updateMobile({ plan: Number(card.dataset.mPlan) });
    });
    box.addEventListener("keydown", e => {
      const card = e.target.closest("[data-m-plan]");
      if (!card || e.target.closest("a")) return;
      const n = box.querySelectorAll("[data-m-plan]").length, k = Number(card.dataset.mPlan);
      let next = null;
      if (e.key === " " || e.key === "Enter") next = k;
      else if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (k + 1) % n;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (k + n - 1) % n;
      if (next === null) return;
      e.preventDefault(); updateMobile({ plan: next });
      const el = box.querySelector(`[data-m-plan="${next}"]`); if (el) el.focus();
    });
    // On phones, swiping the rail selects the card that snaps to the centre.
    const rail = $(".plan-rail");
    let t;
    rail.addEventListener("scroll", () => {
      if (!isMobile()) return;
      clearTimeout(t);
      t = setTimeout(() => {
        const mid = rail.scrollLeft + rail.clientWidth / 2;
        let best = 0, dist = Infinity;
        rail.querySelectorAll("[data-m-plan]").forEach((c, k) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < dist) { dist = d; best = k; } });
        if (best !== mobileState.plan) updateMobile({ plan: best }, false);
      }, 120);
    }, { passive: true });
    if (isMobile()) requestAnimationFrame(() => centerCard(mobileState.plan, "auto"));
    if (!("IntersectionObserver" in window)) return;
    const bar = $("[data-plan-buybar]");
    if (bar) new IntersectionObserver(([e]) => bar.classList.toggle("is-visible", e.isIntersecting), { rootMargin: "0px 0px -80px 0px" }).observe(rail);
  }
  initPricing();
  // Re-draw every price once the visitor's country is known.
  function refreshPrices(P) {
    updateMobile({}, false);
    showFeatures(mobileState.exam); announce(mobileState.exam, mobileState.plan);
    const terms = $("[data-price-terms]");
    if (terms && P.region) terms.textContent = `Prices are shown in ${P.currencyName(P.region.currency)} for ${P.region.name} and cover one certification package. Applicable taxes are calculated at checkout. All durations include the same features for your selected exam. Access begins when payment is confirmed.`;
  }
  if (window.IP_PRICES && $("[data-plan-mobile]")) window.IP_PRICES.onReady(refreshPrices);

  /* Free sample — 10 fixed questions for the chosen exam, shuffled, in the timed exam workspace (free-exam.js) */
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function showPlans() {
    const target = $("#pricing") || $("#plans");
    if (target) target.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
    $("[data-m-exam][aria-pressed='true']")?.focus({ preventScroll: true });
  }
  // The sample exam follows the card's exam picker; the 10 questions are fixed per exam, only their order changes.
  const SAMPLES = window.FREE_SAMPLES || {};
  let sampleExam = null, samplePicked = false;
  function setSampleExam(code, byUser) {
    if (!SAMPLES[code] || !$("[data-sample-start]")) return;
    sampleExam = code;
    if (byUser) samplePicked = true;
    document.querySelectorAll("[data-sample-exam]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.sampleExam === code)));
    const note = $("[data-sample-note]"), btn = $("[data-sample-start]");
    if (note) note.textContent = sampleNote(code);
    if (btn) btn.textContent = `Start free ${code} sample`;
  }
  function startFree() {
    const code = sampleExam || Object.keys(SAMPLES)[0], set = SAMPLES[code];
    if (!window.IP_FREE_EXAM || !set) return;
    window.IP_FREE_EXAM.start(shuffle(set.questions), {
      code,
      calculator: set.calculator,
      minutes: S.practice.freeMinutes || 15,
      onPlans: showPlans,
      onAgain: startFree,
      onScore(score) { const k = `ip-free-best-${code}`, best = store.get(k); if (best == null || score > best) store.set(k, score); },
    });
  }
  if ($("[data-sample-start]")) {
    let first = null;
    try { first = new URLSearchParams(location.search).get("exam"); } catch (e) { /* ignore */ }
    if (first && SAMPLES[first]) setSampleExam(first, true);
    else setSampleExam($("[data-m-exam][aria-pressed='true']")?.dataset.mExam || Object.keys(SAMPLES)[0], false);
  }

  // "Try free questions" links land on /practice-exams/#sample: bring the sample card into view once layout settles.
  function focusSample() {
    const card = $("#sample");
    if (!card || location.hash !== "#sample") return;
    card.scrollIntoView({ behavior: "auto", block: "center" });
    if (!reduceMotion()) replay(card, "practice-sample--flash");
  }
  if ($("#sample")) {
    if (document.readyState === "complete") focusSample(); else window.addEventListener("load", focusSample, { once: true });
    window.addEventListener("hashchange", focusSample);
  }

  /* ---------- clicks ---------- */
  document.addEventListener("click", (e) => {
    const cert = e.target.closest("[data-cert]");
    if (cert) return renderCert(cert.dataset.cert);
    const sx = e.target.closest("[data-sample-exam]");
    if (sx) return setSampleExam(sx.dataset.sampleExam, true);
    const sf = e.target.closest("[data-sample-for]");
    if (sf) setSampleExam(sf.dataset.sampleFor, true);
    // Until the visitor picks a sample exam themselves, it follows the certification tab above.
    const tab = e.target.closest("[data-m-exam]");
    if (tab && !samplePicked) setSampleExam(tab.dataset.mExam, false);
    const act = e.target.closest("[data-action]");
    if (!act) return;
    if (act.dataset.action === "start-free") startFree();
  });
})();
