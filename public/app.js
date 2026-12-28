(() => {
  const $ = s => document.querySelector(s);
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WHEN = new Date('2026-12-31T19:00:00+02:00'); // توقيت القاهرة
  const ar = n => Number(n).toLocaleString('ar-EG', { useGrouping: false });

  let toastTimer;
  const toast = msg => {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  };

  /* فتح الظرف */
  const gate = $('#gate'), main = $('main'), hero = $('.hero');
  main.inert = true;
  $('#open').addEventListener('click', () => {
    gate.classList.add('open');
    setTimeout(() => {
      gate.classList.add('gone');
      root.classList.remove('locked');
      main.inert = false;
      scrollTo(0, 0);
      hero.classList.add('in');
      if (!calm) petals(45);
    }, calm ? 50 : 2300);
    setTimeout(() => gate.remove(), calm ? 100 : 3100);
  }, { once: true });

  /* العد التنازلي */
  const tick = () => {
    const left = WHEN - Date.now();
    if (left <= 0) {
      $('#countdown').hidden = true;
      const done = $('#countdone');
      done.hidden = false;
      done.textContent = left > -5 * 3600e3 ? 'الليلة فرحنا' : 'بارك الله لهما';
      return;
    }
    const v = { d: left / 864e5, h: left / 36e5 % 24, m: left / 6e4 % 60, s: left / 1e3 % 60 };
    for (const k in v) $(`[data-u="${k}"]`).textContent = ar(Math.floor(v[k]));
    setTimeout(tick, 1000);
  };
  tick();

  /* التقويم */
  $('#gcal').href = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
    action: 'TEMPLATE',
    text: 'زفاف مصطفى وعلياء',
    dates: '20261231T170000Z/20261231T210000Z',
    location: 'قاعة الصاوي',
    details: 'https://maps.app.goo.gl/NYcPHZJ3ceKpJ2QJ8',
  });

  /* الخريطة */
  const url = (window.WEDDING?.mapsUrl || '').trim();
  const map = $('#map');
  if (url) map.href = url;
  else {
    $('#mapcta').textContent = 'سيُضاف موقع القاعة قريباً';
    map.tabIndex = 0;
    map.addEventListener('click', () => toast('سيُضاف موقع القاعة قريباً بإذن الله'));
  }

  $('#amen').addEventListener('click', e => {
    e.currentTarget.textContent = 'جزاكم الله خيراً';
    if (!calm) petals(50);
  });

  $('#share').addEventListener('click', async () => {
    const data = { title: 'دعوة زفاف مصطفى وعلياء', text: 'ندعوكم لحضور زفاف مصطفى وعلياء، الخميس ٣١ ديسمبر الساعة ٧ مساءً', url: location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(location.href); toast('تم نسخ رابط الدعوة'); }
    } catch (err) {
      if (err.name !== 'AbortError') toast('انسخ الرابط من شريط العنوان وأرسله');
    }
  });

  /* المؤثرات: بتلات وألعاب نارية */
  const canvas = $('#fx'), ctx = canvas.getContext('2d');
  let bits = [], running = false;
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener('resize', resize);
  const run = () => { if (!running) { running = true; requestAnimationFrame(draw); } };
  function petals(n) {
    for (let i = 0; i < n; i++) bits.push({
      x: Math.random() * innerWidth, y: -Math.random() * innerHeight * .6 - 10,
      vx: 0, vy: 1.3 + Math.random() * 2, g: 0, life: 999,
      r: 3 + Math.random() * 4, a: Math.random() * 6.3,
      c: ['#dcc39a', '#e7c3bb', '#fffdfa'][i % 3],
    });
    run();
  }
  function firework() {
    const x = innerWidth * (.18 + Math.random() * .64), y = innerHeight * (.14 + Math.random() * .3);
    const c = ['#f3d9a4', '#ffd2cc', '#ffffff'][Math.random() * 3 | 0];
    for (let i = 0; i < 34; i++) {
      const t = i / 34 * 6.283, s = 1.4 + Math.random() * 2;
      bits.push({ x, y, vx: Math.cos(t) * s, vy: Math.sin(t) * s, g: .03, life: 55 + Math.random() * 25, r: 2.2, a: 0, c });
    }
    run();
  }
  function draw() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    bits = bits.filter(p => p.life > 0 && p.y < innerHeight + 20);
    for (const p of bits) {
      if (p.g) { p.vy += p.g; p.vx *= .97; p.vy *= .97; p.life--; }
      else { p.a += .03; p.vx = Math.sin(p.a) * .7; }
      p.x += p.vx; p.y += p.vy;
      ctx.globalAlpha = Math.min(1, p.life / 30);
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.r, p.r * (p.g ? 1 : .55), p.a, 0, 6.3);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (bits.length) requestAnimationFrame(draw); else running = false;
  }

  /* زهور اللؤلؤ */
  let petal = '';
  for (let i = 0; i < 6; i++) petal += `<path transform="rotate(${i * 60})" d="M0 0C-34 -14 -38 -46 -14 -48C-7 -49 -3 -45 0 -42C3 -45 7 -49 14 -48C38 -46 34 -14 0 0Z" fill="#fffdfa" stroke="#e3d3b4" stroke-width=".8"/>`;
  for (let i = 0; i < 10; i++) petal += `<circle cx="${(Math.cos(i * .628) * 12).toFixed(1)}" cy="${(Math.sin(i * .628) * 12).toFixed(1)}" r="3" fill="#cdb386"/>`;
  document.querySelectorAll('.bloom').forEach(b => b.innerHTML = `<svg viewBox="-50 -50 100 100">${petal}<circle r="8" fill="#dcc39a"/></svg>`);

  /* مشهد العريس والعروسة */
  const hijab = window.WEDDING?.hijab !== false;
  const skin = '#f0c3a0', hair = '#2e2020';
  const face = `
    <ellipse cx="0" cy="-190" rx="31" ry="33" fill="${skin}"/>
    <path d="M-18 -189q6 -7 12 0M6 -189q6 -7 12 0" fill="none" stroke="${hair}" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="-19" cy="-178" rx="6" ry="4" fill="#e8928a" opacity=".55"/><ellipse cx="19" cy="-178" rx="6" ry="4" fill="#e8928a" opacity=".55"/>
    <path d="M-9 -175q9 10 18 0" fill="none" stroke="#8c3f3d" stroke-width="2.6" stroke-linecap="round"/>`;
  const groom = `
    <g class="leg-a"><path d="M-15 -70h13v64h-13z" fill="#1d1a24"/><path d="M-21 -8h20v8h-22q-2 -6 2 -8z" fill="#0d0b10"/></g>
    <g class="leg-b"><path d="M3 -70h13v64h-13z" fill="#1d1a24"/><path d="M2 -8h18q5 2 3 8h-21z" fill="#0d0b10"/></g>
    <path d="M-30 -146q30 -18 60 0l5 84q-35 10 -70 0z" fill="#25212e"/>
    <path d="M-13 -155L0 -108L13 -155z" fill="#fffdfa"/>
    <path d="M-14 -155L-20 -138L0 -106L-6 -135zM14 -155L20 -138L0 -106L6 -135z" fill="#14111a"/>
    <path d="M0 -146l-11 -6v12zM0 -146l11 -6v12z" fill="#6d2432"/><circle cy="-146" r="3" fill="#521a26"/>
    <circle cx="18" cy="-128" r="5" fill="#fffdfa"/><circle cx="18" cy="-128" r="2" fill="#dcc39a"/>
    <path d="M27 -142q14 26 10 58" fill="none" stroke="#25212e" stroke-width="13" stroke-linecap="round"/><circle cx="37" cy="-80" r="7" fill="${skin}"/>
    <g id="arm"><path d="M-27 -142q-13 26 -10 56" fill="none" stroke="#25212e" stroke-width="13" stroke-linecap="round"/><circle cx="-37" cy="-82" r="7" fill="${skin}"/></g>
    <rect x="-8" y="-165" width="16" height="13" fill="${skin}"/>
    <circle cx="-30" cy="-188" r="6" fill="${skin}"/><circle cx="30" cy="-188" r="6" fill="${skin}"/>
    ${face}
    <path d="M-32 -190q-6 -40 30 -40q14 -6 24 4q14 8 9 36q-6 -16 -12 -20q-20 9 -42 3q-6 5 -9 17z" fill="${hair}"/>`;
  const head = hijab
    ? `<path d="M0 -236C-44 -236 -44 -188 -40 -160Q-42 -138 -30 -128Q0 -116 30 -128Q42 -138 40 -160C44 -188 44 -236 0 -236Z" fill="#fbf7f1" stroke="#e3d6c2"/>
       ${face.replace('rx="31" ry="33"', 'rx="28" ry="31"')}
       <path d="M-28 -200q28 -26 56 0q-6 -24 -28 -24t-28 24z" fill="#efe6d6"/>`
    : `<path d="M0 -232C-44 -232 -40 -180 -46 -140q14 12 30 0h32q16 12 30 0C40 -180 44 -232 0 -232Z" fill="#4a2c22"/>
       <rect x="-7" y="-165" width="14" height="14" fill="${skin}"/>${face}
       <path d="M-32 -188q0 -38 34 -36q30 2 30 36q-14 -6 -22 -22q-14 18 -42 22z" fill="#4a2c22"/>`;
  const bride = `
    <path d="M-6 -226C-66 -214 -62 -110 -86 -22Q-40 -40 -10 -120Z" fill="#fff" opacity=".45"/>
    <path d="M-24 -140Q0 -152 24 -140L18 -106Q62 -50 74 -4Q37 10 0 2Q-37 10 -74 -4Q-62 -50 -18 -106Z" fill="#fffdfa" stroke="#e6dac6"/>
    <path d="M-18 -106Q0 -100 18 -106" fill="none" stroke="#dcc39a" stroke-width="5"/>
    <path d="M-8 -92Q-22 -46 -34 2M8 -92Q22 -46 34 2M0 -90V2" fill="none" stroke="#efe5d3" stroke-width="2"/>
    ${head}
    <path d="M-23 -136q-10 26 14 30M23 -136q10 26 -14 30" fill="none" stroke="#fffdfa" stroke-width="11" stroke-linecap="round"/>
    <g transform="translate(0 -108)"><path d="M-6 4l-4 24M6 4l5 24M0 4v26" stroke="#7b8b6a" stroke-width="3"/>
      <circle cx="-11" cy="-2" r="10" fill="#e7b7ae"/><circle cx="11" cy="-2" r="10" fill="#f3d3cb"/><circle cy="-10" r="11" fill="#c97f7c"/><circle cy="3" r="10" fill="#fbe9e3"/>
      <circle cx="-5" cy="-5" r="2.5" fill="#dcc39a"/><circle cx="6" cy="2" r="2.5" fill="#dcc39a"/></g>
    <circle cx="-9" cy="-106" r="6" fill="${skin}"/><circle cx="9" cy="-106" r="6" fill="${skin}"/>
    <path d="M-22 -222q22 -14 44 0" fill="none" stroke="#dcc39a" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/>`;

  let lights = '<path d="M-20 14Q95 74 200 22Q300 74 410 18" fill="none" stroke="#3b2c42" stroke-width="1.5"/>';
  const bez = (a, b, c, t) => (1 - t) ** 2 * a + 2 * (1 - t) * t * b + t * t * c;
  [[-20, 14, 95, 74, 200, 22], [200, 22, 300, 74, 410, 18]].forEach(([x0, y0, x1, y1, x2, y2]) => {
    for (let t = .1; t < 1; t += .16) {
      const x = bez(x0, x1, x2, t), y = bez(y0, y1, y2, t) + 6;
      lights += `<g class="bulb"><circle cx="${x}" cy="${y}" r="11" fill="#ffd98a" opacity=".22"/><circle cx="${x}" cy="${y}" r="4" fill="#ffe9b8"/></g>`;
    }
  });
  $('#scene').innerHTML = `${lights}
    <ellipse cx="195" cy="455" rx="330" ry="90" fill="#2a1f33"/>
    <ellipse cx="195" cy="380" rx="150" ry="12" fill="#dcc39a" opacity=".18"/>
    <g id="bride">${bride}</g><g id="groom">${groom}</g>
    <path id="heart" d="M0 12C-30 -6 -18 -32 0 -16C18 -32 30 -6 0 12Z" fill="#e58b86"/>`;

  const story = $('#story'), night = $('.night'), caps = [...document.querySelectorAll('.captions p')];
  const clamp = v => Math.max(0, Math.min(1, v));
  let p = 0, inView = false;
  function scene() {
    const r = story.getBoundingClientRect();
    inView = r.top < innerHeight * .2 && r.bottom > innerHeight * .8;
    p = clamp(-r.top / (r.height - $('.stage').offsetHeight));
    const walk = clamp(p / .72), ease = 1 - (1 - walk) ** 1.6;
    const step = walk < 1 ? Math.sin(walk * 34) : 0;
    const gx = 420 - ease * 180, bx = -70 + ease * 214;
    $('#groom').setAttribute('transform', `translate(${gx} ${380 - Math.abs(step) * 4})`);
    $('#bride').setAttribute('transform', `translate(${bx} ${380 - Math.abs(step) * 3}) rotate(${step * 1.5})`);
    document.querySelector('.leg-a').setAttribute('transform', `rotate(${step * 13} -8 -70)`);
    document.querySelector('.leg-b').setAttribute('transform', `rotate(${-step * 13} 9 -70)`);
    const meet = clamp((p - .68) / .14);
    $('#arm').setAttribute('transform', `rotate(${meet * 34} -27 -142)`);
    $('#heart').setAttribute('transform', `translate(192 ${135 - meet * 30}) scale(${meet * 1.3})`);
    night.style.opacity = clamp((p - .2) / .55);
    document.querySelectorAll('.bulb').forEach((b, i) => b.style.opacity = p > .25 + i * .03 ? 1 : .15);
    caps.forEach(c => c.classList.toggle('on', p >= +c.dataset.from && p < +c.dataset.to));
  }
  let queued = false;
  addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; scene(); });
  }, { passive: true });
  addEventListener('resize', scene);
  scene();

  /* تلميح السحب يختفي مع أول تمرير */
  const hint = $('.scroll-hint');
  addEventListener('scroll', () => hint.classList.toggle('away', scrollY > 10), { passive: true });
  if (!calm) setInterval(() => { if (inView && p > .78 && !document.hidden) firework(); }, 750);
})();
