import { content as C } from "./content.js";

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const url = u => /^(https?:|mailto:|tel:|images\/|files\/|videos\/|\.\/|\/)/i.test(u || "") ? u : (u ? "https://" + u : "#");
const list = (id, items, cls, fn) => {
  const box = $("#list-" + id);
  if (!box) return;
  const host = box.closest("section, [id]");
  if (!items || !items.length) { if (host) host.hidden = true; return; }
  box.innerHTML = items.map(d => `<div class="item ${cls}">${fn(d)}</div>`).join("");
};

const ICO_PHONE = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
const ICO_MAIL = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`;
const ICO_WA = `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.79 14.08c-.24.68-1.42 1.31-1.96 1.39-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .9 2.15.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.75 1.24 1.61 2 1.11.99 2.04 1.29 2.33 1.44.29.14.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.14.49.22.56.34.07.12.07.7-.17 1.38z"/></svg>`;
const ICO_LINK = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`;

const p = C.profile;
document.title = p.nameEn ? `${p.nameEn} | ${p.name}` : p.name;
$("#navName").textContent = $("#footName").textContent = $("#heroName").textContent = p.name;
const enEl = $("#heroNameEn"); if (enEl) { enEl.textContent = p.nameEn || p.name; enEl.hidden = !p.nameEn; }
$("#heroRole").textContent = $("#vRole").textContent = p.role;
$("#heroSummary").textContent = p.summary;
$("#vAge").textContent = p.age; $("#vLocation").textContent = p.location; $("#vBio").textContent = p.bio;
$("#footContact").textContent = p.footer || "";
$("#year").textContent = new Date().getFullYear();
if (p.avatar) { const a = $("#heroAvatar"); a.src = p.avatar; a.hidden = false; }
if (p.cv) { const b = $("#cvBtn"); b.href = url(p.cv); b.hidden = false; }

// hero media
const heroImg = p.heroImage;
const yt = (p.video || "").match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
$("#videoBox").innerHTML = heroImg
  ? `<img class="hero-img" data-zoom="${esc(heroImg)}" src="${esc(heroImg)}" alt="${esc(p.name)}">`
  : !p.video ? `<div class="ph">أضف الصورة في content.js</div>`
  : yt ? `<iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen></iframe>`
  : `<video src="${esc(p.video)}" controls muted preload="metadata"></video>`;

// whatsapp hero & floating link
const waSrc = (C.phoneNumbers || []).find(x => x.whatsapp)?.whatsapp || (C.contacts || []).find(x => /wa\.me/i.test(x.link))?.link;
if (waSrc) {
  const wf = $("#waFloat"); wf.href = url(waSrc); wf.hidden = false;
  const hw = $("#heroWaBtn"); if (hw) hw.href = url(waSrc);
} else {
  const hw = $("#heroWaBtn"); if (hw) hw.hidden = true;
}

list("stats", C.stats, "stat", d => `<strong>${esc(d.value)}</strong><span>${esc(d.label)}</span>`);
list("about", C.about, "abt", d => `<h4>${esc(d.title)}</h4><p>${esc(d.text)}</p>`);
list("skills", C.skills, "skill", d => {
  const v = Math.min(100, Math.max(0, +d.level || 0));
  return `<div class="srow"><span>${esc(d.name)}</span><b>${v}%</b></div><div class="bar"><i style="width:${v}%"></i></div>`;
});
const tl = d => `<div class="entry-meta">${esc(d.period)}</div><h4>${esc(d.title)}</h4><div class="entry-org">${esc(d.company)}</div><p>${esc(d.text)}</p>`;
list("experience", C.experience, "entry", tl);
list("education", C.education, "entry", tl);

list("certificates", C.certificates, "cert", d => {
  const land = d.orientation === "landscape";
  return `<div class="cthumb ${land ? "land" : "port"}" data-zoom="${esc(d.image)}" role="button" tabindex="0" aria-label="تكبير شهادة ${esc(d.title)}">
    <div class="cframe"><img loading="lazy" src="${esc(d.image)}" alt="${esc(d.title)}"></div>
  </div>
  <div class="cbody">
    <div class="cmeta-top">
      ${d.badge ? `<span class="cbadge">${esc(d.badge)}</span>` : ""}
      ${d.date ? `<span class="cdate">${esc(d.date)}</span>` : ""}
    </div>
    <h4>${esc(d.title)}</h4>
    ${d.text ? `<p>${esc(d.text)}</p>` : ""}
    <dl class="cinfo">
      <div><dt>الجهة المانحة</dt><dd>${esc(d.issuer)}</dd></div>
      ${d.trainer ? `<div><dt>المدرب</dt><dd>${esc(d.trainer)}</dd></div>` : ""}
    </dl>
    <button type="button" class="link-btn" data-zoom="${esc(d.image)}">عرض الشهادة بالحجم الكامل</button>
  </div>`;
});

const pb = $("#projectsBanner");
if (pb && C.projectsBanner) {
  pb.innerHTML = `<div class="pban-wrap" data-zoom="${esc(C.projectsBanner)}" role="button" tabindex="0" aria-label="تكبير ملخص المشاريع"><img loading="lazy" src="${esc(C.projectsBanner)}" alt="ملخص مشاريعي"></div>`;
  pb.hidden = false;
}

list("projects", C.projects, "proj", d => `${d.image ? `<div class="pthumb" data-zoom="${esc(d.image)}" role="button" tabindex="0" aria-label="تكبير صورة ${esc(d.title)}"><img loading="lazy" src="${esc(d.image)}" alt="${esc(d.title)}"></div>` : ""}
  <div class="pbody"><h4>${esc(d.title)}</h4><p>${esc(d.text)}</p>
  <div class="pactions">${d.link ? `<a class="btn sm primary" href="${esc(url(d.link))}" target="_blank" rel="noopener">زيارة المشروع</a>` : `<button type="button" class="link-btn" data-zoom="${esc(d.image)}">تكبير الصورة</button>`}</div></div>`);

list("photos", C.gallery, "photo", d => `<div class="pimg" data-zoom="${esc(d.image)}" role="button" tabindex="0" aria-label="تكبير ${esc(d.title)}"><img loading="lazy" src="${esc(d.image)}" alt="${esc(d.title)}"></div>
  <div class="pinfo">${d.date ? `<span class="ptag">${esc(d.date)}</span>` : ""}<h4>${esc(d.title)}</h4><p>${esc(d.text)}</p>
  <button type="button" class="link-btn" data-zoom="${esc(d.image)}">عرض بالحجم الكامل</button></div>`);

list("phones", C.phoneNumbers, "phone", d => `<div class="phone-head"><span class="ico-box">${ICO_PHONE}</span><div><span class="phone-label">${esc(d.label)}</span><strong class="phone-num" dir="ltr">${esc(d.number)}</strong></div></div>
  <div class="phone-actions">
    <a class="c-btn" href="${esc(url("tel:" + (d.tel || d.number)))}">اتصال</a>
    ${d.whatsapp ? `<a class="c-btn wa" href="${esc(url(d.whatsapp))}" target="_blank" rel="noopener">${ICO_WA}<span>واتساب</span></a>` : ""}
  </div>`);

list("contacts", C.contacts, "clink", d => {
  const isWa = /wa\.me|whatsapp/i.test(d.link);
  const isMail = /^mailto:/i.test(d.link);
  const ico = isWa ? ICO_WA : isMail ? ICO_MAIL : ICO_LINK;
  const sub = d.text || d.link.replace(/^mailto:/, "");
  return `<a href="${esc(url(d.link))}" target="_blank" rel="noopener"><span class="ico-box ${isWa ? "wa" : ""}">${ico}</span><div><strong>${esc(d.label)}</strong><span dir="ltr">${esc(sub)}</span></div></a>`;
});

// mobile menu
const menuBtn = $("#menuBtn"), mobileNav = $("#mobileNav");
if (menuBtn && mobileNav) {
  menuBtn.addEventListener("click", () => {
    const open = !mobileNav.hidden;
    mobileNav.hidden = open;
    menuBtn.setAttribute("aria-expanded", String(!open));
  });
  mobileNav.addEventListener("click", e => {
    if (e.target.closest("a")) { mobileNav.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); }
  });
}

// lightbox (click + keyboard)
const lb = $("#lightbox");
function openLb(src) {
  lb.querySelector("img").src = src;
  lb.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeLb() {
  lb.hidden = true;
  document.body.style.overflow = "";
}
document.addEventListener("click", e => {
  const z = e.target.closest("[data-zoom]");
  if (z && z.dataset.zoom) return openLb(z.dataset.zoom);
  if (e.target === lb || e.target.closest("#lbClose")) closeLb();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !lb.hidden) closeLb();
  if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-zoom]")) {
    e.preventDefault();
    openLb(e.target.dataset.zoom);
  }
});
