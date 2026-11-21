(() => {
  const section = document.getElementById('services');
  const track   = section.querySelector('.services__track');
  const items   = [...section.querySelectorAll('.service-item')];
  const panels  = [...section.querySelectorAll('.panel')];
  const mobile  = window.matchMedia('(max-width: 800px)');
  const count   = items.length;

  const GAP    = 28;                // space between a finished card and the next one
  const PEEK   = 40;                // how much of the next card shows at the bottom
  let STEP     = 380;               // px each card travels per step — measured from the tallest card in measure()
  const wrap   = section.querySelector('.services__panels');
  const FROM   = [181, 181, 181];   // inactive text colour (rgb)
  const TO     = [17, 17, 17];      // active text colour (rgb)
  const SMOOTH = 0.12;              // 0..1 — lower = smoother / laggier

  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const mix   = (a, b, t) => Math.round(a + (b - a) * t);

  // p is the "position" in steps: -1 = nothing yet (first card waiting below), 0 = card 1 in place ... count-1 = last card in place
  let target = -1, p = -1;

  function measure() {
    const tallest = Math.max(...panels.map(el => el.offsetHeight));
    STEP = tallest + GAP;                         // a card never gets covered by the next one
    wrap.style.height = (STEP + PEEK) + 'px';
  }

  function render(p) {
    items.forEach((el, i) => {
      const a = clamp(p - i + 1, 0, 1);                       // 0 -> 1 as this service becomes active
      el.style.color = `rgb(${mix(FROM[0], TO[0], a)},${mix(FROM[1], TO[1], a)},${mix(FROM[2], TO[2], a)})`;
      el.style.transform = `translateX(${(1 - a) * 6}px)`;
      el.setAttribute('aria-selected', Math.round(p) === i);
    });

    panels.forEach((el, i) => {
      const d = i - p;                                        // >0 below, 0 in place, <0 already passed
      const y  = d >= 0 ? d * STEP : d * 40;                  // passed cards drift up slowly while the new one covers them
      const op = d >= 0 ? 1 : clamp(1 + d * 1.1, 0, 1);      // and fade out
      el.style.transform = `translateY(${y}px)`;
      el.style.opacity = op;
      el.style.zIndex = i;                                    // later cards sit on top
      el.style.visibility = d > 1.5 || d < -1.2 ? 'hidden' : 'visible';
    });
  }

  function readScroll() {
    if (mobile.matches) return;
    const scrollable = track.offsetHeight - window.innerHeight;
    const t = clamp(-track.getBoundingClientRect().top / scrollable, 0, 1);
    target = -1 + t * (count);                                // -1 .. count-1
  }

  function loop() {
    p += (target - p) * SMOOTH;
    if (Math.abs(target - p) < 0.001) p = target;
    render(p);
    requestAnimationFrame(loop);
  }

  items.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      if (mobile.matches) { target = i; return; }
      const scrollable = track.offsetHeight - window.innerHeight;
      const top = track.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + scrollable * ((i + 1) / count) });
    });
  });

  window.addEventListener('scroll', readScroll, { passive: true });
  window.addEventListener('resize', () => { measure(); readScroll(); });
  window.addEventListener('load', measure);
  mobile.addEventListener('change', () => { target = mobile.matches ? 0 : -1; readScroll(); });

  measure();
  if (mobile.matches) { target = 0; } else { readScroll(); }
  p = target;
  loop();
})();
