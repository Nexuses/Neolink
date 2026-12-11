/* NeoLink Services · privacy and terms pages */
(function(){
  "use strict";
  const {$, $$} = NL;
  $$("[data-print]").forEach(b => b.addEventListener("click", () => window.print()));

  /* highlight the section being read */
  const links = $$(".lg__toc a"), heads = links.map(a => document.getElementById(a.hash.slice(1))).filter(Boolean);
  function spy(){
    const y = window.scrollY + 160; let cur = heads[0];
    heads.forEach(h => { if (h.getBoundingClientRect().top + window.scrollY <= y) cur = h; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = heads[heads.length - 1];
    links.forEach(a => a.classList.toggle("is-on", cur && a.hash === "#" + cur.id));
  }
  let raf = 0; window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; spy(); }); }, {passive:true});
  spy();
  NL.reveal(); NL.spot();
})();
