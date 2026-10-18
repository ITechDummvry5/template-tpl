/* FONT MANAGER — edit font paths here only. Load BEFORE global.js */
const FONTS = {
  title:{ name:"font-title", family:"FontTitle", file:"assets/fonts/font-title.ttf", weight:"400 800", fallback:"Helvetica Neue, Arial, sans-serif" },
  sub:  { name:"font-sub",   family:"FontSub",   file:"assets/fonts/font-sub.ttf",   weight:"400 500", fallback:"Helvetica Neue, Arial, sans-serif" }
};
const FontManage = {
  init(){ Object.values(FONTS).forEach(f=>{
    document.documentElement.style.setProperty("--"+f.name, `"${f.family}", ${f.fallback}`);
    new FontFace(f.family, `url(${f.file}) format("truetype")`, {weight:f.weight, display:"swap"}).load()
      .then(ff=>document.fonts.add(ff)).catch(()=>console.warn("Font not found:",f.file)); }); }
};
document.addEventListener("DOMContentLoaded", FontManage.init);
