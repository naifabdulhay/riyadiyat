// مختبر منحنى التسخين: 100 جرام من الماء من الجليد إلى البخار وبالعكس
const { ctl, out, fig, side } = K.layout(root);
out.setAttribute('aria-live', 'off');
const S = K.svgIn(fig, 480, 400, 'منحنى تسخين الماء وجسيماته ومقياس حرارة');
const sv = (t, a, p) => K.sv(t, a, p || S);
const m = 100, cI = 2.1, cW = 4.18, cS = 2.0, LF = 334, LV = 2260; // جول لكل جرام
const E1 = m * cI * 20, E2 = E1 + m * LF, E3 = E2 + m * cW * 100, E4 = E3 + m * LV, E5 = E4 + m * cS * 20, EMAX = E5;
let E = 0, P = 0, power = 600, seen = { melt: 0, flat: 0, boil: 0, steam: 0, refreeze: 0 }, wasSteam = false, meltStart = null;
function state(e) {
  if (e < E1) return { T: -20 + e / (m * cI), ph: 'جليد', f: 0 };
  if (e < E2) return { T: 0, ph: 'جليد يذوب', f: (e - E1) / (m * LF) };
  if (e < E3) return { T: (e - E2) / (m * cW), ph: 'ماء', f: 1 };
  if (e < E4) return { T: 100, ph: 'ماء يغلي', f: 1 + (e - E3) / (m * LV) };
  return { T: 100 + (e - E4) / (m * cS), ph: 'بخار', f: 2 };
}
sv('rect', { x: 0, y: 0, width: 480, height: 400, fill: '#fffaf0' });
// الرسم البياني
const GX = 60, GY = 200, GW = 400, GH = 170;
sv('rect', { x: 10, y: 10, width: 460, height: 230, rx: 16, fill: '#ffffff', stroke: '#e7e1f6', 'stroke-width': 1.5 });
sv('line', { x1: GX, y1: GY, x2: GX + GW, y2: GY, stroke: '#5b5475', 'stroke-width': 1.6 }); sv('line', { x1: GX, y1: GY, x2: GX, y2: GY - GH, stroke: '#5b5475', 'stroke-width': 1.6 });
const gy = T => GY - (T + 20) / 140 * GH, gx = e => GX + e / EMAX * GW;
[0, 100].forEach(T => { sv('line', { x1: GX, y1: gy(T), x2: GX + GW, y2: gy(T), stroke: '#d9d3ee', 'stroke-dasharray': '4 4' }); K.stext(S, GX - 6, gy(T) + 4, String(T), { size: 11, anchor: 'end' }); });
K.stext(S, GX - 6, gy(-20) + 4, '−20', { size: 11, anchor: 'end' }); K.stext(S, GX - 6, gy(120) + 4, '120', { size: 11, anchor: 'end' });
K.stext(S, 32, 26, '°س', { size: 12, bold: true }); K.stext(S, GX + GW / 2, GY + 22, 'الطاقة المضافة مع الزمن', { size: 11.5, fill: '#5b5475' });
const full = sv('polyline', { points: [0, E1, E2, E3, E4, E5].map(e => gx(e).toFixed(1) + ',' + gy(state(Math.min(e, EMAX - 1)).T).toFixed(1)).join(' '), fill: 'none', stroke: '#e7e1f6', 'stroke-width': 3 });
const trace = sv('polyline', { points: '', fill: 'none', stroke: '#f2716b', 'stroke-width': 4, 'stroke-linejoin': 'round' });
const dot = sv('circle', { r: 7, fill: '#f2716b', stroke: '#2d2552', 'stroke-width': 2 });
// الجسيمات
sv('rect', { x: 150, y: 260, width: 180, height: 130, rx: 14, fill: '#eef8ff', stroke: '#2d2552', 'stroke-width': 2.4 });
const parts = []; for (let i = 0; i < 20; i++) parts.push({ c: sv('circle', { r: 8, fill: '#4aa8f0', stroke: '#2d2552', 'stroke-width': 1.4 }), x: 0, y: 0, vx: (Math.random() - .5) * 120, vy: (Math.random() - .5) * 120 });
const phL = K.stext(S, 240, 254, '', { size: 14, bold: true });
// المقياس واللهب
sv('rect', { x: 40, y: 262, width: 18, height: 110, rx: 9, fill: '#fff', stroke: '#2d2552', 'stroke-width': 2 }); sv('circle', { cx: 49, cy: 378, r: 14, fill: '#e5484d', stroke: '#2d2552', 'stroke-width': 2 });
const merc = sv('rect', { x: 45, width: 8, rx: 4, fill: '#e5484d' });
const tL = K.stext(S, 100, 330, '', { size: 18, bold: true });
const fl = sv('g', {}); sv('path', { d: 'M400 392 C376 392 378 360 400 336 C422 360 424 392 400 392Z', fill: '#f2716b', stroke: '#2d2552', 'stroke-width': 1.6, class: 'a-flick' }, fl);
const sn = K.stext(S, 400, 375, '❄️', { size: 30 });
// التحكم
const seg = K.seg(ctl, { label: 'ماذا تفعلين؟', options: [['heat', '🔥 سخّني'], ['stop', '⏸ أوقفي'], ['cool', '❄️ برّدي']], value: 'stop' }, v => { P = v === 'heat' ? 1 : v === 'cool' ? -1 : 0; });
K.slider(ctl, { label: 'قوة المصدر (سرعة التجربة)', min: 200, max: 1200, step: 50, value: power, fmt: v => v + ' واط' }, v => { power = v; });
const rb = K.el('button', 'btn', '↺ من جديد: 100 جرام جليد عند −20 °س'); rb.type = 'button'; ctl.appendChild(rb);
rb.addEventListener('click', () => { E = 0; P = 0; seg.v = 'stop'; pts.length = 0; wasSteam = false; meltStart = null; });
const pts = [];
const M = K.mission(side, [
  { t: 'سخّني الجليد حتى يبدأ الانصهار', ok: s => s.melt },
  { t: 'لاحظي ثبات الدرجة عند 0 °س طوال الانصهار', ok: s => s.flat },
  { t: 'أوصلي الماء إلى الغليان', ok: s => s.boil },
  { t: 'حوّلي الماء كله إلى بخار', ok: s => s.steam },
  { t: 'برّدي البخار حتى يتكثف ثم يتجمد من جديد', ok: s => s.refreeze }
]);
let acc = 0;
K.loop(fig, (dt, tt) => {
  if (P) { E = Math.max(0, Math.min(EMAX, E + P * power * dt * 40)); if ((E === 0 && P < 0) || (E === EMAX && P > 0)) { P = 0; seg.v = 'stop'; } }
  const s = state(E);
  if (s.ph === 'جليد يذوب') { seen.melt = 1; if (meltStart == null) meltStart = E; if (E >= E2 - 200 && meltStart <= E1 + 3000) seen.flat = 1; }
  if (s.ph === 'ماء يغلي') seen.boil = 1;
  if (E >= E4) { seen.steam = 1; wasSteam = true; }
  if (wasSteam && E < E1) seen.refreeze = 1;
  // جسيمات
  const amp = 2 + (s.T + 20) / 140 * 6, liquidFrac = Math.min(1, s.f), gasFrac = Math.max(0, s.f - 1);
  parts.forEach((p, i) => {
    const mode = (i / 20) < gasFrac ? 'g' : (i / 20) < liquidFrac ? 'l' : 's';
    if (mode === 's') { const c = i % 5, r = Math.floor(i / 5); p.x = 200 + c * 20 + Math.sin(tt * 18 + i) * amp * 0.4; p.y = 375 - r * 19 + Math.cos(tt * 16 + i) * amp * 0.4; }
    else { const sp = mode === 'g' ? 3 : 1; p.x += p.vx * dt * sp; p.y += p.vy * dt * sp; const top = mode === 'g' ? 270 : 320;
      if (p.x < 160) { p.x = 160; p.vx = Math.abs(p.vx); } if (p.x > 320) { p.x = 320; p.vx = -Math.abs(p.vx); } if (p.y < top) { p.y = top; p.vy = Math.abs(p.vy); } if (p.y > 380) { p.y = 380; p.vy = -Math.abs(p.vy); } }
    p.c.setAttribute('cx', p.x.toFixed(1)); p.c.setAttribute('cy', p.y.toFixed(1)); p.c.setAttribute('fill', mode === 's' ? '#9fd3ff' : mode === 'l' ? '#4aa8f0' : '#ff8fb8');
  });
  acc += dt; if (acc > 0.1) { acc = 0; draw(s); }
});
function draw(s) {
  const last = pts[pts.length - 1]; if (!last || Math.abs(last[0] - E) > 300) pts.push([E, s.T]);
  trace.setAttribute('points', pts.map(p => gx(p[0]).toFixed(1) + ',' + gy(p[1]).toFixed(1)).join(' '));
  dot.setAttribute('cx', gx(E)); dot.setAttribute('cy', gy(s.T));
  const h = (s.T + 20) / 140 * 96; merc.setAttribute('y', 368 - h); merc.setAttribute('height', h + 8);
  tL.set(K.fmt(s.T, 3) + ' °س'); phL.set(s.ph);
  fl.style.display = P > 0 ? '' : 'none'; sn.style.display = P < 0 ? '' : 'none';
  const exp = { 'جليد': 'الجسيمات تهتز في أماكنها، وتزداد سرعة اهتزازها مع التسخين.', 'جليد يذوب': 'المادة تكتسب طاقة لكن درجة حرارتها ثابتة عند 0 °س: الطاقة تفك الترابط بين الجسيمات.', 'ماء': 'الجسيمات تنزلق وتتحرك أسرع كلما ارتفعت درجة الحرارة.', 'ماء يغلي': 'غليان عند 100 °س: الدرجة ثابتة حتى يتحول الماء كله إلى بخار.', 'بخار': 'جسيمات البخار متباعدة وسريعة جدًّا.' }[s.ph];
  out.innerHTML = '<div class="big">' + s.ph + ' · ' + K.fmt(s.T, 3) + ' °س</div><div>الطاقة المضافة: ' + K.fmt(E / 1000, 3) + ' كيلوجول</div><div class="verdict">' + exp + (P < 0 && (s.ph === 'ماء يغلي' || s.ph === 'جليد يذوب') ? ' (والآن المادة تفقد طاقة: ' + (s.ph === 'ماء يغلي' ? 'تكثّف' : 'تجمّد') + ')' : '') + '</div>';
  M.check(seen);
}
draw(state(0));
