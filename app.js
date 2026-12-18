import { auth, db, storage, provider, OWNER_EMAIL } from "./firebase-config.js";
import { signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { doc, getDoc, setDoc, collection, addDoc, updateDoc, deleteDoc, getDocs, query, orderBy, writeBatch }
  from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
import { ref, uploadBytesResumable, getDownloadURL, deleteObject }
  from "https://www.gstatic.com/firebasejs/11.0.2/firebase-storage.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const profileRef = doc(db, "site", "profile");
const photosCol = collection(db, "photos");

/* ---------- i18n ---------- */
const T = {
  ar: { navVideo:"الفيديو", navAbout:"نبذة عني", navGallery:"المعرض", adminActive:"وضع الأدمن", logout:"خروج",
    editVideo:"تغيير الفيديو", age:"العمر", location:"العنوان", role:"الوظيفة", bio:"نبذة تفصيلية", addPhoto:"إضافة صورة جديدة",
    emptyGallery:"لا توجد صور بعد.", ownerLogin:"دخول المالك", authOnly:"للمالك المصرّح له فقط", cancel:"إلغاء", save:"حفظ",
    name:"الاسم الكامل", summary:"ملخص قصير", contact:"رابط/بيانات التواصل", videoUrl:"رابط الفيديو (YouTube أو mp4)", videoFile:"أو ارفع ملف فيديو",
    title:"العنوان", date:"التاريخ / وسم", desc:"الوصف / القصة", photo:"الصورة", editHero:"تعديل البيانات الأساسية", editField:"تعديل",
    addPhotoT:"إضافة صورة", editPhotoT:"تعديل الصورة", noVideo:"لم يتم إضافة فيديو بعد", confirmDel:"حذف هذه الصورة؟",
    saved:"تم الحفظ ✓", notOwner:"هذا الحساب غير مصرّح له", needPhoto:"اختر صورة" },
  en: { navVideo:"Intro", navAbout:"About", navGallery:"Gallery", adminActive:"Admin Mode", logout:"Logout",
    editVideo:"Change video", age:"Age", location:"Location", role:"Role", bio:"Extended bio", addPhoto:"Add new photo",
    emptyGallery:"No photos yet.", ownerLogin:"Owner Login", authOnly:"Authorized owner only", cancel:"Cancel", save:"Save",
    name:"Full name", summary:"Short summary", contact:"Contact link/info", videoUrl:"Video URL (YouTube or mp4)", videoFile:"Or upload a video file",
    title:"Title", date:"Date / Tag", desc:"Description / Story", photo:"Photo", editHero:"Edit main info", editField:"Edit",
    addPhotoT:"Add photo", editPhotoT:"Edit photo", noVideo:"No video added yet", confirmDel:"Delete this photo?",
    saved:"Saved ✓", notOwner:"This account is not authorized", needPhoto:"Choose a photo" }
};
let lang = localStorage.getItem("lang") || "ar";
const t = k => T[lang][k] || k;
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("#langBtn").textContent = lang === "ar" ? "EN" : "عربي";
  $$("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
}
$("#langBtn").onclick = () => { lang = lang === "ar" ? "en" : "ar"; localStorage.setItem("lang", lang); applyLang(); };

/* ---------- state ---------- */
let profile = {};
let photos = [];
let isAdmin = false;

const toast = m => { const e = $("#toast"); e.textContent = m; e.classList.add("show"); setTimeout(() => e.classList.remove("show"), 2200); };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

/* ---------- load & render ---------- */
async function loadAll() {
  try {
    const p = await getDoc(profileRef);
    profile = p.exists() ? p.data() : {};
    const snap = await getDocs(query(photosCol, orderBy("order")));
    photos = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (e) { console.error(e); toast("Firestore: " + e.code); }
  render();
}

function videoEmbed(url) {
  if (!url) return `<div class="ph">${t("noVideo")}</div>`;
  const yt = url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
  if (yt) return `<iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen></iframe>`;
  return `<video src="${esc(url)}" controls preload="metadata"></video>`;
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
  document.title = p.name ? `${p.name} | CV` : "CV & Portfolio";

  $("#emptyGallery").hidden = photos.length > 0;
  $("#photos").innerHTML = photos.map((ph, i) => `
    <article class="card photo" data-id="${ph.id}">
      <div class="pimg" data-zoom="${esc(ph.url)}"><img loading="lazy" src="${esc(ph.url)}" alt="${esc(ph.title)}"></div>
      <div class="pinfo">
        ${ph.date ? `<span class="tag">${esc(ph.date)}</span>` : ""}
        <h4>${esc(ph.title)}</h4><p>${esc(ph.description)}</p>
      </div>
      <div class="ctrls">
        <button class="icon-btn" data-act="up" ${i === 0 ? "disabled" : ""}>↑</button>
        <button class="icon-btn" data-act="down" ${i === photos.length - 1 ? "disabled" : ""}>↓</button>
        <button class="icon-btn" data-act="edit">✎</button>
        <button class="icon-btn danger" data-act="del">🗑</button>
      </div>
    </article>`).join("");
}

/* ---------- auth ---------- */
const isOwner = u => u && u.email && u.email.toLowerCase() === OWNER_EMAIL.toLowerCase();
onAuthStateChanged(auth, async u => {
  if (u && !isOwner(u)) { await signOut(auth); $("#loginErr").textContent = t("notOwner"); return; }
  isAdmin = !!u;
  document.body.classList.toggle("is-admin", isAdmin);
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
$$("[data-close]").forEach(b => b.addEventListener("click", e => {
  if (e.target === b) b.closest(".modal").hidden = true;
}));
document.addEventListener("keydown", e => { if (e.key === "Escape") $$(".modal").forEach(m => m.hidden = true); });
document.addEventListener("click", e => {
  const z = e.target.closest("[data-zoom]");
  if (z) { $("#lightbox img").src = z.dataset.zoom; $("#lightbox").hidden = false; }
});

/* ---------- edit form engine ---------- */
let submitHandler = null;
const fieldHTML = f => `<div class="field"><label>${t(f.l)}</label>${
  f.type === "textarea" ? `<textarea name="${f.n}">${esc(f.v)}</textarea>`
  : f.type === "file" ? `<input type="file" name="${f.n}" accept="${f.accept}">`
  : `<input name="${f.n}" value="${esc(f.v)}" ${f.type ? `type="${f.type}"` : ""}>`}</div>`;

function openForm(title, fields, onSubmit) {
  $("#editTitle").textContent = title;
  $("#editFields").innerHTML = fields.map(fieldHTML).join("");
  $("#editErr").textContent = ""; $("#progress").hidden = true;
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
const saveProfile = async data => { Object.assign(profile, data); await setDoc(profileRef, profile, { merge: true }); render(); };

/* profile edits */
const SINGLE = {
  age: [{ n: "age", l: "age" }],
  location: [{ n: "location", l: "location" }],
  role: [{ n: "role", l: "role" }],
  bio: [{ n: "bio", l: "bio", type: "textarea" }],
  hero: [{ n: "name", l: "name" }, { n: "role", l: "role" }, { n: "summary", l: "summary", type: "textarea" }, { n: "contact", l: "contact" }]
};
$$("[data-edit]").forEach(b => b.onclick = () => {
  const k = b.dataset.edit;
  openForm(k === "hero" ? t("editHero") : t("editField"), SINGLE[k].map(f => ({ ...f, v: profile[f.n] || "" })),
    fd => saveProfile(Object.fromEntries(SINGLE[k].map(f => [f.n, fd.get(f.n).trim()]))));
});

/* video */
$("#editVideoBtn").onclick = () => openForm(t("editVideo"),
  [{ n: "videoUrl", l: "videoUrl", v: profile.videoUrl || "" }, { n: "videoFile", l: "videoFile", type: "file", accept: "video/*" }],
  async fd => {
    const file = fd.get("videoFile");
    if (file && file.size) {
      const up = await upload(file, "videos");
      await delFile(profile.videoPath);
      await saveProfile({ videoUrl: up.url, videoPath: up.path });
    } else await saveProfile({ videoUrl: fd.get("videoUrl").trim(), videoPath: "" });
  });

/* photos */
const photoFields = ph => [
  { n: "title", l: "title", v: ph?.title || "" },
  { n: "date", l: "date", v: ph?.date || "" },
  { n: "description", l: "desc", type: "textarea", v: ph?.description || "" },
  { n: "file", l: "photo", type: "file", accept: "image/*" }
];
$("#addPhotoBtn").onclick = () => openForm(t("addPhotoT"), photoFields(), async fd => {
  const file = fd.get("file");
  if (!file || !file.size) throw new Error(t("needPhoto"));
  const up = await upload(file, "photos");
  const order = photos.length ? Math.max(...photos.map(p => p.order)) + 1 : 0;
  const data = { title: fd.get("title").trim(), date: fd.get("date").trim(), description: fd.get("description").trim(), url: up.url, path: up.path, order };
  const d = await addDoc(photosCol, data);
  photos.push({ id: d.id, ...data }); render();
});

$("#photos").addEventListener("click", async e => {
  const btn = e.target.closest("[data-act]"); if (!btn || !isAdmin) return;
  const id = btn.closest(".photo").dataset.id;
  const i = photos.findIndex(p => p.id === id), ph = photos[i];
  const act = btn.dataset.act;
  if (act === "edit") openForm(t("editPhotoT"), photoFields(ph), async fd => {
    const data = { title: fd.get("title").trim(), date: fd.get("date").trim(), description: fd.get("description").trim() };
    const file = fd.get("file");
    if (file && file.size) { const up = await upload(file, "photos"); await delFile(ph.path); data.url = up.url; data.path = up.path; }
    await updateDoc(doc(db, "photos", id), data); Object.assign(ph, data); render();
  });
  if (act === "del" && confirm(t("confirmDel"))) {
    await deleteDoc(doc(db, "photos", id)); await delFile(ph.path);
    photos.splice(i, 1); render();
  }
  if (act === "up" || act === "down") {
    const j = act === "up" ? i - 1 : i + 1; if (j < 0 || j >= photos.length) return;
    const o = photos[i].order; photos[i].order = photos[j].order; photos[j].order = o;
    [photos[i], photos[j]] = [photos[j], photos[i]];
    const b = writeBatch(db);
    b.update(doc(db, "photos", photos[i].id), { order: photos[i].order });
    b.update(doc(db, "photos", photos[j].id), { order: photos[j].order });
    await b.commit(); render();
  }
});

applyLang();
loadAll();
