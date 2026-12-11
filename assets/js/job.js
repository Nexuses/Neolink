/* NeoLink Services · job detail (job.html?id=...) */
(function(){
  "use strict";
  const {$, $$, SPECS, JOBS, esc} = NL;
  const root = $("#jd");
  const id = new URLSearchParams(location.search).get("id");
  /* opened without a job id (e.g. job.html on its own): go to the job board */
  if (!id){ location.replace("jobs.html"); return; }
  const job = JOBS.find(j => j.id === id);

  /* filled role, or a link to a role that no longer exists */
  if (!job || NL.isFilled(job)){
    document.title = (job ? job.title + " · filled" : "Role not found") + " · NeoLink Services";
    const open = NL.open();
    const alt = (job ? open.filter(j => j.spec === job.spec) : []).concat(open.slice().sort((a, b) => b.posted.localeCompare(a.posted))).filter((j, i, a) => a.indexOf(j) === i).slice(0, 3);
    root.innerHTML = `<section class="gone"><div class="wrap">
      <span class="eyebrow">${job ? "Position filled" : "Role unavailable"}</span>
      ${job ? `<p class="gone__role"><span class="filled">Filled</span>${esc(job.title)} · ${esc(job.location)} · ${esc(job.model)}</p>` : ""}
      <h1 style="margin-top:20px">This role has been filled or removed.</h1>
      <p class="lead">${job ? "We've found the right person for this one. Here are similar roles that are open now, or send your resume and we'll contact you when the next one comes in." : "It may have closed since the link was shared. Browse what's open now, or send your resume so we can contact you when something similar comes in."}</p>
      <div class="acts"><a class="btn btn-pri" href="jobs.html">Browse open jobs <svg class="i"><use href="#i-arrow"/></svg></a><a class="btn btn-ghost" href="contact.html?form=seek">Send your resume</a></div>
    </div></section>
    ${alt.length ? `<section class="sim"><div class="wrap"><div class="res__h"><h2>Open roles you might like</h2></div><div class="sim__g">${alt.map(j => { const q = NL.pay(j.pay); return `<article class="mini"><a href="${NL.jobUrl(j)}">${esc(j.title)}</a>
      <div class="job__m"><span><svg class="i"><use href="#i-pin"/></svg>${esc(j.location)}</span><span><svg class="i"><use href="#i-swap"/></svg>${esc(j.model)}</span></div>
      <div class="pay">${q.main} <small style="display:inline">${q.sub}</small></div></article>`; }).join("")}</div></div></section>` : ""}`;
    NL.spot(root);
    return;
  }

  const s = SPECS[job.spec], p = NL.pay(job.pay);
  const posted = new Date(job.posted + "T12:00:00");
  const fmtDate = d => d.toLocaleDateString("en-US", {month:"short", day:"numeric", year:"numeric"});
  document.title = `${job.title} · ${job.location} · NeoLink Services`;
  const md = $('meta[name="description"]'); if (md) md.setAttribute("content", job.summary);
  const list = (items, cls) => `<ul class="jd-list${cls ? " " + cls : ""}">${items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`;

  root.innerHTML = `
  <section class="jd-hero">
    <div class="jd-hero__img" aria-hidden="true"><img src="${NL.img(s.img, 1600)}" alt=""></div>
    <div class="wrap">
      <nav class="crumb rv" aria-label="Breadcrumb"><a href="index.html">Home</a><svg class="i"><use href="#i-chev"/></svg><a href="jobs.html">Jobs</a><svg class="i"><use href="#i-chev"/></svg><a href="jobs.html?spec=${job.spec}">${esc(s.label)}</a></nav>
      <h1 class="rv">${esc(job.title)}</h1>
      <div class="jd-pills rv">
        <span><svg class="i"><use href="#i-pin"/></svg>${esc(job.location)}</span>
        <span><svg class="i"><use href="#i-home"/></svg>${esc(job.setup)}</span>
        <span><svg class="i"><use href="#i-swap"/></svg>${esc(job.model)}</span>
        <span><svg class="i"><use href="#i-cash"/></svg>${p.main}${p.sub ? " " + p.sub.replace("per ", "/ ") : ""}</span>
      </div>
      <div class="jd-acts rv">
        <a class="btn btn-pri" href="#apply">Apply now <svg class="i"><use href="#i-arrow"/></svg></a>
        <button class="icon-btn" type="button" id="saveBtn" aria-pressed="false" aria-label="Save this role"><svg class="i"><use href="#i-bookmark"/></svg></button>
        <button class="icon-btn" type="button" id="shareBtn" aria-label="Share this role"><svg class="i"><use href="#i-share"/></svg><span class="copied" id="copied">Link copied</span></button>
        <span style="font-size:13.5px;color:var(--t3);margin-left:6px">${NL.ago(job.posted)} · Ref ${esc(job.ref)}</span>
      </div>
    </div>
  </section>

  <section class="jd"><div class="wrap">
    <p class="sample-note" data-sample-note ${NL.CONFIG.SAMPLE_DATA ? "" : "hidden"}><svg class="i"><use href="#i-info"/></svg><span>This is a <b>sample listing</b> showing how job pages work. Real NeoLink roles will replace it before launch.</span></p>
    <div class="jd__g">
      <article>
        <div class="jd-sec rv"><h2>About the role</h2><p>${esc(job.summary)}</p>
          <div class="client"><span class="ic"><svg class="i"><use href="#i-building"/></svg></span><div><p>${esc(job.client)}</p><small>NeoLink shares the employer's name with shortlisted candidates once you've spoken with a recruiter.</small></div></div></div>
        <div class="jd-sec rv"><h2>What you'll do</h2>${list(job.duties)}</div>
        <div class="jd-sec rv"><h2>What you'll bring</h2>${list(job.requirements, "check")}</div>
        ${job.nice && job.nice.length ? `<div class="jd-sec rv"><h2>Nice to have</h2>${list(job.nice)}</div>` : ""}
        ${job.perks && job.perks.length ? `<div class="jd-sec rv"><h2>What's on offer</h2>${list(job.perks, "check")}</div>` : ""}
        <div class="jd-sec rv"><h2>Skills</h2><div class="tags" style="margin-top:14px">${(job.skills || []).map(t => `<span style="font-size:13.5px;padding:6px 12px">${esc(t)}</span>`).join("")}</div></div>

        <div class="jd-sec apply rv" id="apply">
          <h2>Apply for this role</h2>
          <p style="margin-top:8px">Takes about two minutes. A recruiter reads every application and replies by email, whatever the outcome.</p>
          <div class="formcard" id="formBox">
            <div class="fbody">
              <form id="applyForm" novalidate>
                <input type="hidden" name="form_type" value="job_application">
                <input type="hidden" name="job_id" value="${esc(job.id)}">
                <input type="hidden" name="job_ref" value="${esc(job.ref)}">
                <input type="hidden" name="job_title" value="${esc(job.title)}">
                <div class="fgrid">
                  <div class="fld"><label for="a-first">First name <i>*</i></label><input id="a-first" name="first_name" autocomplete="given-name"><span class="err">Please add your first name.</span></div>
                  <div class="fld"><label for="a-last">Last name <i>*</i></label><input id="a-last" name="last_name" autocomplete="family-name"><span class="err">Please add your last name.</span></div>
                  <div class="fld"><label for="a-email">Email <i>*</i></label><input id="a-email" name="email" type="email" autocomplete="email"><span class="err">Please use a valid email.</span></div>
                  <div class="fld"><label for="a-phone">Phone <i>*</i></label><input id="a-phone" name="phone" type="tel" autocomplete="tel"><span class="err">Please add a phone number.</span></div>
                  <div class="fld"><label for="a-loc">Where you're based <i>*</i></label><input id="a-loc" name="location" autocomplete="address-level2" placeholder="e.g. Waukesha, WI"><span class="err">Please add your city.</span></div>
                  <div class="fld"><label for="a-auth">Authorized to work in the US? <i>*</i></label><select id="a-auth" name="work_authorization"><option value="">Select</option><option>Yes</option><option>Yes, but I will need sponsorship</option><option>No</option></select><span class="err">Please choose one.</span></div>
                  <div class="fld fld--full"><label for="a-li">LinkedIn profile</label><input id="a-li" name="linkedin" type="url" placeholder="https://linkedin.com/in/…"></div>
                  <div class="fld fld--full"><label for="a-file">Resume <i>*</i></label>
                    <div class="drop" id="drop"><span class="ic"><svg class="i"><use href="#i-file"/></svg></span><div><b id="dropName">Drop your resume here or browse</b><small id="dropHint">PDF or Word, up to 5 MB</small></div><input id="a-file" name="resume" type="file" accept=".pdf,.doc,.docx"></div>
                    <span class="err">Please attach your resume (PDF or Word, up to 5 MB).</span></div>
                  <div class="fld fld--full"><label for="a-msg">Anything you'd like us to know?</label><textarea id="a-msg" name="message" placeholder="Availability, pay expectations, or why this role interests you."></textarea></div>
                  <label class="consent"><input type="checkbox" name="consent" value="yes"><span>I agree that NeoLink Services may store my details and contact me about this and other suitable roles. See our <a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a>.</span></label>
                </div>
                <button class="btn btn-pri btn-submit" type="submit">Submit application <svg class="i"><use href="#i-arrow"/></svg></button>
              </form>
              <div class="fail" role="alert">Something went wrong sending your application. Please try again in a moment.</div>
              <p class="fine">We only share your resume with an employer after you've said yes.</p>
            </div>
            <div class="done" role="status">
              <span class="ic"><svg class="i"><use href="#i-check"/></svg></span>
              <h3>Application sent</h3>
              <p>Thanks for applying for ${esc(job.title)}. A recruiter will review it and reply by email.</p>
              <a class="btn btn-ghost btn-sm" href="jobs.html" style="margin-top:22px">Browse more roles</a>
            </div>
          </div>
        </div>
      </article>

      <aside>
        <div class="side-card rv">
          <div class="pay">${p.main}<small>${p.sub}</small></div>
          <ul class="facts">
            <li><span>Hiring model</span><b>${esc(job.model)}</b></li>
            <li><span>Work setup</span><b>${esc(job.setup)}</b></li>
            <li><span>Location</span><b>${esc(job.location)}</b></li>
            <li><span>Specialty</span><b>${esc(s.label)}</b></li>
            <li><span>Posted</span><b>${fmtDate(posted)}</b></li>
            <li><span>Reference</span><b>${esc(job.ref)}</b></li>
          </ul>
          <a class="btn btn-pri" href="#apply">Apply now <svg class="i"><use href="#i-arrow"/></svg></a>
          <a class="btn btn-ghost" href="jobs.html"><svg class="i" style="transform:none"><use href="#i-back"/></svg>All jobs</a>
          <p class="side-help">Not quite the right fit? <a href="contact.html?form=seek">Send your resume</a> and we'll contact you about similar roles.</p>
        </div>
      </aside>
    </div>
  </div></section>

  <section class="sim" id="similar"></section>`;

  /* similar roles: same specialty first, then newest others */
  const others = NL.open().filter(j => j.id !== job.id);
  const sim = others.filter(j => j.spec === job.spec).concat(others.filter(j => j.spec !== job.spec).sort((a, b) => b.posted.localeCompare(a.posted))).slice(0, 3);
  if (sim.length) $("#similar").innerHTML = `<div class="wrap"><div class="res__h"><h2>Similar roles</h2><a class="btn btn-ghost btn-sm" href="jobs.html">View all jobs <svg class="i"><use href="#i-arrow"/></svg></a></div>
    <div class="sim__g">${sim.map(j => { const q = NL.pay(j.pay); return `<article class="mini rv"><a href="${NL.jobUrl(j)}">${esc(j.title)}</a>
      <div class="job__m"><span><svg class="i"><use href="#i-pin"/></svg>${esc(j.location)}</span><span><svg class="i"><use href="#i-swap"/></svg>${esc(j.model)}</span></div>
      <div class="pay">${q.main} <small style="display:inline">${q.sub}</small></div></article>`; }).join("")}</div></div>`;

  /* save + share */
  const sb = $("#saveBtn");
  const syncSave = () => { const on = NL.saved.has(job.id); sb.setAttribute("aria-pressed", on); sb.setAttribute("aria-label", on ? "Remove from saved roles" : "Save this role"); };
  syncSave(); sb.addEventListener("click", () => { NL.saved.toggle(job.id); syncSave(); });
  const shb = $("#shareBtn"), tip = $("#copied");
  shb.addEventListener("click", async () => {
    const data = {title: job.title + " · NeoLink Services", text: job.title + " in " + job.location, url: location.href};
    if (navigator.share && !NL.fine){ try { await navigator.share(data); } catch(_) {} return; }
    try { await navigator.clipboard.writeText(location.href); tip.textContent = "Link copied"; }
    catch(_) { tip.textContent = "Copy the address bar link"; }
    tip.classList.add("on"); setTimeout(() => tip.classList.remove("on"), 1800);
  });

  /* apply form */
  const form = $("#applyForm"), box = $("#formBox");
  const dz = NL.dropzone($("#a-file"), $("#dropName"), $("#dropHint"), $("#drop"));
  NL.clearOnInput(form);
  form.addEventListener("submit", async e => {
    e.preventDefault(); box.classList.remove("is-failed");
    const ok = NL.validate(form, [["#a-first", NL.filled],["#a-last", NL.filled],["#a-email", NL.email],["#a-phone", NL.filled],["#a-loc", NL.filled],["#a-auth", NL.filled],["#a-file", () => dz.ok()]]);
    if (!ok) return;
    const btn = $(".btn-submit", form), label = btn.firstChild.textContent;
    btn.disabled = true; btn.firstChild.textContent = "Sending… ";
    const sent = await NL.post(form);
    btn.disabled = false; btn.firstChild.textContent = label;
    if (sent){ box.classList.add("is-sent"); box.scrollIntoView({behavior: NL.reduce ? "auto" : "smooth", block:"center"}); }
    else box.classList.add("is-failed");
  });

  /* structured data for Google for Jobs */
  const until = new Date(posted); until.setDate(until.getDate() + 60);
  const [city, region] = job.location.split(",").map(x => x.trim());
  const ld = {
    "@context":"https://schema.org/", "@type":"JobPosting",
    title: job.title,
    description: `<p>${esc(job.summary)}</p><p>${esc(job.client)}</p><h3>What you'll do</h3><ul>${job.duties.map(d => `<li>${esc(d)}</li>`).join("")}</ul><h3>What you'll bring</h3><ul>${job.requirements.map(d => `<li>${esc(d)}</li>`).join("")}</ul>`,
    identifier:{"@type":"PropertyValue", name:"NeoLink Services", value:job.ref},
    datePosted: job.posted, validThrough: until.toISOString().slice(0, 10) + "T23:59",
    employmentType: job.model === "Contract" ? "CONTRACTOR" : job.model === "Contract-to-hire" ? ["CONTRACTOR","FULL_TIME"] : "FULL_TIME",
    hiringOrganization:{"@type":"Organization", name:"NeoLink Services", sameAs:"https://www.linkedin.com/company/neolinkservices"},
    directApply:true
  };
  if (job.setup === "Remote"){ ld.jobLocationType = "TELECOMMUTE"; ld.applicantLocationRequirements = {"@type":"State", name: /wisconsin/i.test(job.location) ? "Wisconsin" : "United States"}; }
  else ld.jobLocation = {"@type":"Place", address:{"@type":"PostalAddress", addressLocality:city, addressRegion:region || "WI", addressCountry:"US"}};
  if (job.pay) ld.baseSalary = {"@type":"MonetaryAmount", currency:"USD", value:{"@type":"QuantitativeValue", minValue:job.pay.min, maxValue:job.pay.max, unitText:job.pay.unit}};
  const sc = document.createElement("script"); sc.type = "application/ld+json"; sc.textContent = JSON.stringify(ld); document.head.appendChild(sc);

  NL.reveal(root); NL.spot(root);
})();
