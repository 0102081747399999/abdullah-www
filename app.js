import { content as C } from "./content.js";

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const url = u => /^(https?:|mailto:|tel:|images\/|files\/|videos\/|\.\/|\/)/i.test(u || "") ? u : (u ? "https://" + u : "#");
const list = (id, items, cls, fn) => {
  const box = $("#list-" + id), sec = box.closest("section");
  if (!items || !items.length) { sec.hidden = true; return; }
  box.innerHTML = items.map(d => `<div class="card item ${cls}">${fn(d)}</div>`).join("");
};

const p = C.profile;
document.title = p.nameEn ? `${p.nameEn} | ${p.name} | CV` : `${p.name} | CV`;
$("#navName").textContent = $("#footName").textContent = $("#heroName").textContent = p.name;
const enEl = $("#heroNameEn"); if (enEl) { enEl.textContent = p.nameEn || p.name; enEl.hidden = !p.nameEn; }
$("#heroRole").textContent = $("#vRole").textContent = p.role;
$("#heroSummary").textContent = p.summary;
$("#vAge").textContent = p.age; $("#vLocation").textContent = p.location; $("#vBio").textContent = p.bio;
$("#footContact").textContent = p.footer || "";
$("#year").textContent = new Date().getFullYear();
if (p.avatar) { const a = $("#heroAvatar"); a.src = p.avatar; a.hidden = false; }
if (p.cv) { const b = $("#cvBtn"); b.href = url(p.cv); b.hidden = false; }

// hero image (no video / no music) or fallback video
const heroImg = p.heroImage;
const yt = (p.video || "").match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
$("#videoBox").innerHTML = heroImg
  ? `<img class="hero-img" data-zoom="${esc(heroImg)}" src="${esc(heroImg)}" alt="${esc(p.name)}" title="اضغط للتكبير">`
  : !p.video ? `<div class="ph">أضف الصورة في content.js</div>`
  : yt ? `<iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen></iframe>`
  : `<video src="${esc(p.video)}" controls muted preload="metadata"></video>`;

list("stats", C.stats, "stat", d => `<strong>${esc(d.value)}</strong><small>${esc(d.label)}</small>`);
list("about", C.about, "abt", d => `<h4>${esc(d.title)}</h4><p>${esc(d.text)}</p>`);
list("skills", C.skills, "skill", d => { const v = Math.min(100, Math.max(0, +d.level || 0));
  return `<div class="srow"><span>${esc(d.name)}</span><span class="muted">${v}%</span></div><div class="bar"><i style="width:${v}%"></i></div>`; });
const tl = d => `<span class="tag">${esc(d.period)}</span><h4>${esc(d.title)}</h4><div class="muted">${esc(d.company)}</div><p>${esc(d.text)}</p>`;
list("experience", C.experience, "tl", tl);
list("education", C.education, "tl", tl);
list("certificates", C.certificates, "cert", d => {
  const land = d.orientation === "landscape";
  return `<div class="cthumb ${land ? "land" : "port"}" data-zoom="${esc(d.image)}" title="اضغط للتكبير">
    <div class="cframe"><img loading="lazy" src="${esc(d.image)}" alt="${esc(d.title)}"></div>
    <span class="czoom-hint">🔍 اضغط للتكبير</span>
  </div>
  <div class="cbody">
    <div class="cbadges">
      ${d.badge ? `<span class="cbadge">${esc(d.badge)}</span>` : ""}
      ${d.date ? `<span class="cdate">${esc(d.date)}</span>` : ""}
    </div>
    <h4>${esc(d.title)}</h4>
    ${d.text ? `<p>${esc(d.text)}</p>` : ""}
    <div class="cmeta-grid">
      <div class="cchip"><small>الجهة المانحة</small><strong>${esc(d.issuer)}</strong></div>
      ${d.trainer ? `<div class="cchip"><small>المدرب</small><strong>${esc(d.trainer)}</strong></div>` : ""}
    </div>
    <button type="button" class="btn sm copen" data-zoom="${esc(d.image)}">عرض الشهادة بالحجم الكامل ↗</button>
  </div>`;
});
const pb = $("#projectsBanner");
if (pb && C.projectsBanner) {
  pb.innerHTML = `<div class="pban-wrap" data-zoom="${esc(C.projectsBanner)}" title="اضغط للتكبير"><img loading="lazy" src="${esc(C.projectsBanner)}" alt="ملخص مشاريعي"><span class="czoom-hint">🔍 اضغط للتكبير</span></div>`;
  pb.hidden = false;
}
list("projects", C.projects, "proj", d => `${d.image ? `<div class="pthumb" data-zoom="${esc(d.image)}"><img loading="lazy" src="${esc(d.image)}" alt=""></div>` : ""}
  <div class="pbody"><h4>${esc(d.title)}</h4><p>${esc(d.text)}</p>${d.link ? `<a class="btn sm" href="${esc(url(d.link))}" target="_blank" rel="noopener">فتح الرابط ↗</a>` : ""}</div>`);
