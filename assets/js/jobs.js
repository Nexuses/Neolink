/* NeoLink Services · job board (jobs.html) */
(function(){
  "use strict";
  const {$, $$, SPECS, JOBS, esc} = NL;
  const MODELS = ["Contract","Contract-to-hire","Direct hire"];
  const SETUPS = ["On-site","Hybrid","Remote"];
  const POSTED = [["","Any time"],["7","Past 7 days"],["30","Past 30 days"]];
  const S = {q:"", loc:"", spec:[], model:[], setup:[], posted:"", sort:"new", saved:false};

  /* ---------- state <-> URL ---------- */
  function readURL(){
    const p = new URLSearchParams(location.search);
    S.q = p.get("q") || ""; S.loc = p.get("loc") || "";
    ["spec","model","setup"].forEach(k => S[k] = (p.get(k) || "").split(",").filter(Boolean));
    S.posted = p.get("posted") || ""; S.sort = p.get("sort") || "new"; S.saved = p.get("saved") === "1";
  }
  function writeURL(){
    const p = new URLSearchParams();
    if (S.q) p.set("q", S.q); if (S.loc) p.set("loc", S.loc);
    ["spec","model","setup"].forEach(k => { if (S[k].length) p.set(k, S[k].join(",")); });
    if (S.posted) p.set("posted", S.posted); if (S.sort !== "new") p.set("sort", S.sort); if (S.saved) p.set("saved","1");
    const qs = p.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
  }

  /* ---------- matching ---------- */
  const hay = j => [j.title, j.summary, j.location, j.model, j.setup, SPECS[j.spec].label, ...(j.skills || [])].join(" ").toLowerCase();
  function match(j, skip){
    if (S.q){ const h = hay(j); if (!S.q.toLowerCase().split(/\s+/).filter(Boolean).every(w => h.includes(w))) return false; }
    if (S.loc){ if (S.loc === "Remote" ? j.setup !== "Remote" : j.location !== S.loc) return false; }
    if (skip !== "spec" && S.spec.length && !S.spec.includes(j.spec)) return false;
    if (skip !== "model" && S.model.length && !S.model.includes(j.model)) return false;
    if (skip !== "setup" && S.setup.length && !S.setup.includes(j.setup)) return false;
    if (skip !== "posted" && S.posted && NL.daysAgo(j.posted) > +S.posted) return false;
    if (S.saved && !NL.saved.has(j.id)) return false;
    return true;
  }
  const sorters = {
    new:(a, b) => b.posted.localeCompare(a.posted),
    pay:(a, b) => NL.payAnnual(b.pay) - NL.payAnnual(a.pay),
    az:(a, b) => a.title.localeCompare(b.title)
  };

  /* ---------- build filter controls ---------- */
  const groups = {
    spec: Object.entries(SPECS).map(([k, s]) => [k, s.label]),
    model: MODELS.map(m => [m, m]),
    setup: SETUPS.map(m => [m, m])
  };
  Object.entries(groups).forEach(([g, opts]) => {
    const box = $(`.fgroup[data-group="${g}"]`);
    opts.forEach(([v, label]) => box.insertAdjacentHTML("beforeend",
      `<label class="chk"><input type="checkbox" data-g="${g}" value="${esc(v)}"><span>${esc(label)}</span><em data-c="${g}:${esc(v)}">0</em></label>`));
  });
  const pbox = $('.fgroup[data-group="posted"]');
  POSTED.forEach(([v, label]) => pbox.insertAdjacentHTML("beforeend",
    `<label class="chk"><input type="radio" name="posted" data-g="posted" value="${v}"><span>${label}</span></label>`));

  const locs = [...new Set(JOBS.filter(j => j.setup !== "Remote").map(j => j.location))].sort();
  $("#loc").insertAdjacentHTML("beforeend", locs.map(l => `<option>${esc(l)}</option>`).join("") + (JOBS.some(j => j.setup === "Remote") ? `<option value="Remote">Remote</option>` : ""));
  $("#alertSpec").insertAdjacentHTML("beforeend", Object.values(SPECS).map(s => `<option>${esc(s.label)}</option>`).join(""));
  $("#quick").insertAdjacentHTML("beforeend", Object.entries(SPECS).map(([k, s]) => `<button type="button" data-spec="${k}"><svg class="i"><use href="#${s.icon}"/></svg>${esc(s.label)}</button>`).join(""));

  /* ---------- hero extras from data ---------- */
  const OPEN = NL.open();
  $("#heroCount").textContent = OPEN.length;
  const newest = OPEN.slice().sort(sorters.new)[0];
  if (newest){ $("#toastNew").textContent = "New: " + newest.title; $("#toastNewSub").textContent = newest.location + " · " + newest.model; }

  /* ---------- render ---------- */
  const list = $("#list");
  function card(j, i){
    const s = SPECS[j.spec], p = NL.pay(j.pay), saved = NL.saved.has(j.id), filled = NL.isFilled(j);
    const badge = filled ? '<span class="filled">Filled</span>' : NL.isNew(j.posted) ? '<span class="new">New</span>' : (j.hot ? '<span class="hot">Urgent</span>' : "");
    if (filled) return `<article class="job is-filled" style="animation-delay:${Math.min(i, 8) * 45}ms">
      <span class="job__ic ${j.spec}" aria-hidden="true"><svg class="i"><use href="#${s.icon}"/></svg></span>
      <div>
        <div class="job__t"><a href="${NL.jobUrl(j)}">${esc(j.title)}</a>${badge}</div>
        <div class="job__m"><span><svg class="i"><use href="#i-pin"/></svg>${esc(j.location)}</span><span><svg class="i"><use href="#i-home"/></svg>${esc(j.setup)}</span><span><svg class="i"><use href="#i-swap"/></svg>${esc(j.model)}</span></div>
        <p class="job__d">${esc(j.summary)}</p>
      </div>
      <div class="job__r"><div class="pay">Role filled<small>no longer accepting applications</small></div></div>
    </article>`;
    return `<article class="job" style="animation-delay:${Math.min(i, 8) * 45}ms">
      <span class="job__ic ${j.spec}" aria-hidden="true"><svg class="i"><use href="#${s.icon}"/></svg></span>
      <div>
        <div class="job__t"><a href="${NL.jobUrl(j)}">${esc(j.title)}</a>${badge}</div>
        <div class="job__m"><span><svg class="i"><use href="#i-pin"/></svg>${esc(j.location)}</span><span><svg class="i"><use href="#i-home"/></svg>${esc(j.setup)}</span><span><svg class="i"><use href="#i-swap"/></svg>${esc(j.model)}</span></div>
        <p class="job__d">${esc(j.summary)}</p>
        <div class="tags">${(j.skills || []).slice(0, 4).map(t => `<span>${esc(t)}</span>`).join("")}</div>
      </div>
      <div class="job__r">
        <div class="pay">${p.main}<small>${p.sub}</small></div>
        <span class="ago">${NL.ago(j.posted)}</span>
        <button class="save" type="button" data-save="${esc(j.id)}" aria-pressed="${saved}" aria-label="${saved ? "Remove from saved" : "Save"} ${esc(j.title)}"><svg class="i"><use href="#i-bookmark"/></svg></button>
      </div>
    </article>`;
  }
  function render(opts){
    const all = JOBS.filter(j => match(j));
    const res = all.filter(j => !NL.isFilled(j)).sort(sorters[S.sort] || sorters.new);
    const done = all.filter(NL.isFilled).sort(sorters.new);
    $("#resCount").innerHTML = `${res.length} open role${res.length === 1 ? "" : "s"} <span>${res.length === OPEN.length && !S.saved ? "right now" : "match your search"}</span>`;
    $("#showRes").textContent = `Show ${res.length} role${res.length === 1 ? "" : "s"}`;
    if (res.length) list.innerHTML = res.map(card).join("");
    else list.innerHTML = `<div class="empty"><span class="ic"><svg class="i"><use href="#${S.saved ? "i-bookmark" : "i-search"}"/></svg></span>
      <h3>${S.saved ? "No saved roles yet" : "No roles match that search"}</h3>
      <p>${S.saved ? "Tap the bookmark on any role to keep it here for later." : "Try fewer filters, or send your resume and we'll contact you when a matching role comes in."}</p>
      <div class="acts">${S.saved ? `<button class="btn btn-ghost btn-sm" type="button" data-act="unsave">See all roles</button>` : `<button class="btn btn-ghost btn-sm" type="button" data-act="clear">Clear filters</button><a class="btn btn-pri btn-sm" href="contact.html?form=seek">Send your resume</a>`}</div></div>`;
    if (done.length) list.insertAdjacentHTML("beforeend", `<p class="res-div"><span>Recently filled</span></p>` + done.map((j, i) => card(j, res.length + i)).join(""));
    // facet counts
    Object.keys(groups).forEach(g => $$(`[data-c^="${g}:"]`).forEach(em => {
      const v = em.dataset.c.slice(g.length + 1), n = JOBS.filter(j => !NL.isFilled(j) && match(j, g) && (g === "spec" ? j.spec : j[g]) === v).length;
      em.textContent = n; em.parentElement.classList.toggle("is-zero", n === 0);
    }));
    // controls reflect state
    $$(".chk input[type=checkbox]").forEach(c => c.checked = S[c.dataset.g].includes(c.value));
    $$('.chk input[type=radio]').forEach(r => r.checked = r.value === S.posted);
    $("#q").value = S.q; $("#loc").value = S.loc; $("#sort").value = S.sort;
    const sv = NL.saved.all().filter(id => JOBS.some(j => j.id === id)).length;
    $("#savedN").textContent = sv; $("#savedToggle").setAttribute("aria-pressed", S.saved);
    const nf = S.spec.length + S.model.length + S.setup.length + (S.posted ? 1 : 0);
    $("#fCount").textContent = nf ? ` (${nf})` : "";
    renderChips(); NL.spot(list); writeURL();
    if (opts && opts.scroll) $("#results").scrollIntoView({behavior: NL.reduce ? "auto" : "smooth"});
  }
  function renderChips(){
    const c = [];
    if (S.q) c.push(["q", "", `“${S.q}”`]);
    if (S.loc) c.push(["loc", "", S.loc]);
    S.spec.forEach(v => c.push(["spec", v, SPECS[v].label]));
    S.model.forEach(v => c.push(["model", v, v]));
    S.setup.forEach(v => c.push(["setup", v, v]));
    if (S.posted) c.push(["posted", "", POSTED.find(p => p[0] === S.posted)[1]]);
    $("#chips").innerHTML = c.map(([k, v, l]) => `<button class="fchip" type="button" data-k="${k}" data-v="${esc(v)}" aria-label="Remove filter ${esc(l)}">${esc(l)}<svg class="i"><use href="#i-x"/></svg></button>`).join("");
  }
  const clearAll = () => { Object.assign(S, {q:"", loc:"", spec:[], model:[], setup:[], posted:"", saved:false}); render(); };

  /* ---------- events ---------- */
  $$(".chk input[type=checkbox]").forEach(c => c.addEventListener("change", () => {
    const g = c.dataset.g; S[g] = c.checked ? [...new Set(S[g].concat(c.value))] : S[g].filter(v => v !== c.value); render();
  }));
  $$(".chk input[type=radio]").forEach(r => r.addEventListener("change", () => { S.posted = r.value; render(); }));
  $("#sort").addEventListener("change", e => { S.sort = e.target.value; render(); });
  $("#loc").addEventListener("change", e => { S.loc = e.target.value; render(); });
  let t; $("#q").addEventListener("input", e => { clearTimeout(t); t = setTimeout(() => { S.q = e.target.value.trim(); render(); }, 180); });
  $("#heroSearch").addEventListener("submit", e => { e.preventDefault(); S.q = $("#q").value.trim(); S.loc = $("#loc").value; render({scroll:true}); });
  $$("#quick button").forEach(b => b.addEventListener("click", () => { S.spec = [b.dataset.spec]; render({scroll:true}); }));
  $("#clearAll").addEventListener("click", clearAll);
  $("#chips").addEventListener("click", e => {
    const b = e.target.closest(".fchip"); if (!b) return;
    const k = b.dataset.k, v = b.dataset.v;
    if (Array.isArray(S[k])) S[k] = S[k].filter(x => x !== v); else S[k] = "";
    render();
  });
  $("#savedToggle").addEventListener("click", () => { S.saved = !S.saved; render(); });
  list.addEventListener("click", e => {
    const sv = e.target.closest("[data-save]");
    if (sv){
      const on = NL.saved.toggle(sv.dataset.save);
      sv.setAttribute("aria-pressed", on); sv.classList.remove("pop"); void sv.offsetWidth; sv.classList.add("pop");
      sv.setAttribute("aria-label", (on ? "Remove from saved " : "Save ") + sv.closest(".job").querySelector(".job__t a").textContent);
      if (S.saved) render(); else $("#savedN").textContent = NL.saved.all().filter(id => JOBS.some(j => j.id === id)).length;
      return;
    }
    const act = e.target.closest("[data-act]");
    if (act){ if (act.dataset.act === "unsave") { S.saved = false; render(); } else clearAll(); }
  });

  /* mobile drawer */
  const drawer = $("#filters"), scrim = $("#scrim");
  const openD = () => { drawer.classList.add("open"); scrim.classList.add("on"); document.body.style.overflow = "hidden"; $("#closeFilters").focus(); };
  const closeD = () => { drawer.classList.remove("open"); scrim.classList.remove("on"); document.body.style.overflow = ""; };
  $("#openFilters").addEventListener("click", openD);
  $("#closeFilters").addEventListener("click", closeD);
  $("#showRes").addEventListener("click", () => { closeD(); $("#results").scrollIntoView({behavior: NL.reduce ? "auto" : "smooth"}); });
  scrim.addEventListener("click", closeD);
  addEventListener("keydown", e => { if (e.key === "Escape" && drawer.classList.contains("open")) closeD(); });

  /* job alerts */
  const ab = $("#alertBox"), af = $("#alertForm");
  af.addEventListener("submit", async e => {
    e.preventDefault();
    if (!NL.email($("#alertEmail"))){ ab.classList.add("is-bad"); $("#alertEmail").focus(); return; }
    ab.classList.remove("is-bad");
    const ok = await NL.post(af);
    if (ok) ab.classList.add("is-done"); else { ab.classList.add("is-bad"); $(".bad", ab).textContent = "Something went wrong. Please try again."; }
  });
  $("#alertEmail").addEventListener("input", () => ab.classList.remove("is-bad"));

  readURL(); render(); NL.reveal();
})();
