/* NeoLink Services · about page */
(function(){
  "use strict";
  const {$, $$, esc} = NL;
  const io = "IntersectionObserver" in window;

  /* team */
  const team = NL.TEAM || [], wrap = $("#teamSec");
  if (!team.length) wrap.remove();
  else {
    $("#teamNote").hidden = !team.some(t => t.sample);
    $("#team").innerHTML = team.map(t => {
      const ini = t.sample ? '<svg class="i" style="width:42px;height:42px;stroke-width:1.4"><use href="#i-user"/></svg>' : esc(t.name.split(/\s+/).map(w => w[0]).slice(0, 2).join(""));
      return `<article class="card tm rv${t.sample ? " is-sample" : ""}">
        <div class="tm__av">${t.photo ? `<img src="${esc(t.photo)}" alt="${esc(t.name)}" loading="lazy">` : ini}</div>
        <h3>${esc(t.name)}</h3><span class="role">${esc(t.role)}</span><p>${esc(t.bio)}</p>
        ${t.linkedin ? `<a class="tm__li" href="${esc(t.linkedin)}" target="_blank" rel="noopener"><svg class="i"><use href="#i-linkedin"/></svg>LinkedIn</a>` : ""}
      </article>`;
    }).join("");
  }

  /* timeline lights up as you scroll */
  const tl = $("#tl"), items = $$(".tl__i", tl), line = $(".tl__line i", tl);
  function tick(){
    const r = tl.getBoundingClientRect(), vh = innerHeight;
    const p = NL.reduce ? 1 : Math.min(Math.max((vh * .8 - r.top) / (r.height + vh * .2), 0), 1);
    line.style.setProperty("--p", p.toFixed(3));
    items.forEach((it, i) => it.classList.toggle("on", NL.reduce || p >= i / (items.length - 1) - .02));
  }
  tick(); addEventListener("scroll", tick, {passive:true}); addEventListener("resize", tick);

  /* numbers count up */
  const counters = $$("[data-count]");
  if (!NL.reduce && io){
    const o = new IntersectionObserver((es, ob) => es.forEach(e => {
      if (!e.isIntersecting) return; ob.unobserve(e.target);
      const el = e.target, to = +el.dataset.count, from = +(el.dataset.from || 0), t0 = performance.now();
      const step = n => { const k = Math.min((n - t0) / 1300, 1); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))) + (el.dataset.suffix || ""); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), {threshold:.6});
    counters.forEach(c => { c.textContent = (c.dataset.from || 0) + (c.dataset.suffix || ""); o.observe(c); });
  }
  const yrs = $("#yrsCount"); if (yrs){ const y = new Date().getFullYear() - 2014; yrs.dataset.count = y; if (NL.reduce || !io) yrs.textContent = y + "+"; }

  NL.reveal(); NL.spot();
})();
