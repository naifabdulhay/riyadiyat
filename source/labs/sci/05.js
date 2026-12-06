// مختبر: صندوق الجسيمات (حالات المادة والانضغاط) وسباق اللزوجة
const { ctl, out, fig, side } = K.layout(root);
out.setAttribute('aria-live', 'off');
const S = K.svgIn(fig, 480, 400, 'صندوق جسيمات ومسارات سباق السوائل');
const sv = (t, a, p) => K.sv(t, a, p || S);
let blocked = false, mode = 'state', st = 'solid', shape = 'tall', piston = 1, T = 20, seen = { solid: 0, liquid: 0, gas: 0, shape: 0, comp: 0, tryL: 0, race: 0, hot: 0 };
sv('rect', { x: 0, y: 0, width: 480, height: 400, fill: '#fbf8ff' });
// ---- الحالات
const G1 = sv('g', {});
const box = sv('rect', { fill: '#eef8ff', 'fill-opacity': 0.5, stroke: '#2d2552', 'stroke-width': 3, rx: 6 }, G1);
const pist = sv('g', {}, G1); const pr = sv('rect', { height: 16, rx: 4, fill: '#b8b3cc', stroke: '#2d2552', 'stroke-width': 2 }, pist); const ph = sv('rect', { width: 14, height: 60, fill: '#b8b3cc', stroke: '#2d2552', 'stroke-width': 2 }, pist);
const N = 42, P = []; for (let i = 0; i < N; i++) P.push({ x: 0, y: 0, vx: 0, vy: 0, c: sv('circle', { r: 9, fill: '#8b6ee8', stroke: '#2d2552', 'stroke-width': 1.6 }, G1) });
const COL = { solid: '#4aa8f0', liquid: '#2fb490', gas: '#ff8fb8' };
const capS = K.stext(G1, 240, 384, '', { size: 14, bold: true });
// ---- اللزوجة
const G2 = sv('g', {});
const LQ = [['الماء', '#86cdf5', 1, 1.0], ['زيت الطبخ', '#f7c234', 60, 0.35], ['العسل', '#c97a1c', 4000, 0.08]];
const lanes = LQ.map((q, i) => { const y = 80 + i * 105; sv('path', { d: `M60 ${y} L420 ${y + 60}`, stroke: '#2d2552', 'stroke-width': 4, 'stroke-linecap': 'round' }, G2); const b = sv('ellipse', { rx: 16, ry: 10, fill: q[1], stroke: '#2d2552', 'stroke-width': 2 }, G2); K.stext(G2, 40, y + 6, q[0], { size: 13, bold: true, anchor: 'end' }); const tt = K.stext(G2, 440, y + 62, '', { size: 12, anchor: 'start' }); return { y, b, tt, s: 0, done: 0 }; });
sv('line', { x1: 420, y1: 40, x2: 420, y2: 380, stroke: '#f2716b', 'stroke-width': 2, 'stroke-dasharray': '6 6' }, G2);
K.stext(G2, 420, 30, 'خط النهاية', { size: 12, fill: '#f2716b' });
const capV = K.stext(G2, 240, 392, '', { size: 13, bold: true });
let racing = false, raceT = 0, results = {};
// التحكم
const modeSeg = K.seg(ctl, { label: 'النشاط', options: [['state', '📦 صندوق الجسيمات'], ['visc', '🏁 سباق اللزوجة']], value: mode }, v => { mode = v; upd(); });
const stC = K.seg(ctl, { label: 'حالة المادة', options: [['solid', 'صلبة'], ['liquid', 'سائلة'], ['gas', 'غازية']], value: st }, v => { st = v; piston = 1; pSl.v = 100; init(); upd(); });
const shC = K.seg(ctl, { label: 'شكل الوعاء', options: [['tall', 'طويل ضيق'], ['wide', 'عريض قصير']], value: shape }, v => { shape = v; if (st === 'liquid') seen.shape = 1; init(); upd(); });
const pSl = K.slider(ctl, { label: 'المكبس: حجم الوعاء', min: 30, max: 100, step: 1, value: 100, fmt: v => v + '٪' }, v => {
  const want = v / 100, lim = st === 'gas' ? 0.3 : minFrac();
  blocked = want < lim; piston = blocked ? lim : want; if (blocked) { pSl.v = Math.round(lim * 100); if (st === 'liquid') seen.tryL = 1; }
  if (st === 'gas' && piston <= 0.5) seen.comp = 1; upd(); });
