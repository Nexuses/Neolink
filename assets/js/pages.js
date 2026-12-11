/* NeoLink Services · employers, job seekers, specialty and industry pages.
   Each feature only runs if its markup is on the page. */
(function(){
  "use strict";
  const {$, $$, SPECS, esc} = NL;
  const OPEN = NL.open ? NL.open() : [];

  /* ---------- live job counts and lists (sample data until launch) ---------- */
  $$("[data-jobcount]").forEach(el => {
    const k = el.dataset.jobcount;
    el.textContent = k === "all" ? OPEN.length : OPEN.filter(j => j.spec === k).length;
  });
  const byNew = (a, b) => new Date(b.posted) - new Date(a.posted);
  $$("[data-jobs]").forEach(box => {
    const k = box.dataset.jobs, lim = +box.dataset.limit || 4;
    const list = OPEN.filter(j => k === "all" || j.spec === k).sort(byNew).slice(0, lim);
    if (!list.length){
      box.innerHTML = `<div class="mini-empty card"><p>No open roles in this area right now. Send your resume and we'll contact you when one comes in.</p><a class="btn btn-ghost btn-sm" href="job-seekers.html#resume">Send your resume</a></div>`;
      return;
    }
    box.innerHTML = list.map(j => {
      const s = SPECS[j.spec], p = NL.pay(j.pay);
      return `<a class="mj card rv" href="${NL.jobUrl(j)}">
        <span class="job__ic ${j.spec}" aria-hidden="true"><svg class="i"><use href="#${s.icon}"/></svg></span>
        <div class="mj__b"><b>${esc(j.title)}</b>${NL.isNew(j.posted) ? '<span class="new">New</span>' : ""}
          <small><span>${esc(j.location)}</span><span>${esc(j.setup)}</span><span>${esc(j.model)}</span></small></div>
        <div class="mj__p">${p.main}<small>${p.sub}</small></div>
        <svg class="i mj__a"><use href="#i-arrow"/></svg></a>`;
    }).join("");
  });

  /* ---------- forms ---------- */
  $$("select[data-specs]").forEach(s => {
    s.innerHTML = `<option value="">Select one</option>` + Object.values(SPECS).map(x => `<option>${esc(x.label)}</option>`).join("") + `<option>Other</option>`;
    if (s.dataset.preset) s.value = s.dataset.preset;
  });
  $$("[data-formcard]").forEach(card => {
    const form = $("form", card), file = $("input[type=file]", form);
    const dz = file ? NL.dropzone(file, $(".dz-name", form), $(".dz-hint", form), $(".drop", form)) : null;
    const rules = $$("[data-req]", form).map(el => ["#" + el.id, el.dataset.req === "email" ? NL.email : el.dataset.req === "file" ? () => dz.ok() : NL.filled]);
    const reset = () => {
      const keep = $$("select[data-preset]", form).map(s => [s, s.dataset.preset]);
      form.reset(); keep.forEach(([s, v]) => s.value = v);
      $$(".is-bad", card).forEach(x => x.classList.remove("is-bad"));
      if (dz) dz.reset(); card.classList.remove("is-sent", "is-failed");
    };
    NL.clearOnInput(form);
    $("[data-again]", card).addEventListener("click", reset);
    form.addEventListener("submit", async e => {
      e.preventDefault(); card.classList.remove("is-failed");
      if (!NL.validate(form, rules)) return;
      const btn = $(".btn-submit", form), label = btn.firstChild.textContent;
      btn.disabled = true; btn.firstChild.textContent = "Sending… ";
      const ok = await NL.post(form);
      btn.disabled = false; btn.firstChild.textContent = label;
      if (ok){
        $("[data-done-title]", card).textContent = form.dataset.doneH; $("[data-done-text]", card).textContent = form.dataset.doneP;
        card.classList.add("is-sent"); card.scrollIntoView({behavior: NL.reduce ? "auto" : "smooth", block:"center"});
      } else card.classList.add("is-failed");
    });
  });

  /* buttons that prefill the request form, then scroll to it */
  const rf = $("#rForm");
  function prefill(model, spec, msg){
    if (!rf) return;
    const card = rf.closest("[data-formcard]"); if (card.classList.contains("is-sent")) $("[data-again]", card).click();
    if (model) $("#r-model").value = model;
    if (spec) $("#r-spec").value = spec;
    if (msg){ const m = $("#r-msg"); if (!m.value.includes(msg)) m.value = msg + "\n" + m.value; }
    setTimeout(() => $("#r-first").focus({preventScroll:true}), NL.reduce ? 0 : 700);
  }
  $$("[data-fill-model],[data-fill-msg]").forEach(b => b.addEventListener("click", () => prefill(b.dataset.fillModel, b.dataset.fillSpec, b.dataset.fillMsg)));

  /* ---------- hiring-model quiz ---------- */
  const quiz = $("#quiz"), qt = $("#quizToggle");
  if (quiz && qt){
    const answers = {}, NAMES = {contract:"Contract staffing", c2h:"Contract-to-hire", direct:"Direct hire"};
    qt.addEventListener("click", () => { const o = quiz.classList.toggle("open"); qt.setAttribute("aria-expanded", o); qt.textContent = o ? "Hide the questions" : "Not sure which? Answer 3 questions"; });
    const score = () => {
      const s = {contract:0, c2h:0, direct:0};
      if (answers.dur === "short") s.contract += 4;
      if (answers.dur === "long"){ s.c2h += 2; s.contract += 2; }
      if (answers.dur === "perm"){ s.direct += 3; s.c2h += 2; }
      if (answers.try === "yes"){ s.c2h += 3; s.contract += 1; }
      if (answers.try === "maybe"){ s.c2h += 2; s.direct += 1; }
      if (answers.try === "no"){ s.direct += 2; s.contract += 1; }
      if (answers.start === "asap"){ s.contract += 1; s.c2h += 1; }
      if (answers.start === "flex") s.direct += 1;
      return Object.entries(s).sort((a, b) => b[1] - a[1])[0][0];
    };
    $$(".q", quiz).forEach(q => $$("button", q).forEach(b => b.addEventListener("click", () => {
      $$("button", q).forEach(x => x.setAttribute("aria-pressed", x === b)); answers[q.dataset.q] = b.dataset.v;
      const n = Object.keys(answers).length, res = $("#qres");
      if (n < 3){ res.textContent = `${3 - n} more answer${3 - n === 1 ? "" : "s"} to go.`; return; }
      const k = score();
      $$(".tier").forEach(t => t.classList.toggle("is-pick", t.dataset.model === k));
      $$(".cmp [data-col]").forEach(c => c.classList.toggle("is-pick", c.dataset.col === k));
      res.innerHTML = `Your best fit: <b>${NAMES[k]}</b>. It's highlighted below.`;
    })));
  }
  /* comparison table: hover a column */
  $$(".cmp td,.cmp thead th[data-col]").forEach(c => {
    const col = c.dataset.col, all = $$(`.cmp [data-col="${col}"]`);
    c.addEventListener("pointerenter", () => all.forEach(x => x.classList.add("is-hover")));
    c.addEventListener("pointerleave", () => all.forEach(x => x.classList.remove("is-hover")));
  });

  /* ---------- tabs ---------- */
  $$("[data-tabs]").forEach(t => {
    const btns = $$('[role="tab"]', t);
    btns.forEach(b => b.addEventListener("click", () => {
      btns.forEach(x => x.setAttribute("aria-selected", x === b));
      $$("[data-pane]", t).forEach(p => { p.hidden = p.dataset.pane !== b.dataset.t; if (!p.hidden) $$(".rv", p).forEach(r => r.classList.add("in")); });
    }));
  });

  /* ---------- resume checklist (ticks kept in this browser only) ---------- */
  const chk = $("[data-check]");
  if (chk){
    const KEY = "nl_resume_check", boxes = $$("input[data-chk]", chk), total = boxes.length;
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch(_) {}
    boxes.forEach(b => b.checked = saved.includes(+b.dataset.chk));
    const ring = $(".ring__v", chk), C = 2 * Math.PI * 19;
    ring.style.strokeDasharray = C;
    const upd = () => {
      const on = boxes.filter(b => b.checked), n = on.length;
      $("[data-chk-n]", chk).textContent = n;
      ring.style.strokeDashoffset = C * (1 - n / total);
      chk.classList.toggle("is-done", n === total);
      $("[data-chk-h]", chk).textContent = n === total ? "Your resume is ready to send" : n ? `${n} of ${total} covered` : "Check your resume against the list";
      $("[data-chk-p]", chk).textContent = n === total ? "Nice work. Send it over and a recruiter will take a look." : n ? `${total - n} to go. Small fixes make a big difference to how quickly a recruiter can see your fit.` : "Tick each point your resume already covers. Your ticks are saved in this browser only.";
      try { localStorage.setItem(KEY, JSON.stringify(on.map(b => +b.dataset.chk))); } catch(_) {}
    };
    boxes.forEach(b => b.addEventListener("change", upd));
    $("[data-chk-reset]", chk).addEventListener("click", () => { boxes.forEach(b => b.checked = false); upd(); });
    upd();
  }

  /* ---------- FAQ: one open at a time ---------- */
  $$("[data-acc]").forEach(g => { const ds = $$("details", g); ds.forEach(d => d.addEventListener("toggle", () => { if (d.open) ds.forEach(o => { if (o !== d) o.open = false; }); })); });

  /* ---------- industries: highlight the section in view ---------- */
  const spy = $("[data-spy]");
  if (spy){
    const links = $$("a", spy), secs = links.map(a => $(a.getAttribute("href"))).filter(Boolean);
    let raf = 0, last = null;
    const run = () => {
      raf = 0; const y = scrollY + 200; let cur = null;
      secs.forEach(s => { if (s.offsetTop <= y) cur = s; });
      if (cur === last) return; last = cur;
      links.forEach(a => {
        const on = !!cur && a.getAttribute("href") === "#" + cur.id; a.classList.toggle("is-on", on);
        if (on && spy.scrollWidth > spy.clientWidth) spy.scrollTo({left: a.offsetLeft - 24, behavior: NL.reduce ? "auto" : "smooth"});
      });
    };
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(run); }, {passive:true}); run();
  }

  NL.reveal(); NL.spot();
})();
