/* ==========================================================================
   NeoLink Services — Redesigned Homepage Interactivity
   ========================================================================== */
(function () {
  "use strict";

  const FORM_IFRAMES = {
    hire: {
      src: "https://app.nexgos.com/f/Su1wZ7ysPJSbe0OMgs-xLR57",
      title: "I'm hiring — NeoLink Services"
    },
    seek: {
      src: "https://app.nexgos.com/f/odxJc3RWG459aVMuwawNpAvr",
      title: "I'm looking for work — NeoLink Services"
    }
  };
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const yr = $("#yr");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------------
     1. Sticky Header, Dropdowns & Mobile Drawer
     ------------------------------------------------------------------------ */
  const nav = $("#nav");
  const onScrollNav = () => nav && nav.classList.toggle("is-stuck", scrollY > 24);
  onScrollNav();
  addEventListener("scroll", onScrollNav, { passive: true });

  const dds = $$("[data-dd]");
  const shutDD = (keep) =>
    dds.forEach((d) => {
      if (d !== keep) {
        d.classList.remove("is-open");
        const btn = $(".nav__dd-btn", d);
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    });
  dds.forEach((d) => {
    const btn = $(".nav__dd-btn", d);
    btn.addEventListener("click", () => {
      const open = !d.classList.contains("is-open");
      shutDD(d);
      d.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
    d.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        shutDD();
        btn.focus();
      }
    });
    $$(".dd__panel a", d).forEach((a) => a.addEventListener("click", () => shutDD()));
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-dd]")) shutDD();
  });

  const burger = $("#burger");
  const mnav = $("#mnav");
  const closeMenu = () => {
    if (!mnav || !burger) return;
    mnav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  };
  if (burger && mnav) {
    burger.addEventListener("click", () => {
      const o = mnav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(o));
    });
    $$("a", mnav).forEach((a) => a.addEventListener("click", closeMenu));
  }

  /* ------------------------------------------------------------------------
     2. Live Open Jobs Data Integration (from assets/js/jobs-data.js)
     ------------------------------------------------------------------------ */
  const ALL_JOBS = (window.NL && Array.isArray(window.NL.JOBS)) ? window.NL.JOBS : [];
  const OPEN_JOBS = ALL_JOBS.filter((j) => j.status !== "filled");
  const gaugeTotal = $("#gaugeTotal");
  if (gaugeTotal) gaugeTotal.textContent = String(OPEN_JOBS.length || 12);

  // Category counts for the Hero Arc Gauge legend
  const specCount = (k) => OPEN_JOBS.filter((j) => j.spec === k).length;
  const setCount = (id, n) => {
    const el = $(id);
    if (el) el.textContent = String(n).padStart(2, "0");
  };
  setCount("#gTech", specCount("tech") || 3);
  setCount("#gBiz", specCount("biz") || 3);
  setCount("#gOps", specCount("ops") || 3);
  setCount("#gFin", specCount("fin") || 2);
  setCount("#gFilled", ALL_JOBS.filter((j) => j.status === "filled").length || 2);

  /* ------------------------------------------------------------------------
     3. Hero Workspace Dashboard (Tabs + Heatmap Matrix)
     ------------------------------------------------------------------------ */
  const HEATMAP_SEEDS = {
    "2026": [
      [0,1,2, 1,3,0, 2,3,1, 0,2,1, 3,2,0, 1,3,2, 2,1,3],
      [1,2,0, 3,2,1, 0,3,2, 2,4,1, 1,2,3, 0,3,1, 2,2,3],
      [2,3,1, 0,2,3, 3,1,2, 1,3,2, 2,4,1, 3,1,0, 1,2,2],
      [0,2,1, 2,3,0, 1,2,3, 3,1,2, 0,2,1, 2,3,2, 3,1,0],
      [1,0,2, 3,2,1, 2,3,4, 1,2,0, 3,1,2, 2,0,3, 1,3,2],
      [2,1,3, 0,2,2, 3,1,0, 2,3,1, 1,4,2, 0,2,3, 2,1,2],
      [1,3,2, 2,0,1, 0,3,2, 3,2,1, 2,1,3, 1,3,0, 2,2,1],
      [0,2,3, 1,3,2, 2,1,4, 0,2,3, 3,2,1, 2,1,2, 0,3,1],
      [2,1,0, 3,2,1, 1,3,2, 2,0,3, 1,3,2, 3,2,1, 1,0,2],
      [1,2,3, 0,3,1, 2,4,1, 3,1,2, 0,2,3, 1,2,1, 3,2,0],
      [2,3,1, 2,1,3, 3,2,0, 1,3,4, 2,3,1, 2,1,3, 2,3,1],
      [1,0,2, 2,3,1, 1,2,0, 3,2,1, 1,2,3, 0,2,1, 2,1,0]
    ],
    "2025": [
      [1,0,1, 2,1,0, 1,2,1, 0,3,1, 2,1,0, 1,2,1, 1,0,2],
      [0,2,1, 1,3,1, 2,1,0, 1,2,2, 0,3,1, 2,1,1, 1,2,0],
      [1,2,0, 2,1,2, 3,2,1, 0,2,1, 2,3,0, 1,2,1, 0,1,2],
      [2,1,1, 0,2,1, 1,3,2, 2,0,1, 1,2,2, 0,3,1, 2,1,0],
      [0,1,2, 2,2,1, 1,2,3, 1,1,0, 2,1,2, 1,0,2, 1,2,1],
      [1,1,2, 0,1,2, 2,1,0, 1,3,1, 1,2,1, 0,1,2, 2,1,1],
      [2,2,1, 1,0,1, 0,2,2, 2,1,1, 1,0,2, 1,2,0, 1,2,1],
      [0,1,2, 1,2,1, 2,1,3, 0,1,2, 2,1,1, 1,0,2, 0,2,1],
      [1,1,0, 2,1,1, 1,2,1, 1,0,2, 1,2,1, 2,1,1, 1,0,1],
      [1,2,2, 0,2,1, 2,3,1, 2,1,1, 0,1,2, 1,2,1, 2,1,0],
      [2,2,1, 1,1,2, 2,1,0, 1,2,3, 2,2,1, 1,1,2, 1,2,1],
      [1,0,1, 2,2,1, 1,1,0, 2,1,1, 1,1,2, 0,1,1, 1,1,0]
    ]
  };

  const hmGrid = $("#heatmapGrid");
  function renderHeatmap(year) {
    if (!hmGrid) return;
    const cols = HEATMAP_SEEDS[year] || HEATMAP_SEEDS["2026"];
    hmGrid.innerHTML = cols
      .map(
        (col) =>
          `<div class="hm-col">${col
            .map((lvl) => `<span class="hm-cell${lvl ? " l" + lvl : ""}"></span>`)
            .join("")}</div>`
      )
      .join("");
  }
  renderHeatmap("2026");

  const yearBtn = $("#hmYearBtn");
  let curYear = "2026";
  if (yearBtn) {
    yearBtn.addEventListener("click", () => {
      curYear = curYear === "2026" ? "2025" : "2026";
      yearBtn.querySelector("span").textContent = curYear;
      renderHeatmap(curYear);
    });
  }

  // Hero workspace tab switcher (updates KPI numbers smoothly)
  const TAB_KPIS = {
    overview: [
      { v: "14", d: "+3 this week", c: "up" },
      { v: "126", d: "screened this month", c: "blue" },
      { v: "9", d: "interviews booked", c: "up" },
      { v: "3.2", d: "avg shortlist size", c: "warm" }
    ],
    tech: [
      { v: "5", d: "active tech roles", c: "up" },
      { v: "48", d: "devs & analysts vetted", c: "blue" },
      { v: "4", d: "tech interviews set", c: "up" },
      { v: "96%", d: "technical match rate", c: "up" }
    ],
    erp: [
      { v: "4", d: "NetSuite & SAP roles", c: "up" },
      { v: "31", d: "ERP specialists vetted", c: "blue" },
      { v: "3", d: "shortlists delivered", c: "up" },
      { v: "48h", d: "avg first response", c: "warm" }
    ],
    ops: [
      { v: "5", d: "plant & supply chain", c: "up" },
      { v: "47", d: "local candidates", c: "blue" },
      { v: "2", d: "offers in progress", c: "up" },
      { v: "100%", d: "SE Wisconsin bench", c: "up" }
    ]
  };
  $$("#dashTabs button").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("#dashTabs button").forEach((b) => b.classList.toggle("is-active", b === btn));
      const set = TAB_KPIS[btn.dataset.tab] || TAB_KPIS.overview;
      $$(".kpi-card").forEach((card, i) => {
        const item = set[i];
        if (!item) return;
        $("strong", card).textContent = item.v;
        const delta = $(".kpi-card__delta", card);
        delta.textContent = item.d;
        delta.className = "kpi-card__delta " + item.c;
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. Section 2: Scroll-Lit Editorial Manifesto (Word-by-word illumination)
     ------------------------------------------------------------------------ */
  const stmtSec = $("#manifesto");
  const stmtWords = $$("#manifesto .w");
  function tickManifesto() {
    if (!stmtSec || !stmtWords.length) return;
    if (reduce) {
      stmtWords.forEach((w) => w.classList.add("is-lit"));
      return;
    }
    const r = stmtSec.getBoundingClientRect();
    const vh = innerHeight;
    const p = Math.min(Math.max((vh * 0.78 - r.top) / (r.height * 0.72), 0.14), 1);
    const litCount = Math.floor(p * stmtWords.length);
    stmtWords.forEach((w, i) => w.classList.toggle("is-lit", i < litCount));
  }
  tickManifesto();
  addEventListener("scroll", tickManifesto, { passive: true });
  addEventListener("resize", tickManifesto);

  /* ------------------------------------------------------------------------
     5. Section 3: 3-Step Recruiting Showcase (Click + Progress Track)
     ------------------------------------------------------------------------ */
  const stepBtns = $$(".step-btn");
  const slides = $$(".scenic-slide");
  const trackFill = $("#trackFill");
  let activeStep = 0;

  function setStep(idx) {
    activeStep = idx;
    stepBtns.forEach((b, i) => {
      const on = i === idx;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-expanded", String(on));
    });
    slides.forEach((s, i) => s.classList.toggle("is-active", i === idx));
    if (trackFill) {
      trackFill.style.height = idx === 0 ? "33%" : idx === 1 ? "66%" : "100%";
    }
  }
  stepBtns.forEach((b, i) => b.addEventListener("click", () => setStep(i)));
  setStep(0);

  /* ------------------------------------------------------------------------
     6. Section 5: Specialty Role Tabs + Live Open Jobs + 3-Question Quiz
     ------------------------------------------------------------------------ */
  const SPECS = {
    tech: {
      label: "Technology",
      url: "technology-staffing.html",
      roles: [
        "Software Engineer",
        "Cloud & DevOps Engineer",
        "Data Analyst",
        "Data Engineer",
        "Cybersecurity Analyst",
        "QA & Test Engineer",
        "IT Support Specialist",
        "Systems Administrator"
      ]
    },
    biz: {
      label: "Business systems",
      url: "business-systems-erp-staffing.html",
      roles: [
        "NetSuite Administrator",
        "SAP Consultant",
        "ERP Business Analyst",
        "eCommerce Developer",
        "Integration Developer",
        "Project Manager",
        "Product Owner",
        "Business Analyst"
      ]
    },
    ops: {
      label: "Operations",
      url: "operations-staffing.html",
      roles: [
        "Supply Chain Analyst",
        "Demand Planner",
        "Buyer / Procurement",
        "Manufacturing Engineer",
        "Quality Specialist",
        "Production Supervisor",
        "Warehouse Lead",
        "Logistics Coordinator"
      ]
    },
    fin: {
      label: "Finance & admin",
      url: "finance-admin-staffing.html",
      roles: [
        "Staff Accountant",
        "Financial Analyst",
        "Accounts Payable / Receivable",
        "Payroll Specialist",
        "Executive Assistant",
        "Office Manager",
        "Customer Service Rep",
        "HR Coordinator"
      ]
    }
  };

  const roleChipsEl = $("#roleChips");
  const specCtaLink = $("#specCtaLink");
  function renderSpecRoles(key) {
    const s = SPECS[key];
    if (!s || !roleChipsEl) return;
    $$("#specTabs .spec-tab").forEach((b) =>
      b.setAttribute("aria-selected", String(b.dataset.spec === key))
    );
    roleChipsEl.innerHTML = "";
    s.roles.forEach((role) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "role-chip";
      btn.textContent = role;
      btn.addEventListener("click", () =>
        gotoForm("hire", { spec: s.label, msg: "Looking to hire: " + role + "\n" })
      );
      roleChipsEl.appendChild(btn);
    });
    if (specCtaLink) {
      specCtaLink.href = s.url;
      specCtaLink.textContent = "Explore " + s.label;
    }
  }
  $$("#specTabs .spec-tab").forEach((b) =>
    b.addEventListener("click", () => renderSpecRoles(b.dataset.spec))
  );
  renderSpecRoles("tech");

  function showFaqTab(tab) {
    $$("#faqSeg button").forEach((b) =>
      b.setAttribute("aria-selected", String(b.dataset.t === tab))
    );
    $$(".faq-grid").forEach((g) => (g.hidden = g.dataset.faq !== tab));
  }

  function scrollToSection(id, opts) {
    opts = opts || {};
    const target = document.getElementById(id);
    if (!target) return;
    closeMenu();
    shutDD();
    if (opts.spec) renderSpecRoles(opts.spec);
    if (opts.faq) showFaqTab(opts.faq);
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const raw = a.getAttribute("href");
    if (!raw || raw === "#" || raw === "#top") return;
    if (a.hasAttribute("data-goto")) return;
    const id = decodeURIComponent(raw.slice(1).split("?")[0]);
    if (!document.getElementById(id)) return;
    e.preventDefault();
    scrollToSection(id, { spec: a.dataset.spec, faq: a.dataset.faq });
  });

  if (location.hash) {
    const id = decodeURIComponent(location.hash.slice(1).split("?")[0]);
    if (document.getElementById(id)) {
      requestAnimationFrame(() => scrollToSection(id));
    }
  }

  // Render Live Open Jobs preview in Card 3
  const liveJobsEl = $("#liveJobsFeed");
  if (liveJobsEl && OPEN_JOBS.length) {
    const fmtPay = (p) => {
      if (!p) return "Competitive";
      return p.unit === "HOUR"
        ? `$${p.min}–$${p.max}/hr`
        : `$${Math.round(p.min / 1000)}k–$${Math.round(p.max / 1000)}k/yr`;
    };
    liveJobsEl.innerHTML = OPEN_JOBS.slice(0, 4)
      .map(
        (j) => `<a class="live-job" href="job.html?id=${encodeURIComponent(j.id)}">
          <div>
            <strong>${j.title}</strong>
            <small>${j.location} · ${j.setup} · ${j.model}</small>
          </div>
          <span class="live-job__pay">${fmtPay(j.pay)}</span>
        </a>`
      )
      .join("");
  }

  // Interactive 3-question Hiring Model Fit Quiz
  const quizToggle = $("#quizToggle");
  const quizPanel = $("#quizPanel");
  const quizAnswers = {};
  if (quizToggle && quizPanel) {
    quizToggle.addEventListener("click", () => {
      const o = quizPanel.classList.toggle("is-open");
      quizToggle.setAttribute("aria-expanded", String(o));
      quizToggle.textContent = o ? "Hide questions" : "Answer 3 questions";
    });
    $$(".quiz-q", quizPanel).forEach((q) => {
      $$("button", q).forEach((btn) => {
        btn.addEventListener("click", () => {
          $$("button", q).forEach((x) => x.setAttribute("aria-pressed", String(x === btn)));
          quizAnswers[q.dataset.q] = btn.dataset.v;
          const n = Object.keys(quizAnswers).length;
          const out = $("#quizResult");
          if (n < 3) {
            out.textContent = `${3 - n} more answer${3 - n === 1 ? "" : "s"} to see your recommended hiring model.`;
            return;
          }
          const score = { contract: 0, c2h: 0, direct: 0 };
          if (quizAnswers.dur === "short") score.contract += 4;
          if (quizAnswers.dur === "long") { score.c2h += 2; score.contract += 2; }
          if (quizAnswers.dur === "perm") { score.direct += 3; score.c2h += 2; }
          if (quizAnswers.try === "yes") { score.c2h += 3; score.contract += 1; }
          if (quizAnswers.try === "maybe") { score.c2h += 2; score.direct += 1; }
          if (quizAnswers.try === "no") { score.direct += 2; score.contract += 1; }
          if (quizAnswers.start === "asap") { score.contract += 1; score.c2h += 1; }
          if (quizAnswers.start === "flex") score.direct += 1;

          const winner = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];
          const names = {
            contract: "Contract staffing",
            c2h: "Contract-to-hire",
            direct: "Direct hire"
          };
          $$(".model-pill").forEach((p) =>
            p.classList.toggle("is-pick", p.dataset.model === winner)
          );
          out.innerHTML = `Recommended fit: <strong>${names[winner]}</strong> — highlighted in the Employers card above. <a href="#contact" data-goto="hire" data-model="${names[winner]}" style="color:#8CD1FF;text-decoration:underline;margin-left:8px;">Start with ${names[winner]} &rarr;</a>`;
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Section 7: Interactive Expandable 3-Card Bento (Exact Cegnify Slice 11)
     ------------------------------------------------------------------------ */
  const bentoCards = $$(".bento-card");
  bentoCards.forEach((card) => {
    const activate = () => {
      bentoCards.forEach((c) => c.classList.toggle("is-open", c === card));
    };
    card.addEventListener("click", activate);
    card.addEventListener("pointerenter", () => {
      if (matchMedia("(hover:hover)").matches) activate();
    });
  });

  /* ------------------------------------------------------------------------
     8. Section 8: 3-Portrait Spotlight Carousel (Exact Cegnify Slice 12)
     ------------------------------------------------------------------------ */
  const REVIEWS = [
    {
      name: "David Kowalski",
      role: "Operations Director · Waukesha Manufacturing",
      quote:
        "“We stopped wading through dozens of mismatched resumes. Our NeoLink recruiter sent three vetted supply chain candidates in week one—and we hired two of them.”",
      img: "assets/generated/portrait-1.jpg"
    },
    {
      name: "Rachel Morales",
      role: "IT & Business Systems Manager · Milwaukee Distributor",
      quote:
        "“They actually understood NetSuite workflows and SuiteFlow before making a single call. Having one recruiter own the search from brief to day one saved us weeks.”",
      img: "assets/generated/portrait-2.jpg"
    },
    {
      name: "Kevin Chen",
      role: "Senior .NET Software Engineer · Placed in Brookfield, WI",
      quote:
        "“Straight answers on compensation, real prep before every interview, and zero surprise resume submissions. NeoLink felt like an advocate, not a call center.”",
      img: "assets/generated/portrait-3.jpg"
    }
  ];

  let revIdx = 0;
  function renderReview(i) {
    revIdx = (i + REVIEWS.length) % REVIEWS.length;
    const prevIdx = (revIdx - 1 + REVIEWS.length) % REVIEWS.length;
    const nextIdx = (revIdx + 1) % REVIEWS.length;

    const cur = REVIEWS[revIdx];
    $("#revImgCenter").src = cur.img;
    $("#revImgCenter").alt = cur.name;
    $("#revImgLeft").src = REVIEWS[prevIdx].img;
    $("#revImgLeft").alt = REVIEWS[prevIdx].name;
    $("#revImgRight").src = REVIEWS[nextIdx].img;
    $("#revImgRight").alt = REVIEWS[nextIdx].name;

    const qEl = $("#revQuote");
    qEl.style.opacity = "0";
    setTimeout(() => {
      qEl.textContent = cur.quote;
      $("#revName").textContent = cur.name;
      $("#revRole").textContent = cur.role;
      qEl.style.opacity = "1";
    }, 140);
  }
  const prevBtn = $("#revPrev");
  const nextBtn = $("#revNext");
  const leftSide = $("#revLeftSide");
  const rightSide = $("#revRightSide");
  if (prevBtn) prevBtn.addEventListener("click", () => renderReview(revIdx - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => renderReview(revIdx + 1));
  if (leftSide) leftSide.addEventListener("click", () => renderReview(revIdx - 1));
  if (rightSide) rightSide.addEventListener("click", () => renderReview(revIdx + 1));
  renderReview(0);

  /* ------------------------------------------------------------------------
     9. Section 9: FAQ Toggle & Single-Open Accordion
     ------------------------------------------------------------------------ */
  $$("#faqSeg button").forEach((btn) => {
    btn.addEventListener("click", () => showFaqTab(btn.dataset.t));
  });
  $$(".faq-grid").forEach((grid) => {
    const items = $$("details", grid);
    items.forEach((d) =>
      d.addEventListener("toggle", () => {
        if (d.open) items.forEach((o) => { if (o !== d) o.open = false; });
      })
    );
  });

  /* ------------------------------------------------------------------------
     10. Contact form modal (Nexgos iframes)
     ------------------------------------------------------------------------ */
  const formModal = $("#formModal");
  const formModalFrame = $("#formModalFrame");
  const formModalTitle = $("#formModalTitle");
  let modalReturnFocus = null;

  function openFormModal(tab) {
    const cfg = FORM_IFRAMES[tab];
    if (!cfg || !formModal || !formModalFrame) return;
    closeMenu();
    if (formModalTitle) {
      formModalTitle.textContent = tab === "hire" ? "I'm hiring" : "I'm looking for work";
    }
    formModalFrame.title = cfg.title;
    formModalFrame.src = cfg.src;
    formModal.hidden = false;
    formModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    const closeBtn = $(".form-modal__close", formModal);
    if (closeBtn) closeBtn.focus();
  }

  function closeFormModal() {
    if (!formModal) return;
    formModal.hidden = true;
    formModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (formModalFrame) formModalFrame.src = "about:blank";
    if (modalReturnFocus && modalReturnFocus.focus) {
      modalReturnFocus.focus();
      modalReturnFocus = null;
    }
  }

  function gotoForm(tab) {
    if (tab !== "hire" && tab !== "seek") return;
    modalReturnFocus = document.activeElement;
    openFormModal(tab);
  }

  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open-form], [data-goto]");
    if (!opener) return;
    const tab = opener.dataset.openForm || opener.dataset.goto;
    if (tab !== "hire" && tab !== "seek") return;
    e.preventDefault();
    gotoForm(tab);
  });

  if (formModal) {
    $$("[data-modal-close]", formModal).forEach((el) =>
      el.addEventListener("click", closeFormModal)
    );
    formModal.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeFormModal();
    });
  }

  const qp = new URLSearchParams(location.search);
  const formParam = qp.get("form");
  if (formParam === "hire" || formParam === "seek") {
    requestAnimationFrame(() => openFormModal(formParam));
  }

  /* ------------------------------------------------------------------------
     11. Smooth Scroll Reveals
     ------------------------------------------------------------------------ */
  const rvs = $$(".rv");
  if (reduce || !("IntersectionObserver" in window)) {
    rvs.forEach((el) => el.classList.add("in"));
  } else {
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            o.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );
    rvs.forEach((el) => obs.observe(el));
  }
})();
