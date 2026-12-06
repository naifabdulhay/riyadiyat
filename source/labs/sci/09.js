// مختبر: منحدر التزلج (حفظ الطاقة) ومحطات الكهرباء (سلاسل التحولات)
const { ctl, out, fig, side } = K.layout(root);
out.setAttribute('aria-live', 'off');
const S = K.svgIn(fig, 480, 400, 'منحدر تزلج على شكل حرف U ومحطات كهرباء');
const sv = (t, a, p) => K.sv(t, a, p || S);
let tRun = 0, dir = 1, mode = 'ramp', fric = false, x = -1, vx = 0, heat = 0, h0 = 1, run = false, seen = { cons: 0, fr: 0, chain: new Set(), ren: 0, non: 0 };
sv('rect', { x: 0, y: 0, width: 480, height: 400, fill: '#f5fbff' });
// ---- المنحدر: y = x^2 على المجال [-1، 1]
const G1 = sv('g', {});
const RX = 150, RY = 250, RW = 130, RH = 190; const toX = u => 160 + u * RW, toY = u => RY - u * u * RH;
let d = ''; for (let u = -1.1; u <= 1.101; u += 0.05) d += (d ? 'L' : 'M') + toX(u).toFixed(1) + ' ' + toY(u).toFixed(1) + ' ';
sv('path', { d, stroke: '#8b6ee8', 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }, G1);
sv('line', { x1: 0, y1: RY + 6, x2: 320, y2: RY + 6, stroke: '#cfe9c4', 'stroke-width': 10 }, G1);
const sk = sv('g', {}, G1); sv('circle', { r: 13, cy: -16, fill: '#ff8fb8', stroke: '#2d2552', 'stroke-width': 2 }, sk); sv('rect', { x: -16, y: -4, width: 32, height: 6, rx: 3, fill: '#2d2552' }, sk);
const BN = [['وضع', '#f7b538'], ['حركية', '#f2716b'], ['حرارية', '#9aa7bb'], ['المجموع', '#8b6ee8']];
const bars = BN.map((b, i) => { const bx = 330 + i * 37; sv('rect', { x: bx, y: 40, width: 30, height: 260, rx: 7, fill: '#fff', stroke: '#e7e1f6', 'stroke-width': 1.5 }, G1); const r = sv('rect', { x: bx + 3, width: 24, rx: 5, fill: b[1] }, G1); K.stext(G1, bx + 15, 318, b[0], { size: 10.5 }); return r; });
const note = K.stext(G1, 160, 300, '', { size: 13, bold: true });
// ---- المحطات
const G2 = sv('g', {});
const SRC = {
  coal: { nm: 'محطة الفحم', ren: false, ch: [['🪨', 'فحم', 'كيميائية'], ['🔥', 'غلاية وبخار', 'حرارية'], ['🌀', 'توربين', 'حركية'], ['⚙️', 'مولد', 'كهربائية']] },
  nuc: { nm: 'محطة نووية', ren: false, ch: [['⚛️', 'وقود نووي', 'نووية'], ['🔥', 'غلاية وبخار', 'حرارية'], ['🌀', 'توربين', 'حركية'], ['⚙️', 'مولد', 'كهربائية']] },
  wind: { nm: 'مزرعة رياح', ren: true, ch: [['🌬️', 'الرياح', 'حركية'], ['🌀', 'شفرات وتوربين', 'حركية'], ['⚙️', 'مولد', 'كهربائية']] },
  dam: { nm: 'سد مائي', ren: true, ch: [['🏞️', 'ماء خلف السد', 'وضع'], ['💧', 'ماء ينحدر', 'حركية'], ['🌀', 'توربين', 'حركية'], ['⚙️', 'مولد', 'كهربائية']] },
  sun: { nm: 'ألواح شمسية', ren: true, ch: [['☀️', 'ضوء الشمس', 'إشعاعية'], ['🔲', 'لوح شمسي', 'كهربائية']] },
};
let src = 'coal', step = 0;
const chainG = sv('g', {}, G2);
const pLab = K.stext(G2, 240, 40, '', { size: 18, bold: true });
const hs = sv('g', {}, G2); sv('path', { d: 'M400 330 L440 300 L480 330 Z', fill: '#f2716b', stroke: '#2d2552', 'stroke-width': 2 }, hs); const win = sv('rect', { x: 412, y: 330, width: 56, height: 40, fill: '#fff', stroke: '#2d2552', 'stroke-width': 2 }, hs); const lit = sv('rect', { x: 424, y: 340, width: 16, height: 14, fill: '#d3ebff', stroke: '#2d2552', 'stroke-width': 1.5 }, hs);
function drawChain() {
  chainG.innerHTML = ''; const C = SRC[src].ch, n = C.length, gap = 300 / Math.max(1, n - 1), pos = i => 380 - i * gap;
  C.forEach((c, i) => {
    const cx = pos(i), cy = 170, on = i <= step;
    K.sv('circle', { cx, cy, r: 40, fill: on ? '#fff4d6' : '#f4f0ff', stroke: on ? '#f5a623' : '#d9d3ee', 'stroke-width': 3 }, chainG);
    K.stext(chainG, cx, cy + 12, c[0], { size: 30 }); K.stext(chainG, cx, cy + 62, c[1], { size: 12.5, bold: true }); K.stext(chainG, cx, cy + 80, on ? c[2] : '؟', { size: 12, fill: '#e8604f', bold: true });
    if (i < n - 1) { const x2 = pos(i + 1); K.sv('line', { x1: cx - 44, y1: cy, x2: x2 + 50, y2: cy, stroke: i < step ? '#f5a623' : '#d9d3ee', 'stroke-width': 4, 'stroke-dasharray': i < step ? '' : '6 6' }, chainG); K.sv('path', { d: `M${x2 + 44} ${cy} l10 -7 v14z`, fill: i < step ? '#f5a623' : '#d9d3ee' }, chainG); }
  });
  lit.setAttribute('fill', step >= n - 1 ? '#f7b538' : '#d3ebff');
  pLab.set(SRC[src].nm + (SRC[src].ren ? ' · متجددة ♻️' : ' · غير متجددة'));
}
// التحكم
K.seg(ctl, { label: 'النشاط', options: [['ramp', '🛹 منحدر التزلج'], ['plant', '⚡ محطات الكهرباء']], value: mode }, v => { mode = v; upd(); });
const fr = K.check(ctl, 'أضيفي احتكاكًا ومقاومة هواء', fric, v => { fric = v; });
const hs1 = K.slider(ctl, { label: 'ارتفاع البداية', min: 0.4, max: 1, step: 0.05, value: h0, fmt: v => Math.round(v * 100) + '٪' }, v => { h0 = v; reset(); });
const row = K.el('div'); row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap'; ctl.appendChild(row);
const go = K.el('button', 'btn p', '▶ انطلقي'), rs = K.el('button', 'btn', '↺ من البداية'); [go, rs].forEach(b => { b.type = 'button'; row.appendChild(b); });
go.addEventListener('click', () => { run = true; }); rs.addEventListener('click', reset);
const pSel = K.select(ctl, { label: 'مصدر الطاقة', options: Object.keys(SRC).map(k => [k, SRC[k].nm]), value: src }, v => { src = v; step = 0; drawChain(); upd(); });
const nx = K.el('button', 'btn p', '➡ تتبّعي الخطوة التالية'); nx.type = 'button'; ctl.appendChild(nx);
nx.addEventListener('click', () => { const n = SRC[src].ch.length; if (step < n - 1) step++; if (step === n - 1) { seen.chain.add(src); if (SRC[src].ren) seen.ren = 1; else seen.non = 1; } drawChain(); upd(); });
function reset() { x = -Math.sqrt(h0) + 0.001; dir = 1; heat = 0; run = false; tRun = 0; draw(); }
const M = K.mission(side, [
  { t: 'أطلقي المتزلجة دون احتكاك ولاحظي ثبات المجموع', ok: s => s.cons },
  { t: 'أضيفي الاحتكاك وراقبي الطاقة الحرارية تكبر', ok: s => s.fr },
  { t: 'تتبّعي سلسلة محطة غير متجددة حتى البيت', ok: s => s.non },
  { t: 'تتبّعي سلسلة محطة متجددة حتى البيت', ok: s => s.ren },
  { t: 'تتبّعي سلاسل أربع محطات مختلفة', ok: s => s.chain.size >= 4 }
]);
K.loop(fig, (dt) => {
  if (mode !== 'ramp' || !run) return;
  for (let k = 0; k < 6; k++) { const h = dt / 6, Em = h0 - heat, sp = Math.sqrt(Math.max(0, 2 * 9.8 * (Em - x * x))), sl = 2 * x * RH / RW;
    x += dir * sp * h * 0.55 / Math.sqrt(1 + sl * sl);
    if (Em - x * x <= 0.0005) { x = Math.sign(x || dir) * Math.sqrt(Math.max(0, Em - 0.0006)); dir = -Math.sign(x || 1); }
    if (fric) heat = Math.min(h0, heat + 0.035 * sp * h); }
  tRun += dt; if (!fric && tRun > 4) seen.cons = 1; if (fric && heat > h0 * 0.4) seen.fr = 1;
  draw();
});
function draw() {
  const PE = x * x, KE = Math.max(0, h0 - PE - heat), sc = 240;
  sk.setAttribute('transform', `translate(${toX(x)} ${toY(x) - 4}) rotate(${Math.atan(2 * x * RH / RW) * 57.3})`);
  [PE, KE, heat, PE + KE + heat].forEach((v, i) => { const H = Math.max(0, v * sc); bars[i].setAttribute('y', 296 - H); bars[i].setAttribute('height', H); });
  note.set(fric ? 'مع الاحتكاك: جزء من الطاقة يصير حرارة' : 'دون احتكاك: المجموع ثابت');
  if (mode === 'ramp') out.innerHTML = '<div class="big">' + (x * x > 0.8 * (h0 - heat) && h0 - heat > 0.02 ? 'في الأعلى: وضع كبيرة وحركية صغيرة' : Math.abs(x) < 0.15 ? 'في القاع: حركية كبيرة' : 'الطاقتان تتبادلان') + '</div><div class="verdict">' + (fric ? 'الطاقة لم تختفِ: تحوّل جزء منها إلى حرارية (العمود الرمادي)، والمجموع ثابت.' : 'تتبادل طاقتا الوضع والحركة، ويبقى المجموع (العمود البنفسجي) ثابتًا.') + '</div>';
  M.check(seen);
}
function upd() {
  const R = mode === 'ramp';
  G1.style.display = R ? '' : 'none'; G2.style.display = R ? 'none' : '';
  [fr.el, hs1.el, row].forEach(e => e.style.display = R ? '' : 'none'); [pSel.el, nx].forEach(e => e.style.display = R ? 'none' : '');
  if (R) draw(); else { drawChain(); const C = SRC[src].ch; out.innerHTML = '<div class="big">' + C.slice(0, step + 1).map(c => c[2]).join(' ← ') + '</div><div class="verdict">' + (step >= C.length - 1 ? 'وصلت الكهرباء إلى البيت! ' + (SRC[src].ren ? 'مصدر متجدد لا ينفد.' : 'مصدر غير متجدد ينفد مع الزمن.') : 'اضغطي «تتبّعي الخطوة التالية» لتكشفي تحول الطاقة.') + '</div>'; M.check(seen); }
}
reset(); upd();