list("worklinks", C.workLinks, "lnk", d => `<a href="${esc(url(d.link))}" target="_blank" rel="noopener"><span class="ico">🔗</span><span><strong>${esc(d.label)}</strong><small class="muted">${esc(d.text)}</small></span></a>`);
list("photos", C.gallery, "photo", d => `<div class="pimg" data-zoom="${esc(d.image)}" title="اضغط للتكبير"><div class="pframe"><img loading="lazy" src="${esc(d.image)}" alt="${esc(d.title)}"></div><span class="czoom-hint">🔍 اضغط للتكبير</span></div>
  <div class="pinfo">${d.date ? `<span class="tag">${esc(d.date)}</span>` : ""}<h4>${esc(d.title)}</h4><p>${esc(d.text)}</p>
  <button type="button" class="btn sm copen" data-zoom="${esc(d.image)}">عرض الصورة بالحجم الكامل ↗</button></div>`);
list("phones", C.phoneNumbers, "phone", d => `<div class="phone-top"><span class="ico">📞</span><div><small class="muted">${esc(d.label)}</small><strong class="phone-num" dir="ltr">${esc(d.number)}</strong></div></div>
  <div class="phone-btns">
    <a class="btn sm" href="${esc(url("tel:" + (d.tel || d.number)))}">اتصال الآن</a>
    ${d.whatsapp ? `<a class="btn sm wa-btn" href="${esc(url(d.whatsapp))}" target="_blank" rel="noopener">محادثة واتساب ↗</a>` : ""}
  </div>`);
list("contacts", C.contacts, "lnk", d => {
  const ico = /wa\.me|whatsapp/i.test(d.link) ? "💬" : /^mailto:/i.test(d.link) ? "✉️" : "🔗";
  const sub = d.text || d.link.replace(/^mailto:/, "");
  return `<a href="${esc(url(d.link))}" target="_blank" rel="noopener"><span class="ico">${ico}</span><span><strong>${esc(d.label)}</strong><small class="muted" dir="ltr">${esc(sub)}</small></span></a>`;
});
const waSrc = (C.phoneNumbers || []).find(x => x.whatsapp)?.whatsapp || (C.contacts || []).find(x => /wa\.me/i.test(x.link))?.link;
if (waSrc) { const w = $("#waFloat"); w.href = url(waSrc); w.hidden = false; }

// lightbox
document.addEventListener("click", e => {
  const z = e.target.closest("[data-zoom]");
  if (z) { $("#lightbox img").src = z.dataset.zoom; $("#lightbox").hidden = false; }
  else if (e.target.closest("#lightbox")) $("#lightbox").hidden = true;
});
document.addEventListener("keydown", e => { if (e.key === "Escape") $("#lightbox").hidden = true; });
