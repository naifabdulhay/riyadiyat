// مختبر: رحلة قطرة دم في القلب والرئتين والجسم، ومختبر توافق فصائل الدم
const { ctl, out, fig, side } = K.layout(root);
out.setAttribute('aria-live', 'off');
const S = K.svgIn(fig, 480, 400, 'مخطط القلب والرئتين والجسم ومسار قطرة دم');
const sv = (t, a, p) => K.sv(t, a, p || S);
let mode = 'trip', bpm = 70, k = 0, prog = 0, auto = false, seen = { loop: 0, fast: 0, tests: new Set(), bad: 0, uni: 0 };
sv('rect', { x: 0, y: 0, width: 480, height: 400, fill: '#fff7f9' });
const G1 = sv('g', {});
// الرئتان
[[150, 'M150 20 C110 20 96 60 100 96 C104 120 140 124 160 110 Z'], [330, 'M330 20 C370 20 384 60 380 96 C376 120 340 124 320 110 Z']].forEach(l => sv('path', { d: l[1], fill: '#ffc9d6', stroke: '#2d2552', 'stroke-width': 2.2 }, G1));
K.stext(G1, 240, 40, 'الرئتان', { size: 14, bold: true });
// الجسم
sv('rect', { x: 140, y: 330, width: 200, height: 54, rx: 18, fill: '#ffe7a8', stroke: '#2d2552', 'stroke-width': 2.2 }, G1);
K.stext(G1, 240, 362, 'خلايا الجسم', { size: 14, bold: true });
// القلب: يمين الجسم على يسار الرسم
const vg = sv('g', {}, G1);
const hg = sv('g', {}, G1);
const HP = 'M240 300 C170 262 128 220 132 170 C136 132 176 116 206 132 C222 140 234 152 240 164 C246 152 258 140 274 132 C304 116 344 132 348 170 C352 220 310 262 240 300 Z';
sv('path', { d: HP, fill: '#f8dfe6', stroke: '#2d2552', 'stroke-width': 2.4 }, hg);
const RA = sv('path', { d: 'M150 205 C140 160 170 130 204 138 C222 146 236 158 238 170 L238 205 Z', fill: '#cfe0ff' }, hg);
const RV = sv('path', { d: 'M150 210 L238 210 L238 290 C200 270 160 240 150 210 Z', fill: '#b9ceff' }, hg);
const LA = sv('path', { d: 'M330 205 C340 160 310 130 276 138 C258 146 244 158 242 170 L242 205 Z', fill: '#ffd3d3' }, hg);
const LV = sv('path', { d: 'M330 210 L242 210 L242 290 C280 270 320 240 330 210 Z', fill: '#ffbcbc' }, hg);
sv('path', { d: HP, fill: 'none', stroke: '#2d2552', 'stroke-width': 2.4 }, hg);
sv('line', { x1: 240, y1: 165, x2: 240, y2: 296, stroke: '#2d2552', 'stroke-width': 3 }, hg);
K.stext(hg, 196, 182, 'أذين أيمن', { size: 11.5, bold: true }); K.stext(hg, 200, 246, 'بطين أيمن', { size: 11.5, bold: true });
K.stext(hg, 284, 182, 'أذين أيسر', { size: 11.5, bold: true }); K.stext(hg, 280, 246, 'بطين أيسر', { size: 11.5, bold: true });
// الأوعية
const V = (d, c, w) => sv('path', { d, stroke: c, 'stroke-width': w || 10, fill: 'none', 'stroke-linecap': 'round', opacity: 0.85 }, vg);
V('M120 340 C80 300 90 180 160 160', '#4b7fe8'); V('M215 210 C200 120 190 100 160 80', '#6f8fe6', 9); V('M320 80 C300 110 290 130 280 150', '#f07c7f', 9); V('M265 215 C300 120 400 140 390 250 C385 300 360 330 340 345', '#e5484d', 11);
// المسار ونقاطه
const PTS = [
  [240, 352, 'خلايا الجسم: أخذت الأكسجين والغذاء وأعطت ثاني أكسيد الكربون', 'b'],
  [118, 300, 'الوريد الأجوف: دم فقير بالأكسجين يعود إلى القلب', 'b'],
  [190, 175, 'الأذين الأيمن يستقبل الدم العائد من الجسم', 'b'],
  [195, 240, 'يمر عبر الصمام إلى البطين الأيمن', 'b'],
  [190, 110, 'البطين الأيمن يضخه في الشريان الرئوي نحو الرئتين', 'b'],
  [135, 70, 'في الرئتين: يأخذ الأكسجين ويتخلص من ثاني أكسيد الكربون', 'r'],
  [305, 105, 'الوريد الرئوي يعيد الدم الغني بالأكسجين', 'r'],
  [285, 175, 'الأذين الأيسر يستقبله', 'r'],
  [285, 245, 'عبر الصمام إلى البطين الأيسر، أقوى الحجرات', 'r'],
  [385, 230, 'الشريان الأورطي يحمله إلى الجسم كله', 'r'],
];
const trail = sv('polyline', { points: '', fill: 'none', stroke: '#8b6ee8', 'stroke-width': 3, 'stroke-dasharray': '4 6', opacity: 0.8 }, G1);
const drop = sv('circle', { r: 11, stroke: '#2d2552', 'stroke-width': 2 }, G1);
const pulse = K.stext(G1, 420, 300, '💓', { size: 26 });
// ---- التبرع
const G2 = sv('g', {});
const TYPES = ['O−', 'O+', 'A−', 'A+', 'B−', 'B+', 'AB−', 'AB+'];
let dn = 'O−', rc = 'A+';
const bagD = sv('g', {}, G2), bagR = sv('g', {}, G2);
const mkBag = (g, x, title) => { sv('rect', { x: x - 50, y: 90, width: 100, height: 140, rx: 22, fill: '#ffecec', stroke: '#2d2552', 'stroke-width': 2.4 }, g); sv('rect', { x: x - 44, y: 140, width: 88, height: 84, rx: 18, fill: '#e5484d' }, g); K.stext(g, x, 70, title, { size: 15, bold: true }); return K.stext(g, x, 196, '', { size: 26, bold: true, fill: '#ffffff' }); };
const dT = mkBag(bagD, 360, 'المتبرعة'), rT = mkBag(bagR, 120, 'المستقبِلة');
const tubeL = sv('path', { d: 'M310 160 C270 120 210 120 170 160', stroke: '#e5484d', 'stroke-width': 8, fill: 'none', 'stroke-dasharray': '10 8', class: 'a-dash' }, G2);
const verdict = K.stext(G2, 240, 300, '', { size: 22, bold: true });
const why = K.stext(G2, 240, 334, '', { size: 12.5 });
const why2 = K.stext(G2, 240, 356, '', { size: 12.5 });
// التحكم
K.seg(ctl, { label: 'النشاط', options: [['trip', '🩸 رحلة قطرة دم'], ['donate', '🧪 توافق الفصائل']], value: mode }, v => { mode = v; upd(); });
const row = K.el('div'); row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap'; ctl.appendChild(row);
const nb = K.el('button', 'btn p', '➡ المحطة التالية'), ab = K.el('button', 'btn', '▶ رحلة تلقائية'); [nb, ab].forEach(b => { b.type = 'button'; row.appendChild(b); });
nb.addEventListener('click', () => { auto = false; next(); }); ab.addEventListener('click', () => { auto = !auto; ab.textContent = auto ? '⏸ أوقفي' : '▶ رحلة تلقائية'; });
const rate = K.slider(ctl, { label: 'نبض القلب', min: 50, max: 160, step: 5, value: bpm, fmt: v => v + ' نبضة/دقيقة' + (v >= 120 ? ' 🏃‍♀️' : '') }, v => { bpm = v; if (v >= 120) seen.fast = 1; upd(); });
const sD = K.select(ctl, { label: 'فصيلة المتبرعة', options: TYPES.map(t => [t, '\u200e' + t + '\u200e']), value: dn }, v => { dn = v; test(); });
const sR = K.select(ctl, { label: 'فصيلة المستقبِلة', options: TYPES.map(t => [t, '\u200e' + t + '\u200e']), value: rc }, v => { rc = v; test(); });
let visited = 0;
function next() { k = (k + 1) % PTS.length; visited++; if (visited >= PTS.length) seen.loop = 1; upd(); }
function ok(d, r) { const ab = s => s.replace(/[+−]/, ''), ag = s => ab(s) === 'O' ? [] : ab(s) === 'AB' ? ['A', 'B'] : [ab(s)]; const abo = ag(d).every(a => ag(r).indexOf(a) >= 0); const rh = !(d.endsWith('+') && r.endsWith('−')); return { abo, rh, ok: abo && rh }; }
function test() { const r = ok(dn, rc); seen.tests.add(dn + '>' + rc); if (!r.ok) seen.bad = 1; if (dn === 'O−') seen.uni = 1; upd(); }
const M = K.mission(side, [
  { t: 'تتبّعي قطرة الدم في دورة كاملة', ok: s => s.loop },
  { t: 'ارفعي النبض كأنكِ تجرين (120 أو أكثر)', ok: s => s.fast },
  { t: 'اختبري أربع حالات نقل دم مختلفة', ok: s => s.tests.size >= 4 },
  { t: 'اكتشفي حالة نقل غير متوافقة', ok: s => s.bad },
  { t: 'جرّبي المتبرعة العامة O−', ok: s => s.uni }
]);
let t0 = 0, lastStep = 0;
K.loop(fig, (dt, tt) => {
  if (mode !== 'trip') return;
  const beat = 60 / bpm, ph = (tt % beat) / beat, sq = ph < 0.15 ? 1 - ph / 0.15 * 0.06 : 0.94 + Math.min(1, (ph - 0.15) / 0.5) * 0.06;
  hg.setAttribute('transform', `translate(240 210) scale(${sq.toFixed(3)}) translate(-240 -210)`);
  pulse.style.opacity = ph < 0.2 ? 1 : 0.35;
  if (auto && tt - lastStep > beat * 1.2) { lastStep = tt; next(); }
  prog = Math.min(1, prog + dt * 3);
  const A = PTS[(k - 1 + PTS.length) % PTS.length], B = PTS[k];
  drop.setAttribute('cx', A[0] + (B[0] - A[0]) * prog); drop.setAttribute('cy', A[1] + (B[1] - A[1]) * prog);
});
function upd() {
  const T = mode === 'trip';
  G1.style.display = T ? '' : 'none'; G2.style.display = T ? 'none' : '';
  [row, rate.el].forEach(e => e.style.display = T ? '' : 'none'); [sD.el, sR.el].forEach(e => e.style.display = T ? 'none' : '');
  if (T) {
    prog = 0; const p = PTS[k]; drop.setAttribute('fill', p[3] === 'b' ? '#4b7fe8' : '#e5484d');
    trail.setAttribute('points', PTS.slice(0, k + 1).map(q => q[0] + ',' + q[1]).join(' '));
    [RA, RV, LA, LV].forEach((c, i) => c.setAttribute('opacity', [2, 3, 7, 8][i] === k ? 1 : 0.55));
    out.innerHTML = '<div class="big">المحطة ' + (k + 1) + ' من ' + PTS.length + '</div><div>' + p[2] + '</div><div class="verdict">' + (p[3] === 'b' ? '🔵 الدم الآن فقير بالأكسجين.' : '🔴 الدم الآن غني بالأكسجين.') + ' · القلب ينبض ' + bpm + ' مرة في الدقيقة' + (bpm >= 120 ? '، فالعضلات تحتاج أكسجينًا أكثر في الرياضة.' : '.') + '</div>';
  } else {
    const r = ok(dn, rc); dT.set(dn); rT.set(rc);
    verdict.set(r.ok ? '✓ متوافقة: يمكن النقل' : '✗ غير متوافقة: لا يجوز النقل'); verdict.setAttribute('fill', r.ok ? '#21a383' : '#e5484d');
    tubeL.setAttribute('stroke', r.ok ? '#e5484d' : '#b8b3cc');
    why.set(!r.abo ? 'دم المتبرعة يحمل مولد ضد غير موجود عند المستقبِلة.' : !r.rh ? 'المستقبِلة سالبة العامل الريزيسي ولا تأخذ من موجبة.' : 'مولدات الضد في دم المتبرعة موجودة أصلًا عند المستقبِلة.');
    why2.set(dn === 'O−' ? 'O− تعطي الجميع في هذا النظام المبسط.' : rc === 'AB+' ? 'AB+ تستقبل من الجميع في هذا النظام المبسط.' : '');
    out.innerHTML = '<div class="big">من <bdi dir="ltr">' + dn + '</bdi> إلى <bdi dir="ltr">' + rc + '</bdi></div><div class="verdict">في الواقع تُجرى فحوص التوافق الدقيقة دائمًا قبل نقل الدم.</div>';
  }
  M.check(seen);
}
upd();
