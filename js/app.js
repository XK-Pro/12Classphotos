/* ============================================================
   网站功能脚本 —— 一般不需要改动，添加照片请编辑 photos.js
   ============================================================ */

// 图片没找到时显示的占位图
const PLACEHOLDER = "data:image/svg+xml;utf8," + encodeURIComponent(
`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">
  <rect width="100%" height="100%" fill="#efe6cf"/>
  <rect x="8" y="8" width="384" height="284" fill="none" stroke="#d8c9a4" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="50%" y="50%" font-size="22" fill="#8a5a2f" text-anchor="middle" dominant-baseline="middle" font-family="sans-serif">图片未找到</text>
</svg>`);

const gallery = document.getElementById("gallery");
const filterBox = document.getElementById("filterBox");
const searchInput = document.getElementById("searchInput");
const photoCount = document.getElementById("photoCount");
const emptyTip = document.getElementById("emptyTip");

const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbTitle = document.getElementById("lbTitle");
const lbMeta = document.getElementById("lbMeta");
const lbDesc = document.getElementById("lbDesc");

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let currentCategory = "全部";
let keyword = "";
let filtered = [];
let lbIndex = -1;
let playing = false;

/* ---------- 小工具 ---------- */
function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

/* ---------- 分类按钮：根据照片数据自动生成 ---------- */
function buildFilters() {
  const categories = ["全部"].concat([...new Set(PHOTOS.map(p => p.category).filter(Boolean))]);
  filterBox.innerHTML = "";
  categories.forEach(function (c) {
    const btn = document.createElement("button");
    btn.className = "chip" + (c === "全部" ? " active" : "");
    btn.textContent = c;
    btn.addEventListener("click", function () {
      currentCategory = c;
      filterBox.querySelectorAll(".chip").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      render();
    });
    filterBox.appendChild(btn);
  });
}

/* ---------- 筛选 + 搜索 ---------- */
function matches(p) {
  if (currentCategory !== "全部" && p.category !== currentCategory) return false;
  if (!keyword) return true;
  const text = [p.title, p.date, p.category, p.people, p.desc].join(" ").toLowerCase();
  return text.indexOf(keyword.toLowerCase()) !== -1;
}

/* ---------- 渲染照片墙 ---------- */
function render() {
  filtered = PHOTOS.filter(matches);
  gallery.innerHTML = "";
  filtered.forEach(function (p, i) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML =
      '<div class="photo-frame"><img loading="lazy" src="' + escapeHtml(p.src) + '" alt="' + escapeHtml(p.title) +
      '" onerror="this.onerror=null;this.src=PLACEHOLDER"></div>' +
      '<div class="card-title">' + escapeHtml(p.title) + "</div>" +
      '<div class="card-meta"><span class="tag">' + escapeHtml(p.category) + "</span><span>" + escapeHtml(p.date) + "</span></div>";
    card.addEventListener("click", function () { openLightbox(i); });
    gallery.appendChild(card);
  });
  photoCount.textContent = "共 " + filtered.length + " 张照片";
  emptyTip.hidden = filtered.length > 0;
}

/* ---------- 点击放大（灯箱） ---------- */
function openLightbox(i) { lbIndex = i; showLightbox(); }

function showLightbox() {
  const p = filtered[lbIndex];
  lbImg.src = p.src;
  lbImg.onerror = function () { this.onerror = null; this.src = PLACEHOLDER; };
  lbTitle.textContent = p.title || "";
  lbMeta.textContent = [p.date, p.category, p.people].filter(Boolean).join(" · ");
  lbDesc.textContent = p.desc || "";
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function hideLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("lbClose").addEventListener("click", hideLightbox);
document.getElementById("lbPrev").addEventListener("click", function () {
  lbIndex = (lbIndex - 1 + filtered.length) % filtered.length;
  showLightbox();
});
document.getElementById("lbNext").addEventListener("click", function () {
  lbIndex = (lbIndex + 1) % filtered.length;
  showLightbox();
});
lightbox.addEventListener("click", function (e) {
  if (e.target === lightbox) hideLightbox();
});
document.addEventListener("keydown", function (e) {
  if (lightbox.hidden) return;
  if (e.key === "Escape") hideLightbox();
  if (e.key === "ArrowLeft") document.getElementById("lbPrev").click();
  if (e.key === "ArrowRight") document.getElementById("lbNext").click();
});

/* ---------- 搜索框 ---------- */
searchInput.addEventListener("input", function () {
  keyword = searchInput.value.trim();
  render();
});

/* ---------- 背景音乐 ---------- */
musicBtn.addEventListener("click", function () {
  if (playing) {
    bgMusic.pause();
    musicBtn.classList.remove("playing");
    playing = false;
  } else {
    bgMusic.play().then(function () {
      musicBtn.classList.add("playing");
      playing = true;
    }).catch(function () {
      alert("播放失败：请把一首 mp3 改名 song.mp3 放到 music 文件夹里，或修改 index.html 中 audio 标签的 src。");
    });
  }
});

/* ---------- 启动 ---------- */
buildFilters();
render();
