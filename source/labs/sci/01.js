// مختبر: تنقيب أثري بأسلوب العلماء (مسح بالرادار، حفر، توثيق، تحليل)
const { ctl, out, fig, side } = K.layout(root);
const S = K.svgIn(fig, 480, 400, 'مقطع في موقع أثري');
const sv = (t, a, p) => K.sv(t, a, p || S);
const COLS = 8, LAY = 4, CW = 60, LH = 66, TOP = 112;
const ART = [{ c: 6, l: 0, name: 'لوح عليه كتابة', era: 'بعد تدوين التاريخ', ic: 'tablet' }, { c: 2, l: 1, name: 'جرة فخارية', era: 'بعد تدوين التاريخ', ic: 'pot' }, { c: 4, l: 3, name: 'أداة حجرية', era: 'قبل تدوين التاريخ', ic: 'stone' }];
const LCOL = ['#e9c79f', '#d9ab78', '#c38d5a', '#a87448'];
let mode = 'scan', rx = 0.5, dug = {}, scanned = new Set(), wasted = 0, docd = new Set(), analysed = false;
// الخلفية
sv('rect', { x: 0, y: 0, width: 480, height: TOP, fill: '#e8f4ff' });
K.stext(S, 470, 22, 'قوة الإشارة المرتدة (الرادار)', { anchor: 'end' });
sv('line', { x1: 0, y1: 72, x2: 480, y2: 72, stroke: '#9aa3c0', 'stroke-width': 1.5 });
const bars = []; for (let i = 0; i < COLS; i++) bars.push(sv('rect', { x: i * CW + 14, y: 72, width: CW - 28, height: 0, rx: 4, fill: '#8b6ee8' }));
for (let l = 0; l < LAY; l++) sv('rect', { x: 0, y: TOP + l * LH, width: 480, height: LH, fill: LCOL[l] });
for (let l = 0; l < LAY; l++) K.stext(S, 474, TOP + l * LH + 15, ['طبقة 1 (الأحدث)', 'طبقة 2', 'طبقة 3', 'طبقة 4 (الأقدم)'][l], { anchor: 'end', size: 11, fill: '#5a3a1f' });
// القطع (مخفية حتى تُكتشف)
const artG = ART.map(a => {
  const x = a.c * CW + CW / 2, y = TOP + a.l * LH + LH / 2 + 4, gg = sv('g', { opacity: 0 });
  if (a.ic === 'pot') { sv('path', { d: `M${x - 9} ${y - 18} C${x - 26} ${y - 8} ${x - 22} ${y + 16} ${x - 8} ${y + 16} L${x + 8} ${y + 16} C${x + 22} ${y + 16} ${x + 26} ${y - 8} ${x + 9} ${y - 18} Z`, fill: '#e2774e', stroke: '#2d2552', 'stroke-width': 2 }, gg); sv('path', { d: `M${x - 14} ${y - 2} q14 6 28 0`, stroke: '#fff', 'stroke-width': 2, fill: 'none' }, gg); }
  if (a.ic === 'stone') sv('path', { d: `M${x} ${y - 20} L${x + 12} ${y + 6} L${x} ${y + 18} L${x - 12} ${y + 6} Z`, fill: '#8d93a8', stroke: '#2d2552', 'stroke-width': 2 }, gg);
  if (a.ic === 'tablet') { sv('rect', { x: x - 16, y: y - 18, width: 32, height: 36, rx: 4, fill: '#e8dcc2', stroke: '#2d2552', 'stroke-width': 2 }, gg); for (let k = 0; k < 4; k++) sv('line', { x1: x - 10, y1: y - 9 + k * 7, x2: x + 10, y2: y - 9 + k * 7, stroke: '#6a5a3a', 'stroke-width': 2, 'stroke-dasharray': '3 2' }, gg); }
  return gg;
});
// خلايا الحفر
const cells = [];
for (let l = 0; l < LAY; l++) for (let c = 0; c < COLS; c++) {
  const r = sv('rect', { x: c * CW + 1, y: TOP + l * LH + 1, width: CW - 2, height: LH - 2, fill: 'transparent', stroke: 'rgba(90,58,31,.25)', 'stroke-width': 1, style: 'cursor:pointer' });
  r.addEventListener('click', () => dig(c, l)); cells.push(r);
}
// جهاز الرادار
const radar = sv('g', {});
sv('rect', { x: -22, y: -20, width: 44, height: 22, rx: 6, fill: '#ffffff', stroke: '#2d2552', 'stroke-width': 2 }, radar);
sv('circle', { cx: -12, cy: 4, r: 6, fill: '#2d2552' }, radar); sv('circle', { cx: 12, cy: 4, r: 6, fill: '#2d2552' }, radar);
sv('rect', { x: -6, y: -15, width: 12, height: 7, rx: 2, fill: '#33b493' }, radar);
const waves = sv('g', {}, radar);
for (let k = 1; k <= 3; k++) sv('path', { d: `M${-10 - k * 7} ${8 + k * 10} Q0 ${16 + k * 14} ${10 + k * 7} ${8 + k * 10}`, stroke: '#4aa8f0', 'stroke-width': 3, fill: 'none', class: 'a-wave', style: 'animation-delay:' + (k * 0.4) + 's' }, waves);
const hint = K.stext(S, 240, 393, '', { size: 12.5, fill: '#5d5675' });
function signal(c) { const a = ART.find(z => z.c === c); return a ? 0.55 + 0.4 * (1 - a.l / 4) : 0.08 + ((c * 37) % 7) / 60; }
function dig(c, l) {
  if (mode !== 'dig') { hint.set('اختاري وضع «الحفر» أولًا، ثم اضغطي على الخلية.'); return; }
  const k = c + ',' + l; if (dug[k]) return;
  for (let u = 0; u < l; u++) if (!dug[c + ',' + u]) { hint.set('احفري الطبقات العليا أولًا: الحفر المنظم يبدأ من السطح نزولًا.'); return; }
  dug[k] = 1; const r = cells[l * COLS + c]; r.setAttribute('fill', 'rgba(60,35,15,.55)');
  const a = ART.findIndex(z => z.c === c && z.l === l);
  if (a >= 0) { artG[a].setAttribute('opacity', 1); artG[a].parentNode.appendChild(artG[a]); hint.set('رائع! وجدتِ ' + ART[a].name + '. وثّقيها قبل نقلها.'); K.burst(fig, (c + 0.5) * CW / 480 * fig.clientWidth, (TOP + (l + 0.5) * LH) / 400 * fig.clientHeight); }
  else if (ART.some(z => z.c === c)) hint.set('طبقة فارغة فوق القطعة… تابعي النزول.'); else { wasted++; hint.set('لا شيء هنا… استرشدي بإشارة الرادار.'); }
  upd();
}
K.seg(ctl, { label: 'ماذا تفعلين الآن؟', options: [['scan', '📡 مسح بالرادار'], ['dig', '⛏️ حفر']], value: mode }, v => { mode = v; hint.set(v === 'dig' ? 'اضغطي على خلية لتحفريها، طبقة بعد طبقة.' : 'حرّكي الجهاز فوق السطح.'); upd(); });
K.slider(ctl, { label: 'موضع جهاز الرادار على السطح', min: 0, max: 7, step: 1, value: 0, fmt: v => 'الموقع ' + (v + 1) }, v => { rx = v + 0.5; scanned.add(v); upd(); });
scanned.add(0);
const docB = K.el('button', 'btn', '📸 وثّقي القطع: صورة وخريطة ورقم'); docB.type = 'button'; ctl.appendChild(docB);
const labB = K.el('button', 'btn p', '🧪 انقليها إلى المختبر وحلّليها'); labB.type = 'button'; ctl.appendChild(labB);
docB.addEventListener('click', () => { ART.forEach((a, i) => { if (dug[a.c + ',' + a.l]) docd.add(i); }); upd(); });
labB.addEventListener('click', () => { const found = ART.filter(a => dug[a.c + ',' + a.l]).length; if (found < 3 || docd.size < 3) { hint.set(found < 3 ? 'اكتشفي القطع الثلاث أولًا.' : 'وثّقي كل القطع قبل نقلها؛ النقل دون توثيق يضيّع موقعها!'); return; } analysed = true; upd(); });
const M = K.mission(side, [
  { t: 'امسحي المواقع الثمانية كلها بالرادار', ok: s => s.scan === 8 },
  { t: 'اكتشفي القطع الأثرية الثلاث', ok: s => s.found === 3 },
  { t: 'احفري بدقة: لا تحفري أكثر من خليتين في مواقع خالية', ok: s => s.found === 3 && s.wasted <= 2 },
  { t: 'وثّقي القطع كلها قبل نقلها', ok: s => s.doc === 3 },
  { t: 'حلّلي القطع ورتّبيها من الأقدم', ok: s => s.an }
]);
function upd() {
  radar.setAttribute('transform', `translate(${rx * CW} ${TOP - 4})`);
  waves.style.display = mode === 'scan' ? '' : 'none';
  bars.forEach((b, i) => { const h = scanned.has(i) ? signal(i) * 54 : 0; b.setAttribute('height', h); b.setAttribute('y', 72 - h); b.setAttribute('fill', signal(i) > 0.4 ? '#f2716b' : '#8b6ee8'); });
  const found = ART.filter(a => dug[a.c + ',' + a.l]).length;
  let s = '<div class="big">' + found + ' / 3 قطع مكتشفة</div><div>مسحتِ ' + scanned.size + ' من 8 مواقع · حفر في مواقع خالية: ' + wasted + '</div>';
  if (docd.size) s += '<table class="t" style="margin-top:8px;font-size:14px"><tr><th>الرقم</th><th>القطعة</th><th>الموقع الأفقي</th><th>العمق</th></tr>' + [...docd].map(i => '<tr><td>' + (i + 1) + '</td><td>' + ART[i].name + '</td><td>' + (ART[i].c + 1) + '</td><td>طبقة ' + (ART[i].l + 1) + '</td></tr>').join('') + '</table>';
  if (analysed) s += '<div class="verdict">ترتيب العمر من الأقدم: ' + [...ART].sort((a, b) => b.l - a.l).map(a => a.name + ' (' + a.era + ')').join(' ← ') + '. الطبقة الأعمق أقدم، والكتابة على اللوح دليل على حضارة بعد التدوين.</div>';
  else s += '<div class="verdict">' + (mode === 'scan' ? 'الرادار تقنية تكشف ما تحت الأرض دون حفر: الأعمدة الحمراء العالية تعني إشارة قوية مرتدة عن جسم مدفون.' : 'الحفر المنظم طبقة بعد طبقة يحفظ الأدلة ويكشف تسلسل الزمن.') + '</div>';
  out.innerHTML = s;
  M.check({ scan: scanned.size, found, wasted, doc: docd.size, an: analysed });
}
hint.set('ابدئي بتحريك جهاز الرادار فوق السطح.');
upd();
