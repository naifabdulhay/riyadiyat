// مختبر الذوبان: غير مشبع، مشبع، فوق مشبع، وعوامل سرعة الذوبان
const { ctl, out, fig, side } = K.layout(root);
out.setAttribute('aria-live', 'off');
const S = K.svgIn(fig, 480, 400, 'كأس فيها 100 جرام ماء ورسم الذائبية');
const sv = (t, a, p) => K.sv(t, a, p || S);
const SOL = { sugar: { name: 'السكر', T: [0, 20, 40, 60, 80, 100], v: [179, 204, 238, 287, 362, 487], col: '#ffffff', step: 50, max: 520 },
  salt: { name: 'ملح الطعام', T: [0, 20, 40, 60, 80, 100], v: [35.7, 36, 36.6, 37.3, 38.4, 39.8], col: '#cfe8ff', step: 10, max: 60 } };
let sub = 'sugar', T = 25, added = 0, dis = 0, stir = false, crush = false, superS = false, seen = { un: 0, sat: 0, fast: 0, hot: 0, sup: 0, seed: 0 };
const sol = (k, t) => { const s = SOL[k]; for (let i = 0; i < 5; i++) if (t <= s.T[i + 1]) return s.v[i] + (s.v[i + 1] - s.v[i]) * (t - s.T[i]) / (s.T[i + 1] - s.T[i]); return s.v[5]; };
// الكأس
sv('rect', { x: 0, y: 0, width: 480, height: 400, fill: '#f5fbff' });
const BX = 40, BY = 120, BW = 170, BH = 210;
const liq = sv('rect', { x: BX + 4, y: BY + 60, width: BW - 8, height: BH - 64, rx: 10, fill: '#86cdf5', opacity: 0.75 });
const dots = sv('g', {}), heap = sv('g', {});
sv('path', { d: `M${BX - 8} ${BY - 4} L${BX} ${BY + 6} L${BX} ${BY + BH - 12} Q${BX} ${BY + BH} ${BX + 12} ${BY + BH} L${BX + BW - 12} ${BY + BH} Q${BX + BW} ${BY + BH} ${BX + BW} ${BY + BH - 12} L${BX + BW} ${BY} L${BX + BW + 2} ${BY - 4}`, fill: '#eef8ff', 'fill-opacity': 0.25, stroke: '#2d2552', 'stroke-width': 2.4, 'stroke-linejoin': 'round' });
sv('line', { x1: BX + 14, y1: BY + 20, x2: BX + 14, y2: BY + BH - 24, stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round' });
const spoon = sv('g', {}); sv('line', { x1: BX + 120, y1: BY - 40, x2: BX + 90, y2: BY + 150, stroke: '#8b6ee8', 'stroke-width': 7, 'stroke-linecap': 'round' }, spoon); sv('ellipse', { cx: BX + 89, cy: BY + 156, rx: 9, ry: 6, fill: '#8b6ee8' }, spoon);
const flame = sv('g', {}); sv('path', { d: 'M125 392 C105 392 107 366 125 346 C143 366 145 392 125 392Z', fill: '#f2716b', stroke: '#2d2552', 'stroke-width': 1.6, class: 'a-flick' }, flame);
const ice = K.stext(S, 125, 380, '❄️', { size: 24 });
const tLbl = K.stext(S, 125, BY - 14, '', { size: 14, bold: true });
const sLbl = K.stext(S, 125, 30, '', { size: 16, bold: true });
// رسم الذائبية
const GX = 262, GY = 330, GW = 200, GH = 230;
sv('rect', { x: GX - 6, y: GY - GH - 30, width: GW + 18, height: GH + 66, rx: 16, fill: '#ffffff', stroke: '#e7e1f6', 'stroke-width': 1.5 });
sv('line', { x1: GX, y1: GY, x2: GX + GW, y2: GY, stroke: '#5b5475', 'stroke-width': 1.8 }); sv('line', { x1: GX, y1: GY, x2: GX, y2: GY - GH, stroke: '#5b5475', 'stroke-width': 1.8 });
K.stext(S, GX + GW / 2, GY + 26, 'درجة الحرارة (°س)', { size: 11.5, fill: '#5b5475' });
const yTitle = K.stext(S, GX + GW / 2, GY - GH - 12, '', { size: 11.5, fill: '#5b5475' });
const curve = sv('path', { d: '', stroke: '#8b6ee8', 'stroke-width': 3.5, fill: 'none' });
const ticks = sv('g', {});
const pt = sv('circle', { r: 7, fill: '#f2716b', stroke: '#2d2552', 'stroke-width': 2 });
const gx = t => GX + t / 100 * GW, gy = v => GY - Math.min(1.05, v / SOL[sub].max) * GH;
function drawCurve() {
  let d = ''; for (let t = 0; t <= 100; t += 4) d += (t ? 'L' : 'M') + gx(t).toFixed(1) + ' ' + gy(sol(sub, t)).toFixed(1) + ' ';
  curve.setAttribute('d', d); ticks.innerHTML = '';
  [0, 50, 100].forEach(t => K.stext(ticks, gx(t), GY + 13, String(t), { size: 10.5, fill: '#5b5475' }));
  [0, SOL[sub].max / 2, SOL[sub].max].forEach(v => K.stext(ticks, GX - 4, gy(v) + 4, String(Math.round(v)), { size: 10, fill: '#5b5475', anchor: 'end' }));
  yTitle.set('جرام ' + SOL[sub].name + ' في 100 جرام ماء');
}
// التحكم
K.seg(ctl, { label: 'المذاب', options: [['sugar', 'سكر'], ['salt', 'ملح الطعام']], value: sub }, v => { sub = v; added = dis = 0; superS = false; drawCurve(); upd(); });
K.slider(ctl, { label: 'درجة حرارة الماء', min: 0, max: 100, step: 1, value: T, fmt: v => v + ' °س' }, v => { const old = T; T = v; if (v < old) cool(); upd(); });
const row = K.el('div'); row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap'; ctl.appendChild(row);
const addB = K.el('button', 'btn', ''); addB.type = 'button'; row.appendChild(addB);
const seedB = K.el('button', 'btn', '💎 أسقطي بلورة صغيرة'); seedB.type = 'button'; row.appendChild(seedB);
const resetB = K.el('button', 'btn', '↺ كأس جديدة'); resetB.type = 'button'; row.appendChild(resetB);
K.check(ctl, 'حرّكي بالملعقة', stir, v => { stir = v; });
K.check(ctl, 'اسحقي المذاب (مسحوق بدل مكعبات)', crush, v => { crush = v; });
addB.addEventListener('click', () => { added += SOL[sub].step; superS = false; upd(); });
resetB.addEventListener('click', () => { added = dis = 0; superS = false; upd(); });
seedB.addEventListener('click', () => { if (superS) { superS = false; dis = Math.min(dis, sol(sub, T)); seen.seed = 1; K.burstAt(fig, seedB); } upd(); });
function cool() { const s = sol(sub, T); if (dis > s) { if (added - dis > 0.5 || stir) dis = s; else superS = true; } }
const M = K.mission(side, [
  { t: 'اصنعي محلولًا غير مشبع', ok: s => s.un },
  { t: 'اصنعي محلولًا مشبعًا يبقى في قاعه مذاب زائد', ok: s => s.sat },
  { t: 'سرّعي الذوبان بالتحريك والسحق معًا', ok: s => s.fast },
  { t: 'أذيبي بالتسخين كمية أكبر مما يذوب عند 25 °س', ok: s => s.hot },
  { t: 'حضّري محلولًا فوق مشبع ثم أسقطي فيه بلورة', ok: s => s.seed }
]);
let acc = 0;
K.loop(fig, (dt, tt) => {
  const s = sol(sub, T), cap = superS ? dis : Math.min(added, s);
  if (dis < cap) { const rate = (0.5 + T / 50) * (stir ? 3 : 1) * (crush ? 3 : 1) * (SOL[sub].step / 10); dis = Math.min(cap, dis + rate * dt * 2); if (stir && crush) seen.fast = 1; }
  spoon.setAttribute('transform', stir ? `rotate(${Math.sin(tt * 6) * 14} ${BX + 105} ${BY - 30})` : '');
  acc += dt; if (acc > 0.12) { acc = 0; upd(true); }
});
function upd(quiet) {
  const s = sol(sub, T); if (superS && dis <= s + 0.01) superS = false; const un = added - dis;
  addB.textContent = '➕ أضيفي ' + SOL[sub].step + ' جرامًا';
  flame.style.display = T > 45 ? '' : 'none'; ice.style.display = T < 10 ? '' : 'none';
  liq.setAttribute('fill', T > 60 ? '#9ad3f4' : '#86cdf5');
  tLbl.set('الماء: ' + T + ' °س'); sLbl.set('100 جرام ماء + ' + K.fmt(added, 3) + ' جرام ' + SOL[sub].name);
  const nd = Math.min(90, Math.round(dis / SOL[sub].max * 90) + (dis > 0 ? 3 : 0));
  if (dots.childNodes.length !== nd) { dots.innerHTML = ''; for (let i = 0; i < nd; i++) { const k = (i * 7919) % 997; K.sv('circle', { cx: BX + 14 + (k % 140), cy: BY + 70 + ((k * 31) % 125), r: 3.2, fill: SOL[sub].col, stroke: '#2d2552', 'stroke-width': 0.8, opacity: 0.9 }, dots); } }
  const nh = Math.min(60, Math.ceil(un / (SOL[sub].step / 4)));
  if (heap.childNodes.length !== nh) { heap.innerHTML = ''; for (let i = 0; i < nh; i++) { const c = i % 12, r = Math.floor(i / 12); K.sv('rect', { x: BX + 18 + c * 12 + (r % 2) * 5, y: BY + BH - 14 - r * 9, width: crush ? 6 : 10, height: crush ? 6 : 9, rx: 2, fill: SOL[sub].col, stroke: '#2d2552', 'stroke-width': 1 }, heap); } }
  pt.setAttribute('cx', gx(T)); pt.setAttribute('cy', gy(dis));
  const state = added === 0 ? 'ماء نقي' : superS ? 'فوق مشبع ⚠️' : un > 0.5 ? 'مشبع' : 'غير مشبع';
  if (!quiet || true) {
    if (state === 'غير مشبع' && dis > 0) seen.un = 1;
    if (state === 'مشبع' && Math.abs(dis - s) < 0.6) seen.sat = 1;
    if (dis > sol(sub, 25) + 1 && !superS) seen.hot = 1;
    if (superS) seen.sup = 1;
  }
  let h = '<div class="big">' + state + '</div><div>الذائبية عند ' + T + ' °س: ' + K.fmt(s, 3) + ' جرام · ذاب الآن: ' + K.fmt(dis, 3) + ' جرام</div><div>التركيز: ' + K.fmt(dis, 3) + ' جرام ' + SOL[sub].name + ' لكل 100 جرام ماء</div>';
  h += '<div class="verdict">' + (superS ? 'يحوي المحلول مذابًا أكثر من ذائبيته عند هذه الحرارة؛ إنه غير مستقر! أسقطي بلورة صغيرة وراقبي.' : state === 'مشبع' ? 'وصل الماء إلى أقصى ما يذيبه عند هذه الحرارة، فبقي الزائد في القاع. جرّبي التسخين.' : state === 'غير مشبع' ? (dis + 0.5 < added ? 'المذاب يذوب الآن… التحريك والسحق والتسخين تسرّعه.' : 'يستطيع الماء إذابة المزيد: النقطة تحت منحنى الذائبية.') : 'أضيفي مذابًا وراقبي النقطة على منحنى الذائبية.') + '</div>';
  out.innerHTML = h;
  M.check(seen);
}
drawCurve(); upd();
