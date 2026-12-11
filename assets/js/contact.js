/* NeoLink Services · contact page */
(function(){
  "use strict";
  const {$, $$, SPECS, esc} = NL, C = NL.CONFIG;

  /* contact details from site.js (hidden until filled in) */
  const fill = {
    PHONE: (li, v) => { const a = $(".val", li); a.textContent = v; a.href = "tel:" + v.replace(/[^\d+]/g, ""); },
    EMAIL: (li, v) => { const a = $(".val", li); a.textContent = v; a.href = "mailto:" + v; },
    HOURS: (li, v) => { $(".val", li).textContent = v; }
  };
  let missing = 0;
  $$("#infoList [data-k]").forEach(li => { const v = (C[li.dataset.k] || "").trim(); if (v){ fill[li.dataset.k](li, v); li.hidden = false; } else missing++; });
  $("#infoNote").hidden = !(missing && C.SAMPLE_DATA);

  /* specialty dropdowns */
  $$("select[data-specs]").forEach(s => s.innerHTML = `<option value="">Select one</option>` + Object.values(SPECS).map(x => `<option>${esc(x.label)}</option>`).join("") + `<option>Other</option>`);

  /* tabs */
  const box = $("#formBox"), seg = $("#formSeg");
  function show(t, focus){
    $$("button", seg).forEach(b => b.setAttribute("aria-selected", b.dataset.t === t));
    $$(".fpane", box).forEach(p => p.hidden = p.dataset.pane !== t);
    $$(".route").forEach(r => r.classList.toggle("is-on", r.dataset.route === t));
    box.classList.remove("is-failed");
    if (focus) setTimeout(() => { const f = $(`.fpane[data-pane="${t}"] input:not([type=hidden])`, box); f && f.focus({preventScroll:true}); }, NL.reduce ? 0 : 650);
  }
  $$("button", seg).forEach(b => b.addEventListener("click", () => show(b.dataset.t)));
  $$(".route").forEach(r => r.addEventListener("click", () => {
    if (box.classList.contains("is-sent")) reset();
    show(r.dataset.route, true);
    $("#form").scrollIntoView({behavior: NL.reduce ? "auto" : "smooth"});
  }));
  const qp = new URLSearchParams(location.search).get("form");
  show(["hire","seek","general"].includes(qp) ? qp : "hire");
  if (qp) setTimeout(() => $("#form").scrollIntoView({behavior:"auto"}), 50);

  /* validation + submit */
  const dz = NL.dropzone($("#s-file"), $("#dropName"), $("#dropHint"), $("#drop"));
  const RULES = {
    fHire:[["#h-first",NL.filled],["#h-last",NL.filled],["#h-email",NL.email],["#h-co",NL.filled],["#h-loc",NL.filled],["#h-spec",NL.filled],["#h-msg",NL.filled]],
    fSeek:[["#s-first",NL.filled],["#s-last",NL.filled],["#s-email",NL.email],["#s-spec",NL.filled],["#s-loc",NL.filled],["#s-file",() => dz.ok()]],
    fGen:[["#g-first",NL.filled],["#g-last",NL.filled],["#g-email",NL.email],["#g-topic",NL.filled],["#g-msg",NL.filled]]
  };
  const DONE = {
    fHire:["Thanks, we've got your request","A recruiter will reply by email to set up a call about the role."],
    fSeek:["Thanks, your resume is in","A recruiter will review it and email you if there's a fit."],
    fGen:["Thanks for your message","We'll reply by email as soon as we can."]
  };
  function reset(){ $$(".fpane", box).forEach(f => f.reset()); $$(".is-bad", box).forEach(x => x.classList.remove("is-bad")); dz.reset(); box.classList.remove("is-sent","is-failed"); }
  $("#again").addEventListener("click", reset);
  $$(".fpane", box).forEach(form => {
    NL.clearOnInput(form);
    form.addEventListener("submit", async e => {
      e.preventDefault(); box.classList.remove("is-failed");
      if (!NL.validate(form, RULES[form.id])) return;
      const btn = $(".btn-submit", form), label = btn.firstChild.textContent;
      btn.disabled = true; btn.firstChild.textContent = "Sending… ";
      const ok = await NL.post(form);
      btn.disabled = false; btn.firstChild.textContent = label;
      if (ok){ $("#doneH").textContent = DONE[form.id][0]; $("#doneP").textContent = DONE[form.id][1]; box.classList.add("is-sent"); box.scrollIntoView({behavior: NL.reduce ? "auto" : "smooth", block:"center"}); }
      else box.classList.add("is-failed");
    });
  });

  /* quick answers: one open at a time */
  const ds = $$(".qa details"); ds.forEach(d => d.addEventListener("toggle", () => { if (d.open) ds.forEach(o => { if (o !== d) o.open = false; }); }));

  NL.reveal(); NL.spot();
})();
