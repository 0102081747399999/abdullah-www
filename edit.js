// تغيير الصور من المتصفح — افتح الموقع بـ  ?edit  (مثال: index.html?edit)
// الصور بتتحفظ في متصفحك (localStorage). لنشرها للكل: حط الصورة في images/ وغيّر مسارها في content.js
const KEY = "siteImages.v1";
const store = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } };
const save = o => {
  try { localStorage.setItem(KEY, JSON.stringify(o)); return true; }
  catch { alert("المساحة امتلأت، جرّب صورة أصغر أو اضغط «استرجاع الأصلية»."); return false; }
};
const params = new URLSearchParams(location.search);
if (params.has("edit")) localStorage.setItem("siteEdit", "1");
if (params.get("edit") === "off") localStorage.removeItem("siteEdit");
const editing = localStorage.getItem("siteEdit") === "1";
const PH = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="#101933"/><circle cx="100" cy="80" r="35" fill="#3B82F6" opacity=".6"/><rect x="45" y="130" width="110" height="50" rx="25" fill="#3B82F6" opacity=".6"/></svg>');

// عناصر الصور: [مفتاح، <img>، العنصر الحاوي اللي عليه data-zoom (إن وجد)]
const targets = [];
const av = document.querySelector("#heroAvatar");
if (av) targets.push({ key: "avatar", img: av, zoom: null });
const hi = document.querySelector("#videoBox .hero-img");
if (hi) targets.push({ key: "heroImage", img: hi, zoom: hi });
document.querySelectorAll("#list-certificates .cthumb").forEach((z, i) => targets.push({ key: "cert" + i, img: z.querySelector("img"), zoom: z }));
document.querySelectorAll("#list-projects .pthumb").forEach((z, i) => targets.push({ key: "project" + i, img: z.querySelector("img"), zoom: z }));
document.querySelectorAll("#list-photos .pimg").forEach((z, i) => targets.push({ key: "photo" + i, img: z.querySelector("img"), zoom: z }));

const apply = (t, src) => { t.img.src = src; if (t.zoom) t.zoom.dataset.zoom = src; if (t.img.id === "heroAvatar") t.img.hidden = false; };
const saved = store();
targets.forEach(t => { t.orig = t.img.getAttribute("src") || ""; if (saved[t.key]) apply(t, saved[t.key]); });

function shrink(file, max = 1600) {
  return new Promise((res, rej) => {
    const im = new Image(), u = URL.createObjectURL(file);
    im.onload = () => {
      const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement("canvas");
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u); res(c.toDataURL("image/jpeg", 0.85));
    };
    im.onerror = () => rej(); im.src = u;
  });
}

if (editing) {
  const css = document.createElement("style");
  css.textContent = `.ed-wrap{position:relative;display:inline-block}.ed-host{position:relative}
  .ed-btn{position:absolute;top:8px;left:8px;z-index:5;background:#3B82F6;color:#fff;border:0;border-radius:999px;padding:6px 12px;font:600 13px Cairo,sans-serif;cursor:pointer;box-shadow:0 2px 8px #0008}
  .ed-btn.sm{top:50%;left:50%;transform:translate(-50%,-50%);padding:4px 8px;font-size:11px;white-space:nowrap}
  .ed-bar{position:fixed;bottom:16px;right:16px;z-index:50;background:#101933;color:#e6ebf5;border:1px solid #3B82F6;border-radius:14px;padding:10px 14px;font:600 14px Cairo,sans-serif;display:flex;gap:10px;align-items:center;box-shadow:0 4px 20px #000a}
  .ed-bar button{background:#3B82F6;color:#fff;border:0;border-radius:8px;padding:6px 10px;font:inherit;cursor:pointer}.ed-bar .gr{background:#334}`;
  document.head.append(css);
  const input = document.createElement("input"); input.type = "file"; input.accept = "image/*"; input.hidden = true; document.body.append(input);
  let cur = null;
  input.onchange = async () => {
    const f = input.files[0]; input.value = ""; if (!f || !cur) return;
    try {
      const data = await shrink(f), s = store(); s[cur.key] = data;
      if (save(s)) apply(cur, data);
    } catch { alert("تعذّر قراءة الصورة."); }
  };
  targets.forEach(t => {
    let host = t.zoom && t.zoom !== t.img ? t.zoom : (t.zoom === t.img ? t.img.parentElement : null);
    if (!host) { // الصورة الشخصية: لفّها
      host = document.createElement("span"); host.className = "ed-wrap";
      t.img.replaceWith(host); host.append(t.img);
      if (!t.img.getAttribute("src")) apply(t, PH);
    } else host.classList.add("ed-host");
    const b = document.createElement("button");
    b.className = "ed-btn" + (t.key === "avatar" ? " sm" : ""); b.textContent = "📷 تغيير الصورة";
    b.onclick = e => { e.stopPropagation(); cur = t; input.click(); };
    host.append(b);
  });
  const bar = document.createElement("div"); bar.className = "ed-bar";
  bar.innerHTML = `<span>وضع تعديل الصور</span><button class="gr" id="edReset">استرجاع الأصلية</button><button id="edDone">خروج</button>`;
  document.body.append(bar);
  bar.querySelector("#edReset").onclick = () => {
    if (!confirm("ترجّع كل الصور للأصل؟")) return;
    localStorage.removeItem(KEY); location.reload();
  };
  bar.querySelector("#edDone").onclick = () => { localStorage.removeItem("siteEdit"); location.href = location.pathname; };
}
