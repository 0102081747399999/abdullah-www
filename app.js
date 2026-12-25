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
document.title = `${p.name} | CV`;
$("#navName").textContent = $("#footName").textContent = $("#heroName").textContent = p.name;
$("#heroRole").textContent = $("#vRole").textContent = p.role;
$("#heroSummary").textContent = p.summary;
$("#vAge").textContent = p.age; $("#vLocation").textContent = p.location; $("#vBio").textContent = p.bio;
$("#footContact").textContent = p.footer || "";
$("#year").textContent = new Date().getFullYear();
if (p.avatar) { const a = $("#heroAvatar"); a.src = p.avatar; a.hidden = false; }
if (p.cv) { const b = $("#cvBtn"); b.href = url(p.cv); b.hidden = false; }

// video
const yt = (p.video || "").match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
$("#videoBox").innerHTML = !p.video ? `<div class="ph">أضف رابط الفيديو في content.js</div>`
  : yt ? `<iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen></iframe>`
  : `<video src="${esc(p.video)}" controls preload="metadata"></video>`;

list("stats", C.stats, "stat", d => `<strong>${esc(d.value)}</strong><small>${esc(d.label)}</small>`);
list("about", C.about, "abt", d => `<h4>${esc(d.title)}</h4><p>${esc(d.text)}</p>`);
list("skills", C.skills, "skill", d => { const v = Math.min(100, Math.max(0, +d.level || 0));
  return `<div class="srow"><span>${esc(d.name)}</span><span class="muted">${v}%</span></div><div class="bar"><i style="width:${v}%"></i></div>`; });
const tl = d => `<span class="tag">${esc(d.period)}</span><h4>${esc(d.title)}</h4><div class="muted">${esc(d.company)}</div><p>${esc(d.text)}</p>`;
list("experience", C.experience, "tl", tl);
list("education", C.education, "tl", tl);
list("certificates", C.certificates, "cert", d => `${d.image ? `<div class="cthumb" data-zoom="${esc(d.image)}" title="اضغط للتكبير"><img loading="lazy" src="${esc(d.image)}" alt="${esc(d.title)}"></div>` : ""}
  <div class="cbody">${d.date ? `<span class="tag">${esc(d.date)}</span>` : ""}<h4>${esc(d.title)}</h4>
  <div class="cmeta muted">${esc(d.issuer)}${d.trainer ? ` · المدرب: ${esc(d.trainer)}` : ""}</div>
  ${d.text ? `<p>${esc(d.text)}</p>` : ""}</div>`);
list("projects", C.projects, "proj", d => `${d.image ? `<div class="pthumb" data-zoom="${esc(d.image)}"><img loading="lazy" src="${esc(d.image)}" alt=""></div>` : ""}
  <div class="pbody"><h4>${esc(d.title)}</h4><p>${esc(d.text)}</p>${d.link ? `<a class="btn sm" href="${esc(url(d.link))}" target="_blank" rel="noopener">فتح الرابط ↗</a>` : ""}</div>`);
list("worklinks", C.workLinks, "lnk", d => `<a href="${esc(url(d.link))}" target="_blank" rel="noopener"><span class="ico">🔗</span><span><strong>${esc(d.label)}</strong><small class="muted">${esc(d.text)}</small></span></a>`);
list("photos", C.gallery, "photo", d => `<div class="pimg" data-zoom="${esc(d.image)}"><img loading="lazy" src="${esc(d.image)}" alt="${esc(d.title)}"></div>
  <div class="pinfo">${d.date ? `<span class="tag">${esc(d.date)}</span>` : ""}<h4>${esc(d.title)}</h4><p>${esc(d.text)}</p></div>`);
list("contacts", C.contacts, "lnk", d => `<a href="${esc(url(d.link))}" target="_blank" rel="noopener"><span class="ico">✉️</span><span><strong>${esc(d.label)}</strong><small class="muted">${esc(d.link.replace(/^mailto:/, ""))}</small></span></a>`);

// lightbox
document.addEventListener("click", e => {
  const z = e.target.closest("[data-zoom]");
  if (z) { $("#lightbox img").src = z.dataset.zoom; $("#lightbox").hidden = false; }
  else if (e.target.closest("#lightbox")) $("#lightbox").hidden = true;
});
document.addEventListener("keydown", e => { if (e.key === "Escape") $("#lightbox").hidden = true; });
