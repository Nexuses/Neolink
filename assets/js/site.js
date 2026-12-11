/* =========================================================
   NeoLink Services · shared script for jobs.html and job.html
   ---------------------------------------------------------
   SETUP BEFORE LAUNCH
   1. FORM_ENDPOINT: paste a URL that accepts POST multipart
      form data (Formspree, Basin, Getform, HubSpot, your ATS
      or your own server). Until it's set, forms show the
      thank-you message but send nothing.
   2. Fill in PHONE, EMAIL and HOURS below for the Contact page.
   3. Set SAMPLE_DATA to false once real jobs are in
      jobs-data.js (it hides the "sample listings" notices).
      Also remove the robots "noindex" line in jobs.html and
      job.html so Google can list the jobs.
   ========================================================= */
window.NL = window.NL || {};
NL.CONFIG = {
  FORM_ENDPOINT: "",
  SAMPLE_DATA: true,
  /* Contact details shown on contact.html. Leave "" to hide a line. */
  PHONE: "",        // e.g. "(262) 555-0123"
  EMAIL: "",        // e.g. "hello@neolinkservices.com"
  HOURS: ""         // e.g. "Monday to Friday, 8:00 am – 5:00 pm CT"
};

(function(){
  "use strict";
  if (new URLSearchParams(location.search).get("embed") === "1") {
    document.documentElement.classList.add("is-embed");
  }
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  NL.$ = $; NL.$$ = $$;
  NL.reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  NL.fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const io = "IntersectionObserver" in window;

  /* ---------- specialties (labels match the home page form) ---------- */
  NL.SPECS = {
    tech:{label:"Technology",       icon:"i-code",    img:"1498050108023-c5249f4df085"},
    biz: {label:"Business systems", icon:"i-layers",  img:"1522071820081-009f0129c71c"},
    ops: {label:"Operations",       icon:"i-factory", img:"1586528116022-aeda1613c63d"},
    fin: {label:"Finance & admin",  icon:"i-calc",    img:"1454165804606-c3d57bc86b40"}
  };
  NL.img = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

  /* ---------- formatting ---------- */
  NL.esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  NL.pay = p => {
    if (!p) return {main:"Pay discussed on call", sub:""};
    const f = p.unit === "HOUR" ? v => "$" + v : v => "$" + Math.round(v / 1000) + "k";
    return {main: f(p.min) + " – " + f(p.max), sub: p.unit === "HOUR" ? "per hour" : "per year"};
  };
  NL.payAnnual = p => !p ? 0 : (p.unit === "HOUR" ? p.max * 2080 : p.max);
  NL.daysAgo = iso => Math.max(0, Math.floor((Date.now() - new Date(iso + "T12:00:00").getTime()) / 864e5));
  NL.ago = iso => { const d = NL.daysAgo(iso); return d === 0 ? "Posted today" : d === 1 ? "Posted yesterday" : d < 30 ? `Posted ${d} days ago` : "Posted over a month ago"; };
  NL.isNew = iso => NL.daysAgo(iso) <= 3;
  NL.jobUrl = j => "job.html?id=" + encodeURIComponent(j.id);
  NL.isFilled = j => j.status === "filled";
  NL.open = () => (NL.JOBS || []).filter(j => !NL.isFilled(j));

  /* ---------- saved jobs (this browser only) ---------- */
  const KEY = "nl_saved_jobs";
  NL.saved = {
    all(){ try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch(_) { return []; } },
    has(id){ return this.all().includes(id); },
    toggle(id){
      let a = this.all();
      a = a.includes(id) ? a.filter(x => x !== id) : a.concat(id);
      try { localStorage.setItem(KEY, JSON.stringify(a)); } catch(_) {}
      return a.includes(id);
    }
  };

  /* ---------- nav ---------- */
  const nav = $("#nav");
  if (nav){
    const onScroll = () => nav.classList.toggle("is-stuck", scrollY > 30);
    onScroll(); addEventListener("scroll", onScroll, {passive:true});
    const burger = $("#burger"), mnav = $("#mnav");
    if (burger && mnav){
      burger.addEventListener("click", () => { const o = mnav.classList.toggle("is-open"); burger.setAttribute("aria-expanded", o); $("use", burger).setAttribute("href", o ? "#i-x" : "#i-menu"); });
      $$("a", mnav).forEach(a => a.addEventListener("click", () => { mnav.classList.remove("is-open"); burger.setAttribute("aria-expanded","false"); $("use", burger).setAttribute("href","#i-menu"); }));
    }
  }
  /* ---------- nav dropdowns ---------- */
  (function(){
    const dds = Array.from(document.querySelectorAll("[data-dd]"));
    const shut = keep => dds.forEach(d => { if (d !== keep){ d.classList.remove("is-open"); d.querySelector(".dd__t").setAttribute("aria-expanded", "false"); } });
    dds.forEach(d => {
      const t = d.querySelector(".dd__t");
      t.addEventListener("click", () => { const o = !d.classList.contains("is-open"); shut(d); d.classList.toggle("is-open", o); t.setAttribute("aria-expanded", o); });
      d.addEventListener("keydown", e => { if (e.key === "Escape"){ shut(); t.focus(); } });
      d.addEventListener("focusout", e => { if (!d.contains(e.relatedTarget)){ d.classList.remove("is-open"); t.setAttribute("aria-expanded", "false"); } });
      d.querySelectorAll(".dd__p a").forEach(a => a.addEventListener("click", () => shut()));
    });
    document.addEventListener("click", e => { if (!e.target.closest("[data-dd]")) shut(); });
  })();
  const yr = $("#yr"); if (yr) yr.textContent = new Date().getFullYear();
  $$("[data-sample-note]").forEach(n => n.hidden = !NL.CONFIG.SAMPLE_DATA);

  /* ---------- reveal ---------- */
  NL.reveal = root => {
    const els = $$(".rv:not(.in)", root);
    if (NL.reduce || !io){ els.forEach(e => e.classList.add("in")); return; }
    const r = new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); o.unobserve(e.target); } }), {rootMargin:"0px 0px -6% 0px", threshold:.05});
    els.forEach(el => { const sib = Array.from(el.parentElement.children).filter(c => c.classList.contains("rv")); el.style.transitionDelay = Math.min(sib.indexOf(el), 5) * 80 + "ms"; r.observe(el); });
  };

  /* ---------- cursor spotlight ---------- */
  NL.spot = root => { if (!NL.fine) return; $$(".job,.card,.mini", root).forEach(c => c.addEventListener("pointermove", e => { const b = c.getBoundingClientRect(); c.style.setProperty("--mx", (e.clientX - b.left) + "px"); c.style.setProperty("--my", (e.clientY - b.top) + "px"); })); };

  /* ---------- forms ---------- */
  NL.post = async form => {
    if (!NL.CONFIG.FORM_ENDPOINT){
      console.warn("NeoLink form: FORM_ENDPOINT is empty in assets/js/site.js, so this submission was not sent anywhere.");
      return true;
    }
    try { const r = await fetch(NL.CONFIG.FORM_ENDPOINT, {method:"POST", body:new FormData(form), headers:{Accept:"application/json"}}); return r.ok; }
    catch(_) { return false; }
  };
  NL.filled = el => el.value.trim().length > 0;
  NL.email = el => /^\S+@\S+\.\S+$/.test(el.value.trim());

  /* resume drop zone: returns a validity checker */
  NL.dropzone = (input, nameEl, hintEl, zone) => {
    const OK = /\.(pdf|docx?)$/i, MAX = 5 * 1024 * 1024;
    const ok = () => input.files.length === 1 && OK.test(input.files[0].name) && input.files[0].size <= MAX;
    const show = () => {
      if (!input.files.length){ nameEl.textContent = "Drop your resume here or browse"; hintEl.textContent = "PDF or Word, up to 5 MB"; return; }
      const f = input.files[0]; nameEl.textContent = f.name;
      hintEl.textContent = (f.size / 1048576).toFixed(1) + " MB" + (ok() ? " · ready" : " · must be PDF or Word under 5 MB");
      input.closest(".fld").classList.toggle("is-bad", !ok());
    };
    input.addEventListener("change", show);
    ["dragenter","dragover"].forEach(e => zone.addEventListener(e, () => zone.classList.add("is-over")));
    ["dragleave","drop"].forEach(e => zone.addEventListener(e, () => zone.classList.remove("is-over")));
    return {ok, reset: show};
  };

  /* validate a list of [selector, test] pairs plus the consent box */
  NL.validate = (form, rules) => {
    let first = null;
    rules.forEach(([s, test]) => { const el = $(s, form), good = test(el); el.closest(".fld").classList.toggle("is-bad", !good); if (!good && !first) first = el; });
    const c = $(".consent input", form);
    if (c){ c.parentElement.classList.toggle("is-bad", !c.checked); if (!c.checked && !first) first = c; }
    if (first) first.focus();
    return !first;
  };
  NL.clearOnInput = form => {
    $$(".fld input, .fld select, .fld textarea", form).forEach(el => { if (el.type !== "file") el.addEventListener(el.tagName === "SELECT" ? "change" : "input", () => el.closest(".fld").classList.remove("is-bad")); });
    $$(".consent input", form).forEach(c => c.addEventListener("change", () => c.parentElement.classList.remove("is-bad")));
  };
})();
