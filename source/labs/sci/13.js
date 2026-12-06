// مختبر: نموذج التنفس (الحجاب الحاجز وسرعة التنفس) ورحلة الترشيح (مسار البول)
const { ctl, out, fig, side } = K.layout(root);
out.setAttribute('aria-live', 'off');
const S = K.svgIn(fig, 480, 400, 'صدر فيه رئتان وحجاب حاجز، وجهاز بولي');
const sv = (t, a, p) => K.sv(t, a, p || S);
let mode = 'breath', d = 0.5, auto = false, act = 0, seen = { inh: 0, exh: 0, auto: 0, run: 0, order: 0, kid: 0 }, ph = 0, clicks = [];
sv('rect', { x: 0, y: 0, width: 480, height: 400, fill: '#f7fbff' });
// ---- التنفس
const G1 = sv('g', {});
sv('path', { d: 'M110 70 C100 160 96 260 120 330 L360 330 C384 260 380 160 370 70', fill: '#fff1ec', stroke: '#2d2552', 'stroke-width': 2.4 }, G1);
for (let k = 0; k < 5; k++) sv('path', { d: `M${118 - k * 2} ${110 + k * 40} Q240 ${150 + k * 40} ${362 + k * 2} ${110 + k * 40}`, stroke: '#e7c9b8', 'stroke-width': 6, fill: 'none' }, G1);
sv('line', { x1: 240, y1: 20, x2: 240, y2: 120, stroke: '#f2a7b5', 'stroke-width': 16, 'stroke-linecap': 'round' }, G1);
const lungL = sv('path', { fill: '#ffc2cf', stroke: '#2d2552', 'stroke-width': 2.2 }, G1), lungR = sv('path', { fill: '#ffc2cf', stroke: '#2d2552', 'stroke-width': 2.2 }, G1);
sv('path', { d: 'M240 118 L200 150 M240 118 L280 150', stroke: '#f2a7b5', 'stroke-width': 10, 'stroke-linecap': 'round' }, G1);
const dia = sv('path', { stroke: '#f2716b', 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }, G1);
const airs = sv('g', {}, G1); const arA = sv('path', { fill: '#4aa8f0' }, airs); const airT = K.stext(G1, 300, 40, '', { size: 14, bold: true, anchor: 'start' });
K.stext(G1, 240, 362, 'الحجاب الحاجز', { size: 12.5, fill: '#e8604f', bold: true });
const rateT = K.stext(G1, 410, 200, '', { size: 13, bold: true }), co2T = K.stext(G1, 410, 222, '', { size: 11.5 });
function lungPath(side, sc) { const s = side, cx = 240, t = 120, w = 70 + 22 * sc, h = 150 + 40 * sc; return `M${cx + s * 14} ${t + 10} C${cx + s * (w * 0.7)} ${t - 14} ${cx + s * (w * 1.35)} ${t + h * 0.4} ${cx + s * (w * 1.3)} ${t + h * 0.92} C${cx + s * (w * 1.1)} ${t + h * 1.02} ${cx + s * 34} ${t + h * 0.98} ${cx + s * 18} ${t + h * 0.8} Z`; }
// ---- الجهاز البولي
const G2 = sv('g', {});
const ORG = [
  { k: 'kid', nm: 'الكلية', d: 'M120 70 C80 70 70 120 80 156 C92 194 140 192 140 156 C128 134 128 116 140 102 C146 84 136 70 120 70 Z', c: '#c9665a', lx: 100, ly: 214, info: 'ترشح الدم بملايين الوحدات الكلوية، ثم تعيد امتصاص الجلوكوز ومعظم الماء.' },
  { k: 'ure', nm: 'الحالب', d: 'M136 130 C170 170 206 210 214 262 L222 262 C214 206 178 162 144 124 Z', c: '#f7b538', lx: 150, ly: 236, info: 'أنبوب ينقل البول من الكلية إلى المثانة.' },
  { k: 'bla', nm: 'المثانة', d: 'M196 258 C190 320 290 320 284 258 Z', c: '#ffe7a8', lx: 240, ly: 290, info: 'كيس عضلي يخزن البول مؤقتًا.' },
  { k: 'ure2', nm: 'الإحليل', d: 'M234 312 L246 312 L246 370 L234 370 Z', c: '#f7b538', lx: 290, ly: 356, info: 'أنبوب يخرج البول من المثانة إلى خارج الجسم.' },
];
sv('path', { d: 'M360 70 C400 70 410 120 400 156 C388 194 340 192 340 156 C352 134 352 116 340 102 C334 84 344 70 360 70 Z', fill: '#c9665a', stroke: '#2d2552', 'stroke-width': 2.2, opacity: 0.6 }, G2);
sv('path', { d: 'M344 130 C310 170 274 210 266 262 L258 262 C266 206 302 162 336 124 Z', fill: '#f7b538', stroke: '#2d2552', 'stroke-width': 1.6, opacity: 0.6 }, G2);
sv('path', { d: 'M200 40 L200 360 M280 40 L280 360', stroke: '#e5484d', 'stroke-width': 7, opacity: 0.35 }, G2);
K.stext(G2, 240, 30, 'الأبهر والوريد الأجوف', { size: 11, fill: '#e5484d' });
const orgEls = ORG.map((o, i) => { const e = sv('path', { d: o.d, fill: o.c, stroke: '#2d2552', 'stroke-width': 2.2, style: 'cursor:pointer' }, G2); const n = K.stext(G2, o.lx, o.ly, o.nm, { size: 13, bold: true }); const b = K.stext(G2, o.lx, o.ly + 18, '', { size: 13, bold: true, fill: '#21a383' }); e.addEventListener('click', () => pick(i)); return { e, b }; });
const nephT = K.stext(G2, 240, 392, '', { size: 12 });
// التحكم
K.seg(ctl, { label: 'النشاط', options: [['breath', '🫁 نموذج التنفس'], ['urine', '💧 رحلة الترشيح']], value: mode }, v => { mode = v; upd(); });
const ds = K.slider(ctl, { label: 'حرّكي الحجاب الحاجز (إلى أسفل = شهيق)', min: 0, max: 1, step: 0.02, value: d, fmt: v => v > 0.66 ? 'منقبض هابط' : v < 0.34 ? 'مرتخٍ مرتفع' : 'بين الحالتين' }, v => { auto = false; ac.v = false; d = v; if (v > 0.9) seen.inh = 1; if (v < 0.1 && seen.inh) seen.exh = 1; upd(); });
const ac = K.check(ctl, 'تنفّس تلقائي', auto, v => { auto = v; if (v) seen.auto = 1; });
const as = K.slider(ctl, { label: 'شدة النشاط', min: 0, max: 2, step: 1, value: 0, fmt: v => ['راحة 🧘‍♀️', 'مشي 🚶‍♀️', 'جري 🏃‍♀️'][v] }, v => { act = v; if (v === 2 && auto) seen.run = 1; upd(); });
const rb = K.el('button', 'btn', '↺ رتّبي من جديد'); rb.type = 'button'; ctl.appendChild(rb); rb.addEventListener('click', () => { clicks = []; upd(); });
function pick(i) { if (clicks.indexOf(i) >= 0) return; clicks.push(i); seen.kid = 1; const ok = clicks.every((c, k) => c === k); if (clicks.length === 4 && ok) seen.order = 1; nephInfo = ORG[i].nm + ': ' + ORG[i].info + (ok ? '' : ' (الترتيب غير صحيح، أعيدي المحاولة)'); upd(); }
let nephInfo = '';
const M = K.mission(side, [
  { t: 'اصنعي شهيقًا كاملًا ثم زفيرًا كاملًا', ok: s => s.inh && s.exh },
  { t: 'شغّلي التنفس التلقائي، ثم ارفعي النشاط إلى الجري', ok: s => s.run },
  { t: 'رتّبي مسار البول بالضغط على الأعضاء بالترتيب', ok: s => s.order }
]);
const RATES = [14, 22, 40];
K.loop(fig, (dt) => {
  if (mode !== 'breath') return;
  if (auto) { ph += dt * RATES[act] / 60 * 2 * Math.PI; d = 0.5 - 0.5 * Math.cos(ph); ds.v = d; if (act === 2) seen.run = 1; }
  draw();
});
let lastD = d, flow = 0;
function draw() {
  const sc = d; lungL.setAttribute('d', lungPath(-1, sc)); lungR.setAttribute('d', lungPath(1, sc));
  const y = 290 + 34 * d; dia.setAttribute('d', `M112 ${300 - 10 * d} Q240 ${y - 60 + 70 * d} 368 ${300 - 10 * d}`);
  flow = d - lastD; lastD = d;
  const inh = flow > 0.001, exh = flow < -0.001; arA.setAttribute('d', inh ? 'M232 0 L248 0 L248 14 L258 14 L240 34 L222 14 L232 14Z' : exh ? 'M232 34 L248 34 L248 20 L258 20 L240 0 L222 20 L232 20Z' : '');
  airT.set(inh ? 'شهيق: يدخل الهواء' : exh ? 'زفير: يخرج الهواء' : '');
  rateT.set(auto ? RATES[act] + ' نفَسًا/دقيقة' : ''); co2T.set(auto ? ['CO₂ قليل', 'CO₂ أكثر', 'CO₂ كثير جدًّا'][act] : '');
}
function upd() {
  const B = mode === 'breath';
  G1.style.display = B ? '' : 'none'; G2.style.display = B ? 'none' : '';
  [ds.el, ac.el, as.el].forEach(e => e.style.display = B ? '' : 'none'); rb.style.display = B ? 'none' : '';
  if (B) { draw(); out.innerHTML = '<div class="big">' + (d > 0.66 ? 'شهيق: الحجاب منقبض هابط' : d < 0.34 ? 'زفير: الحجاب مرتخٍ مرتفع' : 'بين الشهيق والزفير') + '</div><div class="verdict">' + (auto ? 'الدماغ يزيد سرعة التنفس حين تزيد كمية ثاني أكسيد الكربون في الدم بسبب النشاط: ' + RATES[act] + ' نفَسًا في الدقيقة تقريبًا.' : 'حين يهبط الحجاب الحاجز يتسع الصدر فيدخل الهواء، وحين يرتفع يضيق الصدر فيخرج.') + '</div>'; }
  else {
    orgEls.forEach((o, i) => { const k = clicks.indexOf(i); o.b.set(k >= 0 ? '①②③④'[k] : ''); o.e.setAttribute('stroke-width', k >= 0 ? 4 : 2.2); o.e.setAttribute('stroke', k >= 0 ? (clicks.every((c, j) => c === j) ? '#21a383' : '#e5484d') : '#2d2552'); });
    nephT.set('في كل كلية ملايين الوحدات الكلوية: ترشيح ثم إعادة امتصاص');
    out.innerHTML = '<div class="big">' + (clicks.length === 4 && seen.order ? '✓ مسار صحيح!' : 'اضغطي الأعضاء بترتيب مرور البول') + '</div><div class="verdict">' + (nephInfo || 'ابدئي بالعضو الذي يرشح الدم ويكوّن البول.') + '</div>';
  }
  M.check(seen);
}
upd();
