/* IMAGE MANAGER — edit paths here only. Use <img data-img="key"> */

/* 1. SECTIONS — one const per section. Key = what you put in data-img. */
const LATEST = {
  "latest-1":"assets/img/latest-1.jpg",
  "latest-2":"assets/img/latest-2.jpg",
  "latest-3":"assets/img/latest-3.jpg"
};

const SERVICES = {
  "services":"assets/img/services.jpg"
};

/* keys match WORK.items[].img in global.js */
const WORK_IMG = {
  "work-1":"assets/img/work-1.jpg",
  "work-2":"assets/img/work-2.jpg",
  "work-3":"assets/img/work-3.jpg",
  "work-4":"assets/img/work-4.jpg"
};

const ABOUT = {
  "about":"assets/img/about.png"
};

const LOGOS = {
  "logo-1":"assets/img/logo-1.png",
  "logo-2":"assets/img/logo-2.png",
  "logo-3":"assets/img/logo-3.png",
  "logo-4":"assets/img/logo-4.png",
  "logo-5":"assets/img/logo-5.png",
  "logo-6":"assets/img/logo-6.png",
  "logo-7":"assets/img/logo-7.png",
  "logo-8":"assets/img/logo-8.png"
};

/* injected by global.js */
const FOOTER_IMG = {
  "footer-avatar":"assets/img/footer-avatar.png",
  "footer-character":"assets/img/footer-character.png"
};

/* video-manage.js reads "poster-<video key>" */
const POSTERS = {
  "poster-showreel":"assets/img/showreel.jpg",
  "poster-thumb-reel":"assets/img/thumb-reel.jpg"
};

/* 2. IMAGES — merges every section. Add a new const above, then spread it here. */
const IMAGES = { ...LATEST, ...SERVICES, ...WORK_IMG, ...ABOUT, ...LOGOS, ...FOOTER_IMG, ...POSTERS };

/* 3. IMAGEMANAGE — fills every <img data-img="key"> with its path.
   Wrapper (.media or parent) shows a skeleton until the image loads. Missing key or broken path = skeleton stays. */
const ImageManage = {
  init(){
    document.querySelectorAll("[data-img]").forEach(el=>{
      const box = el.closest(".media") || el.parentElement;
      const src = IMAGES[el.dataset.img];
      box.classList.add("skeleton");
      el.style.visibility = "hidden";
      if(!el.alt) el.alt = el.dataset.img;
      if(!src) return console.warn("Missing image key:", el.dataset.img);
      el.onload  = ()=>{ box.classList.remove("skeleton"); el.style.visibility = ""; };
      el.onerror = ()=>console.warn("Image not found:", src);
      el.loading = "lazy";
      el.src = src;
      if(el.complete && el.naturalWidth) el.onload();
    });
  }
};
document.addEventListener("DOMContentLoaded", ImageManage.init);
