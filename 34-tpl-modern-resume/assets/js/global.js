/* GLOBAL JS — animation tokens + dynamic nav/footer + basic effects */

/* 1. SITE — edit nav, footer, brand here only. Applies to every page. */
const SITE = {
  name:"Charles",
  fullName:"Charles Andrei Ignacio",
  title:"Charles — Websites that scale",
  email:"itechdummvry@gmail.com",
  tagline:"Web development, e-commerce & branding",
  year:2026,
  stats:[
    {label:"Years of experience", value:"10"},
    {label:"Projects launched",   value:"100+"},
    {label:"Countries",           value:"10"},
    {label:"Languages",           value:"ES / EN"}
  ],
  nav:[
    {label:"Work",     href:"index.html#work"},
    {label:"Services", href:"index.html#services"},
    {label:"Projects", href:"projects.html"},
    {label:"Process",  href:"index.html#process"},
    {label:"About",    href:"index.html#about"}
  ],
  cta:{label:"Start a project", href:"index.html#contact"},
  socials:["Instagram","LinkedIn","X/Twitter"],
  footer:{
    pitch:"Need a website, a portfolio, or a web app built? Let's build something good together.",
    person:{name:"Charles Andrei Ignacio", role:"Web Developer"},
    newsletter:{title:"Stay in the Loop", button:"Subscribe", thanks:"Thanks, you're in.", note:"No spam. Unsubscribe anytime."},
    phone:"+63 (946) 757-7265",
    nav:[
      {label:"Home",     href:"index.html"},
      {label:"About",    href:"index.html#about"},
      {label:"Services", href:"index.html#services"},
      {label:"Skills",   href:"skills.html"},
      {label:"Projects", href:"projects.html"},
      {label:"Contact",  href:"index.html#contact"}
    ],
    social:[
      {label:"GitHub",   href:"https://github.com/ITechDummvry5"},
      {label:"LinkedIn", href:"#"},
      {label:"Email",    href:"mailto:{email}"}
    ]
  }
};

/* 1b. GITHUB — Full index data. Edit rows here only. Renders into <div data-index></div>. Show-more reveals the rest. */
const GITHUB = {
  user:"ITechDummvry5",
  visible:5,
  note:"Every site on the roster. Hover a row to preview it, click to visit.",
  items:[
    {name:"DP Grounds",                       cat:"Sports",                  url:"dp-grounds.gt"},
    {name:"Colegio Internacional Montessori", cat:"Education",               url:"montessori.gt"},
    {name:"Fundación Pantaleon",              cat:"Nonprofit",               url:"fundacionpantaleon.org"},
    {name:"The Sapients",                     cat:"Education & Leadership",  url:"thesapients.edu"},
    {name:"Outtake Media",                    cat:"Media & Advertising",     url:"outtakemedia.com"},
    {name:"Iron Culture",                     cat:"Health & Fitness",        url:"ironculture.com"},
    {name:"Los Tigres del Norte",             cat:"Music & Entertainment",   url:"tigresdelnorte.com"},
    {name:"Marce Fitness USA",                cat:"Supplements & Health",    url:"marcefitness.us"},
    {name:"Vistas de la Colina Premier",      cat:"Real Estate",             url:"vistasdelacolina.com"},
    {name:"Sillas GT",                        cat:"Commercial Furniture",    url:"sillasgt.com"}
  ]
};

/* 1c. WORK — Selected work. Edit categories + cards here only. Renders into .grid[data-work] and [data-filters].
   cat = one or many category keys (space-separated, must exist in cats). img = key in image-manage.js. */
const WORK = {
  cats:[
    {key:"web",      label:"Web"},
    {key:"ecom",     label:"E-commerce"},
    {key:"branding", label:"Branding"},
    {key:"realestate", label:"Real estate"},
    {key:"education",  label:"Education"}
  ],
  items:[
    {name:"Colegio Internacional Montessori", sector:"Education",              cat:"web education", img:"work-1", href:"#"},
    {name:"Fundación Pantaleon",              sector:"Nonprofit",              cat:"web",           img:"work-2", href:"#"},
    {name:"The Sapients",                     sector:"Education & leadership", cat:"web education", img:"work-3", href:"#"},
    {name:"Outtake Media",                    sector:"Media & advertising",    cat:"web branding",  img:"work-4", href:"#"}
  ]
};

