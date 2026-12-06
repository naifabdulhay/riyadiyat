// مختبر: رحلة اللقمة في القناة الهضمية، والأعضاء الملحقة، وصحني المتوازن
const { ctl, out, fig, side } = K.layout(root);
out.setAttribute('aria-live', 'off');
const S = K.svgIn(fig, 480, 400, 'مخطط القناة الهضمية وصحن طعام');
const sv = (t, a, p) => K.sv(t, a, p || S);
let mode = 'trip', pos = 0, seen = { trip: 0, organs: new Set(), plate: 0, few: 0 }, picked = new Set(), maxPos = 0;
sv('rect', { x: 0, y: 0, width: 480, height: 400, fill: '#fff8f4' });
// ---- القناة
const G1 = sv('g', {});
const P = (d, c, w, f) => sv('path', { d, stroke: c, 'stroke-width': w, fill: f || 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, G1);
P('M178 256 C150 256 150 340 178 340 L320 340 C348 340 350 256 320 256 Z', '#e2b98f', 18); P('M250 340 L250 384', '#e2b98f', 14);
P('M200 280 q12 -14 24 0 t24 0 t24 0 t24 0 t24 0 M200 302 q12 14 24 0 t24 0 t24 0 t24 0 t24 0 M200 322 q12 -14 24 0 t24 0 t24 0 t24 0 t24 0', '#ff9fb2', 9);
P('M240 56 C242 100 250 128 262 150', '#ffb3a6', 11);
const stom = P('M262 146 C300 130 344 150 336 192 C328 234 272 238 250 222 C236 212 248 198 262 202 C286 208 306 190 296 170 Z', '#2d2552', 2.2, '#ffb3a6');
const organs = {
  liver: { el: P('M120 136 C150 112 240 120 242 156 C244 192 194 212 154 202 C122 194 108 156 120 136 Z', '#2d2552', 2.2, '#c9665a'), nm: 'الكبد', t: 'يصنع الصفراء التي تستحلب الدهون، وله وظائف أخرى كثيرة.' },
  gall: { el: sv('circle', { cx: 200, cy: 210, r: 11, fill: '#58bd6a', stroke: '#2d2552', 'stroke-width': 2 }, G1), nm: 'المرارة', t: 'تخزن الصفراء ثم تطلقها في الأمعاء الدقيقة.' },
  panc: { el: P('M254 240 C274 230 324 226 346 238 C336 250 280 254 254 248 Z', '#2d2552', 2, '#f7c234'), nm: 'البنكرياس', t: 'يفرز إنزيمات تحلل الكربوهيدرات والبروتينات والدهون في الأمعاء الدقيقة.' },
  saliv: { el: sv('ellipse', { cx: 206, cy: 46, rx: 12, ry: 8, fill: '#ff8fb8', stroke: '#2d2552', 'stroke-width': 2 }, G1), nm: 'الغدد اللعابية', t: 'تفرز اللعاب الذي فيه إنزيم يبدأ تحليل النشا.' },
};
sv('circle', { cx: 240, cy: 40, r: 16, fill: '#ffd3cc', stroke: '#2d2552', 'stroke-width': 2 }, G1);
Object.keys(organs).forEach(k => { const o = organs[k]; o.el.style.cursor = 'pointer'; o.el.addEventListener('click', () => { seen.organs.add(k); info = o.nm + ': ' + o.t; o.el.setAttribute('stroke', '#21a383'); o.el.setAttribute('stroke-width', 4); upd(); }); });
const labels = [[240, 22, 'الفم'], [90, 128, 'الكبد'], [182, 236, 'المرارة'], [360, 168, 'المعدة'], [372, 250, 'البنكرياس'], [252, 298, 'الأمعاء الدقيقة'], [140, 300, 'الأمعاء الغليظة'], [222, 66, 'المريء']];
labels.forEach(l => K.stext(G1, l[0], l[1], l[2], { size: 11.5, bold: true }));
const STOPS = [
  { x: 240, y: 42, nm: 'الفم', k: 'ميكانيكي وكيميائي', d: 'الأسنان تمضغ، واللسان يخلط، وإنزيم اللعاب يبدأ تحليل النشا.', tm: 'ثوانٍ إلى دقيقة', sz: 5 },
  { x: 250, y: 110, nm: 'المريء', k: 'حركة دودية', d: 'انقباضات العضلات تدفع اللقمة إلى المعدة ولا هضم يذكر هنا.', tm: 'نحو 10 ثوانٍ', sz: 5 },
  { x: 300, y: 180, nm: 'المعدة', k: 'ميكانيكي وكيميائي', d: 'العضلات تخلط الطعام بالحمض والإنزيمات فيصير كيموسًا، والمخاط يحمي الجدار.', tm: '2 إلى 4 ساعات', sz: 4 },
  { x: 250, y: 300, nm: 'الأمعاء الدقيقة', k: 'كيميائي وامتصاص', d: 'الصفراء وإنزيمات البنكرياس تكمل الهضم، والخملات تمتص معظم الغذاء إلى الدم.', tm: '3 إلى 5 ساعات', sz: 2 },
  { x: 165, y: 300, nm: 'الأمعاء الغليظة', k: 'امتصاص الماء', d: 'تمتص الماء من البقايا، وتتكون الفضلات غير المهضومة.', tm: 'يوم أو أكثر', sz: 3 },
  { x: 250, y: 378, nm: 'نهاية القناة', k: 'إخراج', d: 'تخرج الفضلات التي لم يستطع الجسم هضمها.', tm: '', sz: 3 },
];
const bolus = sv('g', {}, G1); const bc = sv('circle', { r: 12, fill: '#f7b538', stroke: '#2d2552', 'stroke-width': 2 }, bolus);
let info = '';
// ---- الصحن
const G2 = sv('g', {});
sv('ellipse', { cx: 240, cy: 200, rx: 170, ry: 150, fill: '#ffffff', stroke: '#2d2552', 'stroke-width': 2.4 }, G2);
sv('ellipse', { cx: 240, cy: 200, rx: 134, ry: 116, fill: '#f4f0ff' }, G2);
const plateG = sv('g', {}, G2);
const FOODS = [['🍞', 'خبز', [0]], ['🍚', 'أرز', [0]], ['🥚', 'بيض', [1, 2]], ['🍗', 'دجاج', [1]], ['🫘', 'فول', [1, 4]], ['🥑', 'أفوكادو', [2, 3]], ['🥜', 'مكسرات', [2, 1]], ['🍊', 'برتقال', [3, 5]], ['🥕', 'جزر', [3]], ['🥛', 'حليب', [4, 1, 5]], ['🥬', 'سبانخ', [4, 3]], ['💧', 'ماء', [5]]];
const GR = ['كربوهيدرات', 'بروتينات', 'دهون', 'فيتامينات', 'أملاح معدنية', 'ماء'];
const chips = K.el('div'); chips.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px';
FOODS.forEach((f, i) => { const b = K.el('button', 'btn', f[0] + ' ' + f[1]); b.type = 'button'; b.style.cssText = 'padding:6px 10px;min-height:40px'; b.addEventListener('click', () => { if (picked.has(i)) picked.delete(i); else picked.add(i); b.classList.toggle('p', picked.has(i)); upd(); }); chips.appendChild(b); });
// التحكم
K.seg(ctl, { label: 'النشاط', options: [['trip', '🍎 رحلة اللقمة'], ['plate', '🍽️ صحني المتوازن']], value: mode }, v => { mode = v; upd(); });
const ps = K.slider(ctl, { label: 'أين اللقمة الآن؟', min: 0, max: STOPS.length - 1, step: 1, value: 0, fmt: v => STOPS[v].nm }, v => { pos = v; maxPos = Math.max(maxPos, v); if (v === STOPS.length - 1 && maxPos === v) seen.trip = 1; info = ''; upd(); });
const hint = K.el('p', null, 'واضغطي على الأعضاء الملحقة في الرسم: الغدد اللعابية والكبد والمرارة والبنكرياس.'); hint.style.cssText = 'margin:0;font-size:13.5px;color:var(--mute)'; ctl.appendChild(hint);
ctl.appendChild(chips);
const M = K.mission(side, [
  { t: 'حرّكي اللقمة من الفم حتى نهاية القناة', ok: s => s.trip },
  { t: 'اكتشفي الأعضاء الملحقة الأربعة', ok: s => s.organs.size >= 4 },
  { t: 'اصنعي صحنًا يغطي المجموعات الغذائية الست', ok: s => s.plate },
  { t: 'غطّي المجموعات الست بخمسة أطعمة فقط أو أقل', ok: s => s.few }
]);
let tgt = { x: STOPS[0].x, y: STOPS[0].y }, cur = { x: STOPS[0].x, y: STOPS[0].y };
K.loop(fig, (dt, tt) => { if (mode !== 'trip') return; cur.x += (tgt.x - cur.x) * Math.min(1, dt * 4); cur.y += (tgt.y - cur.y) * Math.min(1, dt * 4); bolus.setAttribute('transform', `translate(${cur.x} ${cur.y}) scale(${1 + 0.05 * Math.sin(tt * 6)})`); });
function upd() {
  const T = mode === 'trip';
  G1.style.display = T ? '' : 'none'; G2.style.display = T ? 'none' : '';
  [ps.el, hint].forEach(e => e.style.display = T ? '' : 'none'); chips.style.display = T ? 'none' : 'flex';
  if (T) {
    const st = STOPS[pos]; tgt = { x: st.x, y: st.y }; bc.setAttribute('r', st.sz * 2.6); bc.setAttribute('fill', pos >= 4 ? '#b07b4f' : pos === 3 ? '#ffd36e' : '#f7b538');
    stom.setAttribute('class', pos === 2 ? 'a-pulse' : '');
    out.innerHTML = '<div class="big">' + st.nm + '</div><div>نوع العمل: ' + st.k + (st.tm ? ' · المدة: ' + st.tm : '') + '</div><div class="verdict">' + (info || st.d) + '</div>';
  } else {
    plateG.innerHTML = ''; const arr = [...picked]; arr.forEach((i, k) => { const a = k / Math.max(1, arr.length) * 6.283; K.stext(plateG, 240 + (arr.length > 1 ? 80 * Math.cos(a) : 0), 214 + (arr.length > 1 ? 70 * Math.sin(a) : 0), FOODS[i][0], { size: 40 }); });
    const cov = new Set(); arr.forEach(i => FOODS[i][2].forEach(g => cov.add(g)));
    if (cov.size === 6) { seen.plate = 1; if (arr.length <= 5) seen.few = 1; }
    out.innerHTML = '<div class="big">غطّيتِ ' + cov.size + ' من 6 مجموعات</div><div>' + GR.map((g, i) => (cov.has(i) ? '✅ ' : '⬜ ') + g).join(' · ') + '</div><div class="verdict">' + (cov.size === 6 ? 'صحن متوازن! فيه طاقة وبناء وتنظيم وماء.' : 'أضيفي أطعمة تكمل المجموعات الناقصة.') + '</div>';
  }
  M.check(seen);
}
upd();
