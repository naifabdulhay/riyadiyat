// مختبر: الكرة والبرج (طاقة الوضع والحركة)، ومحققة الطاقة (أشكال الطاقة)
const { ctl, out, fig, side } = K.layout(root);
out.setAttribute('aria-live', 'off');
const S = K.svgIn(fig, 480, 400, 'برج تسقط منه كرة، ومشهد غرفة فيه أشكال الطاقة');
const sv = (t, a, p) => K.sv(t, a, p || S);
const g = 9.8;
let mode = 'drop', m = 1, h = 5, y = 0, v = 0, falling = false, seen = { drop: 0, hmax: 0, heavy: 0, mid: 0, forms: 0 }, found = new Set();
sv('rect', { x: 0, y: 0, width: 480, height: 400, fill: '#fffaf0' });
// ---- البرج
const G1 = sv('g', {});
const GROUND = 360, PX = 22; // بكسل لكل متر
sv('rect', { x: 0, y: GROUND, width: 480, height: 40, fill: '#cfe9c4' }, G1);
const tower = sv('rect', { x: 60, width: 60, rx: 4, fill: '#d9ccff', stroke: '#2d2552', 'stroke-width': 2.2 }, G1);
for (let k = 0; k <= 10; k += 2) { sv('line', { x1: 120, x2: 128, y1: GROUND - k * PX, y2: GROUND - k * PX, stroke: '#2d2552', 'stroke-width': 1.6 }, G1); K.stext(G1, 140, GROUND - k * PX + 4, k + ' م', { size: 10.5, anchor: 'start' }); }
const ball = sv('circle', { cx: 200, fill: '#f2716b', stroke: '#2d2552', 'stroke-width': 2.2 }, G1);
const bars = [['طاقة الوضع', '#f7b538'], ['الطاقة الحركية', '#f2716b'], ['المجموع', '#8b6ee8']].map((b, i) => { const x = 290 + i * 62; sv('rect', { x, y: 60, width: 40, height: 280, rx: 8, fill: '#ffffff', stroke: '#e7e1f6', 'stroke-width': 1.5 }, G1); const r = sv('rect', { x: x + 4, width: 32, rx: 6, fill: b[1] }, G1); K.stext(G1, x + 20, 356, b[0], { size: 10.5 }); const tv = K.stext(G1, x + 20, 50, '', { size: 11, bold: true }); return { r, tv }; });
// ---- المحققة
const G2 = sv('g', {});
sv('rect', { x: 20, y: 20, width: 440, height: 320, rx: 20, fill: '#f4f0ff', stroke: '#e7e1f6', 'stroke-width': 1.5 }, G2);
sv('rect', { x: 20, y: 270, width: 440, height: 70, fill: '#ecdcc6' }, G2);
const ITEMS = [
  { k: 'radiant', x: 390, y: 70, ic: '☀️', nm: 'الشمس من النافذة', f: 'إشعاعية: ضوء الشمس يحمل الطاقة.' },
  { k: 'chem', x: 90, y: 245, ic: '🍎', nm: 'تفاحة', f: 'كيميائية: مخزونة في روابط مكونات الطعام.' },
  { k: 'elec', x: 200, y: 110, ic: '🔌', nm: 'شاحن متصل', f: 'كهربائية: يحملها التيار في السلك.' },
  { k: 'kin', x: 300, y: 300, ic: '🚗', nm: 'لعبة سيارة تتحرك', f: 'حركية: الجسم يتحرك.' },
  { k: 'pot', x: 110, y: 90, ic: '📚', nm: 'كتب على رف عالٍ', f: 'وضع: مختزنة بسبب الارتفاع.' },
  { k: 'therm', x: 260, y: 230, ic: '☕', nm: 'كوب شاي ساخن', f: 'حرارية: جسيماته سريعة الحركة.' },
];
sv('rect', { x: 330, y: 40, width: 110, height: 90, rx: 8, fill: '#d3ebff', stroke: '#2d2552', 'stroke-width': 2 }, G2);
sv('rect', { x: 60, y: 112, width: 110, height: 10, rx: 3, fill: '#c98a4b', stroke: '#2d2552', 'stroke-width': 1.6 }, G2);
sv('rect', { x: 210, y: 250, width: 110, height: 14, rx: 4, fill: '#c98a4b', stroke: '#2d2552', 'stroke-width': 1.6 }, G2);
const tip = K.stext(G2, 240, 372, 'اضغطي على كل شيء في الغرفة لتكشفي شكل الطاقة فيه', { size: 13, bold: true });
ITEMS.forEach(it => {
  const gg = sv('g', { style: 'cursor:pointer' }, G2);
  const halo = sv('circle', { cx: it.x, cy: it.y, r: 30, fill: '#ffffff', stroke: '#8b6ee8', 'stroke-width': 2, 'stroke-dasharray': '5 5', opacity: 0.9 }, gg);
  K.stext(gg, it.x, it.y + 12, it.ic, { size: 32 });
  gg.addEventListener('click', () => { found.add(it.k); halo.setAttribute('stroke', '#2fb490'); halo.setAttribute('stroke-dasharray', ''); halo.setAttribute('fill', '#e2f7ef'); tip.set(it.nm + ' ← ' + it.f); K.burst(fig, it.x / 480 * fig.clientWidth, it.y / 400 * fig.clientHeight); upd(); });
});
// التحكم
K.seg(ctl, { label: 'النشاط', options: [['drop', '🏀 الكرة والبرج'], ['hunt', '🔍 محققة الطاقة']], value: mode }, v => { mode = v; upd(); });
const sm = K.slider(ctl, { label: 'كتلة الكرة', min: 0.5, max: 5, step: 0.5, value: m, fmt: v => v + ' كجم' }, v => { m = v; reset(); });
const sh = K.slider(ctl, { label: 'ارتفاع البرج', min: 1, max: 10, step: 1, value: h, fmt: v => v + ' م' }, v => { h = v; reset(); });
const row = K.el('div'); row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap'; ctl.appendChild(row);
const dB = K.el('button', 'btn p', '⬇ أسقطي الكرة'), pB = K.el('button', 'btn', '⏸ أوقفي لحظة'), rB = K.el('button', 'btn', '↺ أعيديها'); [dB, pB, rB].forEach(b => { b.type = 'button'; row.appendChild(b); });
dB.addEventListener('click', () => { if (y >= h - 0.01) falling = true; else if (!falling && y > 0) falling = true; });
pB.addEventListener('click', () => { if (falling) { falling = false; if (y > h * 0.2 && y < h * 0.8) seen.mid = 1; upd(); } });
rB.addEventListener('click', reset);
function reset() { y = h; v = 0; falling = false; upd(); }
const M = K.mission(side, [
  { t: 'أسقطي الكرة وراقبي تحول الطاقة', ok: s => s.drop },
  { t: 'أسقطيها من أعلى ارتفاع (10 م)', ok: s => s.hmax },
  { t: 'أسقطي كرة كتلتها 4 كجم أو أكثر', ok: s => s.heavy },
  { t: 'أوقفيها في منتصف الطريق تقريبًا: ماذا تلاحظين في العمودين؟', ok: s => s.mid },
  { t: 'اكشفي أشكال الطاقة الستة في الغرفة', ok: s => s.forms }
]);
K.loop(fig, (dt) => {
  if (mode !== 'drop' || !falling) return;
  v += g * dt * 0.75; y -= v * dt * 0.75;
  if (y <= 0) { y = 0; falling = false; seen.drop = 1; if (h >= 10) seen.hmax = 1; if (m >= 4) seen.heavy = 1; }
  draw();
});
function draw() {
  const r = 10 + m * 2.4, PE = m * g * y, KE = m * g * (h - y), TOT = m * g * h, scale = 260 / (5 * g * 10);
  tower.setAttribute('y', GROUND - h * PX); tower.setAttribute('height', h * PX);
  ball.setAttribute('r', r); ball.setAttribute('cy', GROUND - y * PX - r);
  [PE, KE, TOT].forEach((val, i) => { const H = val * scale; bars[i].r.setAttribute('y', 336 - H); bars[i].r.setAttribute('height', Math.max(0, H)); bars[i].tv.set(Math.round(val) + ' J'); });
  out.innerHTML = '<div class="big">الارتفاع الآن: ' + K.fmt(y, 2) + ' م</div><div>طاقة الوضع ≈ ' + Math.round(PE) + ' جول · الحركية ≈ ' + Math.round(KE) + ' جول</div><div class="verdict">' +
    (y >= h - 0.01 ? 'الكرة ساكنة في الأعلى: كل طاقتها طاقة وضع، وطاقتها الحركية صفر.' : y <= 0 ? 'قبل لمس الأرض مباشرة: تحولت طاقة الوضع كلها تقريبًا إلى طاقة حركية.' : 'في أثناء السقوط: تقل طاقة الوضع وتزداد الحركية، ومجموعهما ثابت.') + '</div>';
  M.check(seen);
}
function upd() {
  const D = mode === 'drop';
  G1.style.display = D ? '' : 'none'; G2.style.display = D ? 'none' : '';
  [sm.el, sh.el, row].forEach(e => e.style.display = D ? '' : 'none');
  if (found.size >= 6) seen.forms = 1;
  if (D) draw();
  else { out.innerHTML = '<div class="big">اكتشفتِ ' + found.size + ' من 6 أشكال</div><div class="verdict">الطاقة في كل مكان؛ تختلف أشكالها وتتحول من شكل إلى آخر.</div>'; M.check(seen); }
}
reset();