/* 2. ANIM — animation tokens. Synced to CSS vars (--dur, --ease, --reveal-y, --stagger). */
const ANIM = { dur:".6s", ease:"cubic-bezier(.2,.7,.2,1)", revealY:"28px", stagger:80, threshold:.12, clockMs:30000 };

/* 3. LAYOUT — injects header + footer. Put <header data-header></header> and <footer data-footer></footer> in each page. */
const Layout = {
  page(){ return location.pathname.split("/").pop() || "index.html"; },
  header(){
    const h=document.querySelector("[data-header]"); if(!h) return;
    h.className="header";
    h.innerHTML=`<div><a class="logo" href="index.html">${SITE.name}</a><span class="time">Local time <span data-time></span></span></div>
      <nav class="nav">${SITE.nav.map(n=>`<a href="${n.href}"${n.href.split("#")[0]===this.page()&&!n.href.includes("#")?' class="active"':""}>${n.label}</a>`).join("")}</nav>
      <a class="cta" href="${SITE.cta.href}">${SITE.cta.label}</a>`;
  },
  footer(){
    const f=document.querySelector("[data-footer]"); if(!f) return;
    const F=SITE.footer, N=F.newsletter;
    f.className="footer";
    f.innerHTML=`<div class="footer-top">
        <div class="footer-pitch"><p>${F.pitch}</p><div class="person"><div class="media"><img data-img="footer-avatar"></div><div><b>${F.person.name}</b><span>${F.person.role}</span></div></div></div>
        <form class="news" data-news><h3>${N.title}</h3><input name="name" placeholder="Your name *" required><input name="email" type="email" placeholder="Email *" required><button class="sub" type="submit">${N.button} <i>→</i></button><p class="note" data-news-note>${N.note}</p></form>
      </div>
      <div class="footer-mid">
        <div class="contact-info"><span>Phone:</span><a href="tel:${F.phone.replace(/[^+\d]/g,"")}">${F.phone}</a><span>Email:</span><a href="mailto:${SITE.email}">${SITE.email}</a></div>
        <div class="footer-cols"><ul><li class="cap">Navigation</li>${F.nav.map(n=>`<li><a href="${n.href}">${n.label}</a></li>`).join("")}</ul><ul><li class="cap">Social</li>${F.social.map(n=>`<li><a href="${n.href.replace("{email}",SITE.email)}">${n.label}</a></li>`).join("")}</ul></div>
      </div>
      <div class="footer-brand"><div class="big">${SITE.name}</div><div class="media glow"><img data-img="footer-character"></div></div>`;
  },
  work(){
    const g=document.querySelector("[data-work]"); if(!g) return;
    const pad=i=>String(i+1).padStart(2,"0");
    g.innerHTML=WORK.items.map((w,i)=>`<a class="card reveal" href="${w.href}" data-cat="${w.cat}"><div class="media"><img data-img="${w.img}"></div><div class="cap"><span>${pad(i)} — ${w.name}<br><span class="label">${w.sector}</span></span><span class="label">SW/${pad(i)}</span></div></a>`).join("");
    document.querySelectorAll("[data-work-count]").forEach(e=>e.textContent="("+String(WORK.items.length).padStart(2,"0")+")");
  },
  index(){
    const m=document.querySelector("[data-index]"); if(!m) return;
    const G=GITHUB, n=G.items.length, pad=i=>String(i+1).padStart(2,"0"), rest=n-G.visible;
    m.innerHTML=`<div class="label">Full index (${n})<br>${G.note}</div><div>${G.items.map((it,i)=>
      `<a class="row${i>=G.visible?" extra":""}" href="${/^https?:/.test(it.url)?it.url:"https://"+it.url}" target="_blank" rel="noopener"${i>=G.visible?" hidden":""}><span>${pad(i)}</span><span>${it.name}</span><span>${it.cat.toUpperCase()}</span><span>${it.url.replace(/^https?:\/\//,"")} ↗</span></a>`).join("")}${rest>0?`<button class="btn" data-more style="margin-top:20px">Load more (${rest})</button>`:""}</div>`;
  },
  init(){ this.header(); this.footer(); this.work(); this.index(); }
};

