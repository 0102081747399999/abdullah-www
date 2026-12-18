import { auth, db, storage, provider, OWNER_EMAIL } from "./firebase-config.js";
import { signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { doc, getDoc, setDoc, collection, addDoc, updateDoc, deleteDoc, getDocs, query, orderBy, writeBatch }
  from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
import { ref, uploadBytesResumable, getDownloadURL, deleteObject }
  from "https://www.gstatic.com/firebasejs/11.0.2/firebase-storage.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const profileRef = doc(db, "site", "profile");

/* ---------- i18n ---------- */
const T = {
  ar: { navVideo:"الفيديو", navAbout:"نبذة عني", navGallery:"المعرض", adminActive:"وضع الأدمن", logout:"خروج",
    secSkills:"المهارات", secExperience:"الخبرات العملية", secEducation:"التعليم والكورسات", secProjects:"أعمالي ومشاريعي",
    secWorkLinks:"روابط شغلي", secContact:"تواصل معي", secPrivate:"صور خاصة", onlyYou:"(تظهر لك أنت فقط)",
    editVideo:"تغيير الفيديو", age:"العمر", location:"العنوان", role:"الوظيفة", bio:"نبذة تفصيلية",
    addPhoto:"إضافة صورة جديدة", addStat:"إضافة رقم/إنجاز", addAbout:"إضافة نبذة جديدة عني", addSkill:"إضافة مهارة",
    addExp:"إضافة خبرة", addEdu:"إضافة تعليم / كورس", addProject:"إضافة عمل / مشروع", addLink:"إضافة رابط",
    addContact:"إضافة وسيلة تواصل", addPrivate:"إضافة صورة خاصة", downloadCv:"تحميل السيرة الذاتية",
    ownerLogin:"دخول المالك", authOnly:"للمالك المصرّح له فقط", cancel:"إلغاء", save:"حفظ",
    name:"الاسم الكامل", summary:"ملخص قصير", contact:"بيانات في الفوتر", cvUrl:"رابط ملف CV (PDF)", avatar:"صورتك الشخصية",
    videoUrl:"رابط الفيديو (YouTube أو mp4)", videoFile:"أو ارفع ملف فيديو",
    title:"العنوان", date:"التاريخ / وسم", desc:"الوصف / القصة", photo:"الصورة", text:"النص",
    value:"الرقم (مثال: +5)", label:"الوصف (مثال: سنوات خبرة)", skillName:"اسم المهارة", level:"المستوى (0-100)",
    company:"الشركة / الجهة", period:"الفترة (مثال: 2020 - 2023)", link:"الرابط (https://...)", linkLabel:"اسم الرابط", image:"صورة (اختياري)",
    editHero:"تعديل البيانات الأساسية", editField:"تعديل", add:"إضافة", edit:"تعديل", noVideo:"لم يتم إضافة فيديو بعد",
    confirmDel:"متأكد من الحذف؟", saved:"تم الحفظ ✓", notOwner:"هذا الحساب غير مصرّح له", needPhoto:"اختر صورة",
    open:"فتح الرابط ↗" },
  en: { navVideo:"Intro", navAbout:"About", navGallery:"Gallery", adminActive:"Admin Mode", logout:"Logout",
    secSkills:"Skills", secExperience:"Experience", secEducation:"Education & Courses", secProjects:"Projects & Work",
    secWorkLinks:"Work Links", secContact:"Contact", secPrivate:"Private photos", onlyYou:"(visible only to you)",
    editVideo:"Change video", age:"Age", location:"Location", role:"Role", bio:"Extended bio",
    addPhoto:"Add new photo", addStat:"Add stat", addAbout:"Add about card", addSkill:"Add skill",
    addExp:"Add experience", addEdu:"Add education / course", addProject:"Add project", addLink:"Add link",
    addContact:"Add contact", addPrivate:"Add private photo", downloadCv:"Download CV",
    ownerLogin:"Owner Login", authOnly:"Authorized owner only", cancel:"Cancel", save:"Save",
    name:"Full name", summary:"Short summary", contact:"Footer info", cvUrl:"CV file link (PDF)", avatar:"Profile photo",
    videoUrl:"Video URL (YouTube or mp4)", videoFile:"Or upload a video file",
    title:"Title", date:"Date / Tag", desc:"Description / Story", photo:"Photo", text:"Text",
    value:"Number (e.g. +5)", label:"Label (e.g. years of experience)", skillName:"Skill name", level:"Level (0-100)",
    company:"Company / Organization", period:"Period (e.g. 2020 - 2023)", link:"Link (https://...)", linkLabel:"Link name", image:"Image (optional)",
    editHero:"Edit main info", editField:"Edit", add:"Add", edit:"Edit", noVideo:"No video added yet",
    confirmDel:"Delete this item?", saved:"Saved ✓", notOwner:"This account is not authorized", needPhoto:"Choose a photo",
    open:"Open link ↗" }
};
let lang = localStorage.getItem("lang") || "ar";
const t = k => T[lang][k] || k;
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("#langBtn").textContent = lang === "ar" ? "EN" : "عربي";
  $$("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
  render();
}
$("#langBtn").onclick = () => { lang = lang === "ar" ? "en" : "ar"; localStorage.setItem("lang", lang); applyLang(); };

/* ---------- helpers ---------- */
let profile = {}, isAdmin = false;
const data = {};
const toast = m => { const e = $("#toast"); e.textContent = m; e.classList.add("show"); setTimeout(() => e.classList.remove("show"), 2200); };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const safeUrl = u => /^https?:\/\//i.test(u || "") ? u : (u ? "https://" + u : "#");

/* ---------- collections config ---------- */
const FILE = (req, l = "photo") => ({ n: "file", l, type: "file", accept: "image/*", req });
const COLS = {
  stats:   { f: [{ n:"value", l:"value" }, { n:"label", l:"label" }], cls:"stat",
    card: d => `<strong>${esc(d.value)}</strong><small>${esc(d.label)}</small>` },
  about:   { f: [{ n:"title", l:"title" }, { n:"text", l:"text", type:"textarea" }], cls:"abt",
    card: d => `<h4>${esc(d.title)}</h4><p>${esc(d.text)}</p>` },
  skills:  { f: [{ n:"name", l:"skillName" }, { n:"level", l:"level", type:"number" }], cls:"skill",
    card: d => { const v = Math.min(100, Math.max(0, +d.level || 0));
      return `<div class="srow"><span>${esc(d.name)}</span><span class="muted">${v}%</span></div><div class="bar"><i style="width:${v}%"></i></div>`; } },
  experience: { f: [{ n:"title", l:"title" }, { n:"company", l:"company" }, { n:"period", l:"period" }, { n:"text", l:"desc", type:"textarea" }], cls:"tl",
    card: d => `<span class="tag">${esc(d.period)}</span><h4>${esc(d.title)}</h4><div class="muted">${esc(d.company)}</div><p>${esc(d.text)}</p>` },
  education:  { f: [{ n:"title", l:"title" }, { n:"company", l:"company" }, { n:"period", l:"period" }, { n:"text", l:"desc", type:"textarea" }], cls:"tl",
    card: d => `<span class="tag">${esc(d.period)}</span><h4>${esc(d.title)}</h4><div class="muted">${esc(d.company)}</div><p>${esc(d.text)}</p>` },
  projects: { f: [{ n:"title", l:"title" }, { n:"text", l:"desc", type:"textarea" }, { n:"link", l:"link" }, FILE(false, "image")], cls:"proj",
    card: d => `${d.url ? `<div class="pthumb" data-zoom="${esc(d.url)}"><img loading="lazy" src="${esc(d.url)}" alt=""></div>` : ""}
      <div class="pbody"><h4>${esc(d.title)}</h4><p>${esc(d.text)}</p>
      ${d.link ? `<a class="btn sm" href="${esc(safeUrl(d.link))}" target="_blank" rel="noopener">${t("open")}</a>` : ""}</div>` },
  worklinks: { f: [{ n:"label", l:"linkLabel" }, { n:"link", l:"link" }, { n:"text", l:"desc", type:"textarea" }], cls:"lnk",
    card: d => `<a href="${esc(safeUrl(d.link))}" target="_blank" rel="noopener"><span class="ico">🔗</span><span><strong>${esc(d.label)}</strong><small class="muted">${esc(d.text)}</small></span></a>` },
  contacts: { f: [{ n:"label", l:"linkLabel" }, { n:"link", l:"link" }], cls:"lnk",
    card: d => `<a href="${esc(/^(mailto:|tel:)/i.test(d.link) ? d.link : safeUrl(d.link))}" target="_blank" rel="noopener"><span class="ico">✉️</span><span><strong>${esc(d.label)}</strong><small class="muted">${esc(d.link)}</small></span></a>` },
  photos: { f: [{ n:"title", l:"title" }, { n:"date", l:"date" }, { n:"text", l:"desc", type:"textarea" }, FILE(true)], cls:"photo",
    card: d => photoCard(d) },
  private: { coll:"private_photos", folder:"private", f: [{ n:"title", l:"title" }, { n:"date", l:"date" }, { n:"text", l:"desc", type:"textarea" }, FILE(true)], cls:"photo",
    card: d => photoCard(d) }
};
function photoCard(d) {
  return `<div class="pimg" data-zoom="${esc(d.url)}"><img loading="lazy" src="${esc(d.url)}" alt="${esc(d.title)}"></div>
    <div class="pinfo">${d.date ? `<span class="tag">${esc(d.date)}</span>` : ""}<h4>${esc(d.title)}</h4><p>${esc(d.text)}</p></div>`;
}
const collName = c => COLS[c].coll || c;
Object.keys(COLS).forEach(c => data[c] = []);

/* ---------- load & render ---------- */
async function loadCol(c) {
  const snap = await getDocs(query(collection(db, collName(c)), orderBy("order")));
  data[c] = snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
async function loadAll() {
  try {
    const p = await getDoc(profileRef);
    profile = p.exists() ? p.data() : {};
    await Promise.all(Object.keys(COLS).filter(c => c !== "private").map(c => loadCol(c).catch(e => console.error(c, e))));
  } catch (e) { console.error(e); toast("Firestore: " + e.code); }
  render();
}

function videoEmbed(url) {
  if (!url) return `<div class="ph">${t("noVideo")}</div>`;
  const yt = url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
  if (yt) return `<iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen></iframe>`;
  return `<video src="${esc(url)}" controls preload="metadata"></video>`;
}

function renderCol(c) {
  const list = data[c], box = $("#list-" + c);
  if (!box) return;
  box.innerHTML = list.map((d, i) => `
    <div class="card item ${COLS[c].cls}" data-col="${c}" data-id="${d.id}">
      ${COLS[c].card(d)}
      <div class="ctrls">
        <button class="icon-btn" data-act="up" ${i === 0 ? "disabled" : ""}>↑</button>
        <button class="icon-btn" data-act="down" ${i === list.length - 1 ? "disabled" : ""}>↓</button>
        <button class="icon-btn" data-act="edit">✎</button>
        <button class="icon-btn danger" data-act="del">🗑</button>
      </div>
    </div>`).join("");
  const sec = box.closest("section");
  if (sec && sec.dataset.sec) sec.hidden = !list.length && !isAdmin && c !== "about";
}

function render() {
  const p = profile;
  $("#navName").textContent = $("#footName").textContent = p.name || "—";
  $("#heroName").textContent = p.name || "—";
  $("#heroRole").textContent = p.role || "—";
  $("#heroSummary").textContent = p.summary || "";
  $("#vAge").textContent = p.age || "—";
  $("#vLocation").textContent = p.location || "—";
  $("#vRole").textContent = p.role || "—";
  $("#vBio").textContent = p.bio || "—";
  $("#footContact").textContent = p.contact || "";
  $("#year").textContent = new Date().getFullYear();
  $("#videoBox").innerHTML = videoEmbed(p.videoUrl);
  const av = $("#heroAvatar"); av.hidden = !p.avatar; if (p.avatar) av.src = p.avatar;
  const cv = $("#cvBtn"); cv.hidden = !p.cvUrl; if (p.cvUrl) cv.href = safeUrl(p.cvUrl);
  document.title = p.name ? `${p.name} | CV` : "CV & Portfolio";
  Object.keys(COLS).forEach(renderCol);
}

/* ---------- auth ---------- */
const isOwner = u => u && u.email && u.email.toLowerCase() === OWNER_EMAIL.toLowerCase();
onAuthStateChanged(auth, async u => {
  if (u && !isOwner(u)) { await signOut(auth); $("#loginErr").textContent = t("notOwner"); return; }
  isAdmin = !!u;
  document.body.classList.toggle("is-admin", isAdmin);
  if (isAdmin) { try { await loadCol("private"); } catch (e) { console.error(e); toast("Private: " + e.code); } }
  else data.private = [];
  render();
});
$("#loginBtn").onclick = () => { $("#loginErr").textContent = ""; $("#loginModal").hidden = false; };
$("#googleBtn").onclick = async () => {
  try {
    const r = await signInWithPopup(auth, provider);
    if (isOwner(r.user)) $("#loginModal").hidden = true;
    else { await signOut(auth); $("#loginErr").textContent = t("notOwner"); }
  } catch (e) { $("#loginErr").textContent = e.code || e.message; }
};
$("#logoutBtn").onclick = () => signOut(auth);

/* ---------- modals ---------- */
$$("[data-close]").forEach(b => b.addEventListener("click", e => { if (e.target === b) b.closest(".modal").hidden = true; }));
document.addEventListener("keydown", e => { if (e.key === "Escape") $$(".modal").forEach(m => m.hidden = true); });
document.addEventListener("click", e => {
  const z = e.target.closest("[data-zoom]");
  if (z) { $("#lightbox img").src = z.dataset.zoom; $("#lightbox").hidden = false; }
});

/* ---------- form engine ---------- */
let submitHandler = null;
const fieldHTML = f => `<div class="field"><label>${t(f.l)}</label>${
  f.type === "textarea" ? `<textarea name="${f.n}">${esc(f.v)}</textarea>`
  : f.type === "file" ? `<input type="file" name="${f.n}" accept="${f.accept}">`
  : `<input name="${f.n}" value="${esc(f.v)}" ${f.type ? `type="${f.type}"` : ""}>`}</div>`;

function openForm(title, fields, onSubmit) {
  $("#editTitle").textContent = title;
  $("#editFields").innerHTML = fields.map(fieldHTML).join("");
  $("#editErr").textContent = ""; $("#progress").hidden = true; $("#progress i").style.width = "0";
  submitHandler = onSubmit;
  $("#editModal").hidden = false;
}
$("#editForm").addEventListener("submit", async e => {
  e.preventDefault();
  if (!isAdmin) return;
  $("#saveBtn").disabled = true;
  try { await submitHandler(new FormData(e.target)); $("#editModal").hidden = true; toast(t("saved")); }
  catch (err) { console.error(err); $("#editErr").textContent = err.message || err.code; }
  $("#saveBtn").disabled = false;
});

function upload(file, folder) {
  return new Promise((res, rej) => {
    const path = `${folder}/${Date.now()}_${file.name.replace(/[^\w.-]/g, "_")}`;
    const task = uploadBytesResumable(ref(storage, path), file);
    $("#progress").hidden = false;
    task.on("state_changed",
      s => $("#progress i").style.width = (s.bytesTransferred / s.totalBytes * 100) + "%",
      rej, async () => res({ url: await getDownloadURL(task.snapshot.ref), path }));
  });
}
const delFile = path => path ? deleteObject(ref(storage, path)).catch(() => {}) : null;
const saveProfile = async d => { Object.assign(profile, d); await setDoc(profileRef, profile, { merge: true }); render(); };

/* ---------- profile edits ---------- */
const SINGLE = {
  age: [{ n:"age", l:"age" }], location: [{ n:"location", l:"location" }], role: [{ n:"role", l:"role" }],
  bio: [{ n:"bio", l:"bio", type:"textarea" }],
  hero: [{ n:"name", l:"name" }, { n:"role", l:"role" }, { n:"summary", l:"summary", type:"textarea" },
         { n:"cvUrl", l:"cvUrl" }, { n:"contact", l:"contact" }, { n:"avatarFile", l:"avatar", type:"file", accept:"image/*" }]
};
$$("[data-edit]").forEach(b => b.onclick = () => {
  const k = b.dataset.edit, fields = SINGLE[k];
  openForm(k === "hero" ? t("editHero") : t("editField"),
    fields.map(f => ({ ...f, v: profile[f.n] || "" })),
    async fd => {
      const d = {};
      for (const f of fields) if (f.type !== "file") d[f.n] = fd.get(f.n).trim();
      const file = fd.get("avatarFile");
      if (file && file.size) { const up = await upload(file, "profile"); await delFile(profile.avatarPath); d.avatar = up.url; d.avatarPath = up.path; }
      await saveProfile(d);
    });
});

$("#editVideoBtn").onclick = () => openForm(t("editVideo"),
  [{ n:"videoUrl", l:"videoUrl", v: profile.videoUrl || "" }, { n:"videoFile", l:"videoFile", type:"file", accept:"video/*" }],
  async fd => {
    const file = fd.get("videoFile");
    if (file && file.size) {
      const up = await upload(file, "videos");
      await delFile(profile.videoPath);
      await saveProfile({ videoUrl: up.url, videoPath: up.path });
    } else await saveProfile({ videoUrl: fd.get("videoUrl").trim(), videoPath: "" });
  });

/* ---------- generic collection CRUD ---------- */
function openItem(c, item) {
  const spec = COLS[c];
  const fields = spec.f.map(f => ({ ...f, v: item ? (item[f.n] ?? "") : "" }));
  openForm(item ? t("edit") : t("add"), fields, async fd => {
    const d = {};
    for (const f of spec.f) if (f.type !== "file") d[f.n] = String(fd.get(f.n) ?? "").trim();
    const file = fd.get("file");
    const hasFile = file && file.size;
    if (hasFile) {
      const up = await upload(file, spec.folder || c);
      if (item) await delFile(item.path);
      d.url = up.url; d.path = up.path;
    } else if (spec.f.some(f => f.req) && !item) throw new Error(t("needPhoto"));
    const col = collection(db, collName(c));
    if (item) { await updateDoc(doc(col, item.id), d); Object.assign(item, d); }
    else {
      d.order = data[c].length ? Math.max(...data[c].map(x => x.order || 0)) + 1 : 0;
      const r = await addDoc(col, d); data[c].push({ id: r.id, ...d });
    }
    renderCol(c);
  });
}

$("#app").addEventListener("click", async e => {
  if (!isAdmin) return;
  const add = e.target.closest("[data-add]");
  if (add) return openItem(add.dataset.add, null);
  const btn = e.target.closest("[data-act]"); if (!btn) return;
  const el = btn.closest(".item"), c = el.dataset.col, id = el.dataset.id;
  const list = data[c], i = list.findIndex(x => x.id === id), item = list[i], act = btn.dataset.act;
  if (act === "edit") return openItem(c, item);
  if (act === "del" && confirm(t("confirmDel"))) {
    await deleteDoc(doc(db, collName(c), id)); await delFile(item.path);
    list.splice(i, 1); renderCol(c);
  }
  if (act === "up" || act === "down") {
    const j = act === "up" ? i - 1 : i + 1; if (j < 0 || j >= list.length) return;
    const a = list[i], b = list[j], o = a.order; a.order = b.order; b.order = o;
    [list[i], list[j]] = [b, a];
    const batch = writeBatch(db), col = collName(c);
    batch.update(doc(db, col, a.id), { order: a.order });
    batch.update(doc(db, col, b.id), { order: b.order });
    await batch.commit(); renderCol(c);
  }
});

applyLang();
loadAll();