const tSl = K.slider(ctl, { label: 'درجة حرارة السوائل', min: 0, max: 80, step: 1, value: T, fmt: v => v + ' °س' }, v => { T = v; upd(); });
const goB = K.el('button', 'btn p', '🏁 ابدئي السباق'); goB.type = 'button'; ctl.appendChild(goB);
goB.addEventListener('click', () => { lanes.forEach(l => { l.s = 0; l.done = 0; }); results = {}; racing = true; raceT = 0; upd(); });
function dims() { return shape === 'tall' ? { w: 180, h: 300 } : { w: 340, h: 170 }; }
function minFrac() { const d = dims(), cols = Math.floor((d.w - 10) / 20), ch = st === 'solid' ? 130 : Math.ceil(N / cols) * 19 + 12; return Math.min(1, (ch + 22) / d.h); }
function geom() { const d = dims(), x = 240 - d.w / 2, bottom = 360, top = bottom - d.h, ptop = bottom - d.h * piston; return { x, w: d.w, bottom, top, ptop }; }
function init() {
  const g = geom(); const cols = Math.floor((g.w - 10) / 20);
  P.forEach((p, i) => {
    if (st === 'solid') { const c = i % 7, r = Math.floor(i / 7); p.hx = 240 - 3 * 20 + c * 20; p.hy = g.bottom - 12 - r * 20; p.x = p.hx; p.y = p.hy; }
    else if (st === 'liquid') { const c = i % cols, r = Math.floor(i / cols); p.x = g.x + 14 + c * 20 + (r % 2) * 6; p.y = g.bottom - 12 - r * 19; p.vx = (Math.random() - 0.5) * 60; p.vy = 0; }
    else { p.x = g.x + 15 + Math.random() * (g.w - 30); p.y = g.ptop + 15 + Math.random() * (g.bottom - g.ptop - 30); const a = Math.random() * 6.28; p.vx = 160 * Math.cos(a); p.vy = 160 * Math.sin(a); }
    p.c.setAttribute('fill', COL[st]);
  });
}
K.loop(fig, (dt, tt) => {
  if (mode === 'state') {
    const g = geom();
    P.forEach((p, i) => {
      if (st === 'solid') { p.x = p.hx + Math.sin(tt * 17 + i) * 1.6; p.y = p.hy + Math.cos(tt * 15 + i * 2) * 1.6; }
      else if (st === 'liquid') {
        p.vy += 500 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < g.x + 10) { p.x = g.x + 10; p.vx = Math.abs(p.vx); } if (p.x > g.x + g.w - 10) { p.x = g.x + g.w - 10; p.vx = -Math.abs(p.vx); }
        if (p.y > g.bottom - 10) { p.y = g.bottom - 10; p.vy = -Math.abs(p.vy) * 0.2; }
        p.vx += (Math.random() - 0.5) * 400 * dt;
        p.vx = Math.max(-90, Math.min(90, p.vx));
      } else {
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < g.x + 10) { p.x = g.x + 10; p.vx = Math.abs(p.vx); } if (p.x > g.x + g.w - 10) { p.x = g.x + g.w - 10; p.vx = -Math.abs(p.vx); }
        if (p.y < g.ptop + 10) { p.y = g.ptop + 10; p.vy = Math.abs(p.vy); } if (p.y > g.bottom - 10) { p.y = g.bottom - 10; p.vy = -Math.abs(p.vy); }
      }
    });
    if (st === 'liquid') { // دفع خفيف لمنع التراكب
      for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) { const A = P[a], B = P[b], dx = B.x - A.x, dy = B.y - A.y, d2 = dx * dx + dy * dy; if (d2 < 324 && d2 > 0.01) { const d = Math.sqrt(d2), k = (18 - d) / 2 / d; A.x -= dx * k; A.y -= dy * k; B.x += dx * k; B.y += dy * k; } }
    }
    P.forEach(p => { p.c.setAttribute('cx', p.x.toFixed(1)); p.c.setAttribute('cy', p.y.toFixed(1)); });
  } else if (racing) {
    raceT += dt;
    lanes.forEach((l, i) => { if (l.done) return; const v = 0.32 * LQ[i][3] * visc(i); l.s = Math.min(1, l.s + v * dt); if (l.s >= 1) { l.done = 1; results[i] = raceT; } });
    if (lanes.every(l => l.done) || raceT > 25) { racing = false; seen.race = 1; if (T >= 60 && results[2] && results[2] < 14) seen.hot = 1; upd(); }
    drawLanes();
  }
});
function visc(i) { return i === 0 ? 1 + T / 120 : i === 1 ? 1 + T / 40 : Math.exp(T / 40); }
function drawLanes() { lanes.forEach((l, i) => { const x = 60 + 360 * l.s, y = l.y + 60 * l.s - 12; l.b.setAttribute('cx', x); l.b.setAttribute('cy', y); l.tt.set(results[i] != null ? K.fmt(results[i], 2) + ' ث' : ''); }); }
const M = K.mission(side, [
  { t: 'شاهدي جسيمات الحالات الثلاث', ok: s => s.solid && s.liquid && s.gas },
  { t: 'غيّري شكل وعاء السائل ولاحظي ثبات حجمه', ok: s => s.shape },
  { t: 'اضغطي الغاز إلى نصف حجمه أو أقل', ok: s => s.comp },
  { t: 'حاولي ضغط السائل بالمكبس', ok: s => s.tryL },
  { t: 'سخّني السوائل إلى 60 °س أو أكثر، وأعيدي السباق', ok: s => s.hot }
]);
function upd() {
  const S1 = mode === 'state';
  G1.style.display = S1 ? '' : 'none'; G2.style.display = S1 ? 'none' : '';
  [stC.el, shC.el, pSl.el].forEach(e => e.style.display = S1 ? '' : 'none'); [tSl.el, goB].forEach(e => e.style.display = S1 ? 'none' : '');
  seen[st] = 1;
  const g = geom();
  box.setAttribute('x', g.x); box.setAttribute('y', g.top); box.setAttribute('width', g.w);   box.setAttribute('height', g.bottom - g.top);
  pr.setAttribute('x', g.x + 3); pr.setAttribute('width', g.w - 6); pr.setAttribute('y', g.ptop - 16); ph.setAttribute('x', 233); ph.setAttribute('y', g.ptop - 76);
  capS.set({ solid: 'صلب: الجسيمات تهتز في أماكنها', liquid: 'سائل: الجسيمات تنزلق وتأخذ شكل الوعاء', gas: 'غاز: الجسيمات تملأ الوعاء كله' }[st]);
  capV.set(T < 10 ? 'السوائل باردة: اللزوجة عالية' : T >= 60 ? 'السوائل ساخنة: اللزوجة أقل' : 'درجة حرارة الغرفة تقريبًا');
  if (!S1) drawLanes();
  let h;
  if (S1) h = '<div class="big">' + { solid: 'الحالة الصلبة', liquid: 'الحالة السائلة', gas: 'الحالة الغازية' }[st] + '</div><div>حجم الوعاء: ' + Math.round(piston * 100) + '٪</div><div class="verdict">' + (st === 'gas' ? (piston < 0.95 ? 'انضغط الغاز لأن بين جسيماته فراغات كبيرة؛ صارت تصطدم بالجدران أكثر.' : 'جسيمات الغاز متباعدة وسريعة، وتنتشر لتملأ الوعاء كله. حرّكي المكبس.') : st === 'liquid' ? (blocked ? 'توقف المكبس! جسيمات السائل متقاربة فلا ينضغط تقريبًا.' : 'السائل يأخذ شكل الوعاء ويبقى حجمه ثابتًا. جرّبي الوعاء الآخر.') : 'الصلب يحتفظ بشكله وحجمه في أي وعاء؛ جسيماته مترابطة بقوة.') + '</div>';
  else h = '<div class="big">سباق اللزوجة عند ' + T + ' °س</div>' + (Object.keys(results).length ? '<div>' + LQ.map((q, i) => q[0] + ': ' + (results[i] != null ? K.fmt(results[i], 2) + ' ث' : 'لم يصل') ).join(' · ') + '</div>' : '') + '<div class="verdict">' + (T >= 60 ? 'التسخين قلّل لزوجة العسل كثيرًا، فصار يجري أسرع.' : 'كلما زادت اللزوجة زادت مقاومة السائل للجريان: العسل أبطأها.') + '</div>';
  out.innerHTML = h;
  M.check(seen);
}
init(); upd();
