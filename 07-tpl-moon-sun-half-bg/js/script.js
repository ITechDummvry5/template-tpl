// Scene data: [left %, top %, scale]
const STARS = [[5,55,2],[7,5,2],[10,45,1],[12,35,1],[15,39,1],[20,10,1],[35,50,2],[40,16,2],[43,28,1],[45,30,3],[55,18,1],[60,23,1],[62,44,2],[67,27,1],[75,10,2],[80,25,1],[83,57,1],[90,29,2],[95,5,1],[96,72,1],[98,70,3]];
// Buildings: [left %, height %, width %, antenna?]
const CITY = [[4,20,3,0],[6,50,1.5,0],[8,25,4,0],[12,30,3,0],[13,55,3,1],[17,20,4,0],[18.5,70,1.5,0],[20,30,4,0],[21.5,80,2,1],[25,60,4,0],[28,40,4,0],[30,70,4,0],[35,65,4,1],[38,40,3,0],[42,60,2,0],[43,85,4,1],[45,40,3,0],[48,25,3,0],[50,80,4,0],[52,32,5,0],[55,55,3,1],[58,45,4,0],[61,90,4,0],[66,99,4,1],[69,30,4,0],[73.5,90,2,0],[72,70,4,0],[75,60,4,0],[80,40,4,0],[83,70,4,1],[87,60,3,1],[93,50,3,0],[91,30,4,0],[94,20,3,0],[98,35,2,0]];

const rep = (n, html) => html.repeat(n);

const sceneHTML = () => `
  <div class="rb-sky">
    <div class="rb-stars">${STARS.map(([l,t,s]) => `<div class="rb-star" style="left:${l}%;top:${t}%;transform:scale(${s})"></div>`).join('')}</div>
    <div class="rb-orbWrap"><div class="rb-orb" role="button" tabindex="0" aria-label="Toggle lights" title="Click to toggle lights"></div></div>
    <div class="rb-mountains"><div class="rb-mountain l"></div><div class="rb-mountain r"></div></div>
    <div class="rb-cityWrap"><div class="rb-city">${CITY.map(([l,h,w,a]) => `<div class="rb-building${a ? ' rb-antenna' : ''}" style="left:${l}%;height:${h}%;width:${w}%"></div>`).join('')}</div></div>
  </div>
  <div class="rb-ground">
    <div class="rb-linesWrap"><div class="rb-lines">
      <div class="rb-vlines">${rep(51, '<div class="rb-vline"></div>')}</div>
      <div class="rb-hlines">${rep(8, '<div class="rb-hline"></div>')}</div>
    </div></div>
    <div class="rb-shadow"></div>
  </div>`;

const scenes = [...document.querySelectorAll('.scene')];

scenes.forEach((scene) => {
  scene.innerHTML = sceneHTML();
  const orb = scene.querySelector('.rb-orb');
  const toggle = () => scene.classList.toggle('rb-shutdown');
  orb.addEventListener('click', toggle);
  orb.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  scene.classList.add('rb-paused');
});

// Animate only the scene that is on screen
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    e.target.classList.toggle('rb-paused', !e.isIntersecting);
  });
}, { threshold: 0.5 });
scenes.forEach((s) => observer.observe(s));
