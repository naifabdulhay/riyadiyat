// مختبر الألوان الكاشفة: الكاشف العام وتباع الشمس، ثم تفاعل التعادل
const { ctl, out, fig, side } = K.layout(root);
const S = K.svgIn(fig, 480, 400, 'كأس فيها محلول وكاشف وشريطا تباع الشمس');
const sv = (t, a, p) => K.sv(t, a, p || S);
const PHC = ['#e5484d', '#f06a3a', '#f59a2e', '#f7c234', '#e8d93b', '#b6d84a', '#6cc46b', '#3fb59a', '#35a8b8', '#3d8ee0', '#4b6fe0', '#5b5bd6', '#6e4fc9', '#7d3fb8', '#6a2c9e'];
const colOf = ph => { const i = Math.max(0, Math.min(14, ph)), a = Math.floor(Math.min(13.999, i)), f = i - a; const h = c => [1, 3, 5].map(k => parseInt(c.substr(k, 2), 16)); const A = h(PHC[a]), B = h(PHC[a + 1]); return 'rgb(' + A.map((v, k) => Math.round(v + (B[k] - v) * f)).join(',') + ')'; };
const SUBS = [['lemon', 'عصير الليمون', 2.2], ['vin', 'الخل', 2.9], ['soda', 'مشروب غازي', 3.3], ['milk', 'الحليب', 6.6], ['water', 'الماء النقي', 7], ['sea', 'ماء البحر', 8.1], ['bak', 'محلول صودا الخبز', 8.6], ['soap', 'ماء وصابون', 10], ['amm', 'منظف الزجاج', 11.3], ['bleach', 'المبيّض', 12.6]];
let mode = 'test', cur = 0, tested = new Set(), litA = false, litB = false, ind = true, red = null, blue = null, drops = 0, maxPh = 0, hit7 = false;
sv('rect', { x: 0, y: 0, width: 480, height: 400, fill: '#fbf8ff' });
// شريط المقياس
for (let i = 0; i < 15; i++) sv('rect', { x: 30 + i * 28, y: 22, width: 28.5, height: 18, fill: PHC[i] });
sv('rect', { x: 30, y: 22, width: 420, height: 18, rx: 5, fill: 'none', stroke: '#2d2552', 'stroke-width': 2 });
for (let i = 0; i <= 14; i += 2) K.stext(S, 44 + i * 28, 56, String(i), { size: 11 });
const arrowM = sv('path', { d: 'M0 0 l-8 -12 h16z', fill: '#2d2552' });
// الكأس
const liq = sv('path', { d: 'M134 190 L134 322 Q134 334 146 334 L254 334 Q266 334 266 322 L266 190 Z', fill: '#86cdf5', opacity: 0.85 });
sv('path', { d: 'M124 116 L130 124 L130 324 Q130 340 146 340 L254 340 Q270 340 270 324 L270 120 L274 116', fill: '#eef8ff', 'fill-opacity': 0.25, stroke: '#2d2552', 'stroke-width': 2.4, 'stroke-linejoin': 'round' });
sv('line', { x1: 144, y1: 140, x2: 144, y2: 318, stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round' });
const name = K.stext(S, 200, 372, '', { size: 15, bold: true });
// جهاز القياس
sv('rect', { x: 330, y: 150, width: 120, height: 92, rx: 14, fill: '#ffffff', stroke: '#2d2552', 'stroke-width': 2.2 });
sv('rect', { x: 342, y: 162, width: 96, height: 42, rx: 8, fill: '#21304a' });
const meter = K.stext(S, 390, 192, '7.0', { size: 22, bold: true, fill: '#7dffcb' });
K.stext(S, 390, 228, 'جهاز قياس الرقم', { size: 11.5 });
sv('path', { d: 'M360 242 C340 262 300 230 262 250', stroke: '#2d2552', 'stroke-width': 2.5, fill: 'none' });
// شريطا تباع الشمس
const strips = sv('g', {});
const stripA = sv('rect', { x: 350, y: 270, width: 26, height: 80, rx: 4, fill: '#4b7fe8', stroke: '#2d2552', 'stroke-width': 2 }, strips);
const stripB = sv('rect', { x: 404, y: 270, width: 26, height: 80, rx: 4, fill: '#e5484d', stroke: '#2d2552', 'stroke-width': 2 }, strips);
K.stext(strips, 363, 368, 'أزرق', { size: 11 }); K.stext(strips, 417, 368, 'أحمر', { size: 11 });
const dipA = sv('rect', { x: 350, y: 310, width: 26, height: 40, rx: 4, fill: 'transparent' }), dipB = sv('rect', { x: 404, y: 310, width: 26, height: 40, rx: 4, fill: 'transparent' });
// السحاحة (للتعادل)
const bur = sv('g', {});
sv('rect', { x: 186, y: 60, width: 28, height: 120, rx: 6, fill: '#eef8ff', stroke: '#2d2552', 'stroke-width': 2 }, bur);
const burLiq = sv('rect', { x: 189, y: 70, width: 22, height: 106, rx: 4, fill: '#cfd3ff' }, bur);
sv('path', { d: 'M194 180 L206 180 L202 196 L198 196 Z', fill: '#b8b3cc', stroke: '#2d2552', 'stroke-width': 1.6 }, bur);
const drop = sv('circle', { cx: 200, cy: 204, r: 5, fill: '#cfd3ff', stroke: '#2d2552', 'stroke-width': 1.2, opacity: 0 }, bur);
K.stext(bur, 220, 92, 'قاعدة', { size: 12, bold: true, anchor: 'start' });
// التحكم
const modeSeg = K.seg(ctl, { label: 'التجربة', options: [['test', '🔍 اختبار المواد'], ['neut', '⚗️ التعادل']], value: mode }, v => { mode = v; if (v === 'neut') { drops = 0; litA = litB = false; } upd(); });
const subSel = K.select(ctl, { label: 'المادة في الكأس', options: SUBS.map((s, i) => [i, s[1]]), value: 0 }, v => { cur = +v; litA = litB = false; tested.add(cur); upd(); });
const indCk = K.check(ctl, 'أضيفي قطرات الكاشف العام', ind, v => { ind = v; upd(); });
const row = K.el('div'); row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap'; ctl.appendChild(row);
const bA = K.el('button', 'btn', '🟦 اغمسي الشريط الأزرق'), bB = K.el('button', 'btn', '🟥 اغمسي الشريط الأحمر'); [bA, bB].forEach(b => { b.type = 'button'; row.appendChild(b); });
const nrow = K.el('div'); nrow.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap'; ctl.appendChild(nrow);
const d1 = K.el('button', 'btn', '💧 قطرة واحدة'), d10 = K.el('button', 'btn', '💧💧 عشر قطرات'), d0 = K.el('button', 'btn', '↺ من جديد'); [d1, d10, d0].forEach(b => { b.type = 'button'; nrow.appendChild(b); });
bA.addEventListener('click', () => { litA = true; upd(); }); bB.addEventListener('click', () => { litB = true; upd(); });
function addDrops(n) { drops = Math.min(100, drops + n); drop.setAttribute('opacity', 1); drop.setAttribute('cy', 204); const t0 = performance.now(); (function f(t) { const k = (t - t0) / 350; drop.setAttribute('cy', 204 + k * 90); if (k < 1) requestAnimationFrame(f); else drop.setAttribute('opacity', 0); })(t0); upd(); }
d1.addEventListener('click', () => addDrops(1)); d10.addEventListener('click', () => addDrops(10)); d0.addEventListener('click', () => { drops = 0; upd(); });
tested.add(0);
// منحنى التعادل الصغير
const cg = sv('g', {});
sv('rect', { x: 14, y: 72, width: 104, height: 124, rx: 10, fill: '#ffffff', stroke: '#e7e1f6', 'stroke-width': 1.5 }, cg);
sv('line', { x1: 24, y1: 182, x2: 112, y2: 182, stroke: '#5b5475', 'stroke-width': 1.4 }, cg); sv('line', { x1: 24, y1: 182, x2: 24, y2: 80, stroke: '#5b5475', 'stroke-width': 1.4 }, cg);
sv('line', { x1: 24, y1: 131, x2: 112, y2: 131, stroke: '#6cc46b', 'stroke-width': 1, 'stroke-dasharray': '3 3' }, cg);
K.stext(cg, 70, 194, 'القطرات', { size: 10 }); K.stext(cg, 30, 90, 'pH', { size: 10, anchor: 'start' });
const curve = sv('polyline', { points: '', fill: 'none', stroke: '#8b6ee8', 'stroke-width': 2.5 }, cg);
function phNeut(d) { const nA = 50 * 0.1, nB = d * 0.1, V = (50 + d) / 1000; if (Math.abs(nA - nB) < 1e-9) return 7; if (nA > nB) return -Math.log10((nA - nB) / 1000 / V); return 14 + Math.log10((nB - nA) / 1000 / V); }
const M = K.mission(side, [
  { t: 'اختبري خمس مواد مختلفة بالكاشف العام', ok: s => s.n >= 5 },
  { t: 'اكشفي حمضًا بالشريط الأزرق، وقاعدة بالشريط الأحمر', ok: s => s.red && s.blue },
  { t: 'جدي المادة المتعادلة بين المواد', ok: s => s.neutral },
  { t: 'في التعادل: اجعلي الرقم الهيدروجيني بين 6.5 و 7.5', ok: s => s.hit },
  { t: 'تجاوزي نقطة التعادل حتى يصير المحلول قاعديًّا (أكبر من 11)', ok: s => s.over }
]);
let neutralSeen = false;
function upd() {
  const N = mode === 'neut';
  const ph = N ? phNeut(drops) : SUBS[cur][2];
  subSel.el.style.display = N ? 'none' : ''; row.style.display = N ? 'none' : 'flex'; nrow.style.display = N ? 'flex' : 'none';
  strips.style.display = N ? 'none' : ''; bur.style.display = N ? '' : 'none'; cg.style.display = N ? '' : 'none';
  if (N) { ind = true; indCk.v = true; }
  liq.setAttribute('fill', ind ? colOf(ph) : (N ? '#e9f3ff' : '#e4eef7'));
  burLiq.setAttribute('y', 70 + drops * 1.06 * 0.5); burLiq.setAttribute('height', Math.max(0, 106 - drops * 0.53));
  arrowM.setAttribute('transform', `translate(${44 + ph * 28} 20)`);
  meter.set(ph.toFixed(1));
  name.set(N ? 'حمض مخفف + ' + drops + ' قطرة قاعدة' : SUBS[cur][1]);
  if (!N && ind) tested.add(cur);
  stripA.setAttribute('fill', litA && !N && ph < 7 ? '#e5484d' : '#4b7fe8'); stripB.setAttribute('fill', litB && !N && ph > 7 ? '#4b7fe8' : '#e5484d');
  stripA.setAttribute('y', litA ? 300 : 270); stripB.setAttribute('y', litB ? 300 : 270);
  if (litA && !N && ph < 7) red = true; if (litB && !N && ph > 7) blue = true;
  if (!N && Math.abs(ph - 7) < 0.01 && ind) neutralSeen = true;
  if (N) { if (ph >= 6.5 && ph <= 7.5) hit7 = true; maxPh = Math.max(maxPh, ph); let pts = ''; for (let d = 0; d <= drops; d++) pts += (24 + d * 0.88).toFixed(1) + ',' + (182 - phNeut(d) * 7.2).toFixed(1) + ' '; curve.setAttribute('points', pts); }
  const kind = ph < 6.95 ? 'حمضي' : ph > 7.05 ? 'قاعدي' : 'متعادل';
  let h = '<div class="big">الرقم الهيدروجيني ≈ ' + ph.toFixed(1) + ' · ' + kind + '</div>';
  if (!N) h += '<div>' + (litA ? 'الشريط الأزرق: ' + (ph < 7 ? 'احمرّ ← حمض' : 'بقي أزرق') + ' · ' : '') + (litB ? 'الشريط الأحمر: ' + (ph > 7 ? 'ازرقّ ← قاعدة' : 'بقي أحمر') : '') + '</div>';
  h += '<div class="verdict">' + (N ? (drops === 0 ? 'في الكأس حمض قوي مخفف. أضيفي قطرات القاعدة وراقبي اللون والرقم والمنحنى.' : Math.abs(ph - 7) < 0.6 ? 'وصلتِ إلى التعادل: تفاعل الحمض مع القاعدة فتكوّن ملح وماء!' : ph < 7 ? 'ما زال الحمض أكثر من القاعدة… استمري بهدوء، فالقفزة قريبة!' : 'صارت القاعدة أكثر من الحمض، فأصبح المحلول قاعديًّا.') : 'كل درجة على المقياس تعني عشرة أضعاف في الحمضية أو القاعدية. لا نتذوق المحاليل أبدًا؛ نستعمل الكواشف.') + '</div>';
  out.innerHTML = h;
  M.check({ n: tested.size, red, blue, neutral: neutralSeen, hit: hit7, over: maxPh > 11 });
}
upd();