/* 4. EFFECTS — basic, all guarded so they're safe on any page. */
const Effects = {
  tokens(){ const r=document.documentElement.style;
    r.setProperty("--dur",ANIM.dur); r.setProperty("--ease",ANIM.ease); r.setProperty("--reveal-y",ANIM.revealY); },
  site(){ const get=(o,p)=>p.split(".").reduce((a,k)=>a?.[k],o);
    document.querySelectorAll("[data-site]").forEach(el=>{ const v=get(SITE,el.dataset.site); if(v!=null) el.textContent=v; });
    document.querySelectorAll("[data-mail]").forEach(a=>{ a.href="mailto:"+SITE.email; a.textContent=SITE.email; a.dataset.copy=SITE.email; });
    document.querySelectorAll("[data-stats]").forEach(ul=>ul.innerHTML=SITE.stats.map(s=>`<li><span>${s.label}</span><span>${s.value}</span></li>`).join("")); },
  reveal(){ const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }),{threshold:ANIM.threshold});
    document.querySelectorAll(".reveal").forEach((el,i)=>{ el.style.transitionDelay=(el.dataset.delay??0)+"ms"; io.observe(el); }); },
  stagger(){ document.querySelectorAll("[data-stagger]").forEach(p=>[...p.children].forEach((c,i)=>{ c.classList.add("reveal"); c.dataset.delay=i*ANIM.stagger; })); },
  clock(){ const t=document.querySelector("[data-time]"); if(!t) return;
    const tick=()=>t.textContent=new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:false}); tick(); setInterval(tick,ANIM.clockMs); },
  filters(){ const box=document.querySelector("[data-filters]"); if(!box) return;
    const cards=[...document.querySelectorAll(".card[data-cat]")];
    const of=c=>c.dataset.cat.trim().split(/\s+/);
    const count=k=>k==="all"?cards.length:cards.filter(c=>of(c).includes(k)).length;
    box.innerHTML=[{key:"all",label:"All"},...WORK.cats].map((c,i)=>`<button${i?"":' class="on"'} data-filter="${c.key}">${c.label}<sup>${count(c.key)}</sup></button>`).join("");
    const btns=box.querySelectorAll("[data-filter]");
    btns.forEach(b=>b.onclick=()=>{ btns.forEach(x=>x.classList.toggle("on",x===b));
      cards.forEach(c=>c.hidden=!(b.dataset.filter==="all"||of(c).includes(b.dataset.filter))); }); },
  accordion(){ document.querySelectorAll(".step").forEach(s=>s.onclick=()=>{ const o=s.classList.toggle("open"); s.querySelector("i").textContent=o?"–":"+"; }); },
  copyEmail(){ document.querySelectorAll("[data-copy]").forEach(a=>a.onclick=e=>{ e.preventDefault(); navigator.clipboard?.writeText(a.dataset.copy);
    const h=document.querySelector("[data-copy-hint]"); if(h){ h.textContent="Copied!"; setTimeout(()=>h.textContent="Click the address to copy it.",1500); } }); },
  pixels(){ const p=document.querySelector(".pixels"); if(!p) return; for(let i=0;i<64;i++) p.appendChild(document.createElement("b"));
    setInterval(()=>p.querySelectorAll("b").forEach(b=>b.style.opacity=Math.random()>.6?1:0),700); },
  newsletter(){ const f=document.querySelector("[data-news]"); if(!f) return; f.onsubmit=e=>{ e.preventDefault(); f.querySelector("[data-news-note]").textContent=SITE.footer.newsletter.thanks; f.reset(); }; },
  fit(){ const els=document.querySelectorAll("[data-fit]"); if(!els.length) return;
    const run=()=>els.forEach(el=>{ const p=el.parentElement, cs=getComputedStyle(p);
      const w=p.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
      el.style.fontSize="100px"; const tw=el.getBoundingClientRect().width; if(!tw||w<=0) return;
      el.style.fontSize=(Math.floor(100*w/tw*0.99*100)/100)+"px"; });
    run(); addEventListener("resize",run); document.fonts?.ready.then(run); document.fonts?.addEventListener("loadingdone",run); },
  loadMore(){ const b=document.querySelector("[data-more]"); if(b) b.onclick=()=>{ document.querySelectorAll(".row.extra").forEach(r=>r.hidden=false); b.remove(); }; }
};

/* Order matters: layout first so clock/reveal can find injected elements. */
document.addEventListener("DOMContentLoaded",()=>{ Layout.init(); Effects.tokens(); Effects.stagger(); Object.entries(Effects).forEach(([k,f])=>{ if(k!=="tokens"&&k!=="stagger") f(); }); });
