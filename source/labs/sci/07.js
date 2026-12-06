// مختبر: حوض الطفو (الكثافة ومبدأ أرخميدس) والرافعة الهيدروليكية (مبدأ باسكال)
const { ctl, out, fig, side } = K.layout(root);
out.setAttribute('aria-live', 'off');
const S = K.svgIn(fig, 480, 400, 'حوض ماء فيه جسم، ورافعة هيدروليكية');
const sv = (t, a, p) => K.sv(t, a, p || S);
const OBJ = [['cork', 'فلين', 0.25, '#e2b98f'], ['wood', 'خشب', 0.6, '#c98a4b'], ['ice', 'ثلج', 0.92, '#d3ebff'], ['egg', 'بيضة', 1.05, '#fff3dc'], ['plastic', 'بلاستيك', 1.2, '#8b6ee8'], ['al', 'ألومنيوم', 2.7, '#b8b3cc'], ['iron', 'حديد', 7.9, '#6b6f80']];
let mode = 'float', oi = 3, rhoF = 1.0, y = 60, vy = 0, F1 = 100, A1 = 0.01, A2 = 0.5, seen = { fl: 0, sk: 0, sus: 0, lift: 0, small: 0 };
sv('rect', { x: 0, y: 0, width: 480, height: 400, fill: '#f5fbff' });
// ---- الحوض
const G1 = sv('g', {});
const TX = 90, TW = 300, TB = 360, VOL = 30; // حجم الجسم بالنسبة للعرض
const water = sv('rect', { x: TX + 3, width: TW - 6, fill: '#86cdf5', opacity: 0.75 }, G1);
sv('path', { d: `M${TX} 90 L${TX} ${TB} L${TX + TW} ${TB} L${TX + TW} 90`, fill: 'none', stroke: '#2d2552', 'stroke-width': 3 }, G1);
const body = sv('rect', { x: 210, width: 60, height: 60, rx: 10, stroke: '#2d2552', 'stroke-width': 2.4 }, G1);
const bodyL = K.stext(G1, 240, 0, '', { size: 13, bold: true });
const wArr = sv('g', {}, G1), bArr = sv('g', {}, G1);
const wl = sv('line', { stroke: '#f2716b', 'stroke-width': 4, 'stroke-linecap': 'round' }, wArr), wh = sv('path', { fill: '#f2716b' }, wArr);
const bl = sv('line', { stroke: '#2fb490', 'stroke-width': 4, 'stroke-linecap': 'round' }, bArr), bh = sv('path', { fill: '#2fb490' }, bArr);
K.stext(G1, 420, 120, 'الوزن', { size: 12, fill: '#f2716b', bold: true, anchor: 'start' }); sv('rect', { x: 400, y: 110, width: 14, height: 6, fill: '#f2716b' }, G1);
K.stext(G1, 420, 142, 'الطفو', { size: 12, fill: '#2fb490', bold: true, anchor: 'start' }); sv('rect', { x: 400, y: 132, width: 14, height: 6, fill: '#2fb490' }, G1);
const lvlL = K.stext(G1, 240, 380, '', { size: 12.5 });
// ---- الرافعة
const G2 = sv('g', {});
const fluid = sv('path', { fill: '#86cdf5', opacity: 0.8, stroke: '#2d2552', 'stroke-width': 2.4 }, G2);
const p1 = sv('rect', { height: 16, rx: 4, fill: '#b8b3cc', stroke: '#2d2552', 'stroke-width': 2 }, G2);
const p2 = sv('rect', { height: 18, rx: 4, fill: '#b8b3cc', stroke: '#2d2552', 'stroke-width': 2 }, G2);
const car = sv('g', {}, G2); sv('rect', { x: -50, y: -40, width: 100, height: 26, rx: 10, fill: '#f2716b', stroke: '#2d2552', 'stroke-width': 2 }, car); sv('path', { d: 'M-30 -40 L-18 -58 L18 -58 L30 -40Z', fill: '#ffd3cc', stroke: '#2d2552', 'stroke-width': 2 }, car); sv('circle', { cx: -28, cy: -12, r: 10, fill: '#2d2552' }, car); sv('circle', { cx: 28, cy: -12, r: 10, fill: '#2d2552' }, car);
const fArr = sv('path', { fill: '#f2716b' }, G2);
const fL = K.stext(G2, 0, 0, '', { size: 12.5, bold: true, fill: '#f2716b' }), pL = K.stext(G2, 240, 380, '', { size: 13, bold: true });
let lift = 0;
// التحكم
K.seg(ctl, { label: 'النشاط', options: [['float', '🛁 حوض الطفو'], ['hyd', '🚗 الرافعة']], value: mode }, v => { mode = v; upd(); });
const oSel = K.select(ctl, { label: 'الجسم', options: OBJ.map((o, i) => [i, o[1] + ' (' + o[2] + ' جم/سم³)']), value: oi }, v => { oi = +v; y = 60; vy = 0; upd(); });
const fSl = K.slider(ctl, { label: 'كثافة السائل (أضيفي ملحًا لزيادتها)', min: 0.8, max: 1.3, step: 0.01, value: rhoF, fmt: v => v.toFixed(2) + ' جم/سم³' }, v => { rhoF = v; upd(); });
const dB = K.el('button', 'btn', '⤵ أسقطي الجسم من جديد'); dB.type = 'button'; ctl.appendChild(dB); dB.addEventListener('click', () => { y = 60; vy = 0; });
const s1 = K.slider(ctl, { label: 'القوة على المكبس الصغير \\(F_1\\)', min: 20, max: 1000, step: 10, value: F1, fmt: v => v + ' N' }, v => { F1 = v; upd(); });
const s2 = K.slider(ctl, { label: 'مساحة المكبس الصغير', min: 0.005, max: 0.05, step: 0.005, value: A1, fmt: v => v + ' m²' }, v => { A1 = v; upd(); });
const s3 = K.slider(ctl, { label: 'مساحة المكبس الكبير', min: 0.1, max: 1, step: 0.05, value: A2, fmt: v => v + ' m²' }, v => { A2 = v; upd(); });
const CAR = 10000;
const arrow = (l, h, x, y1, y2) => { l.setAttribute('x1', x); l.setAttribute('x2', x); l.setAttribute('y1', y1); l.setAttribute('y2', y2 + (y2 > y1 ? -8 : 8)); const d = y2 > y1 ? 1 : -1; h.setAttribute('d', `M${x - 8} ${y2 - 10 * d} L${x + 8} ${y2 - 10 * d} L${x} ${y2}Z`); h.parentNode.style.display = Math.abs(y2 - y1) < 4 ? 'none' : ''; };
const M = K.mission(side, [
  { t: 'اجعلي جسمًا يطفو', ok: s => s.fl }, { t: 'اجعلي جسمًا يغوص', ok: s => s.sk },
  { t: 'اجعلي البيضة معلّقة داخل السائل', ok: s => s.sus },
  { t: 'ارفعي السيارة (10000 نيوتن) بالرافعة', ok: s => s.lift },
  { t: 'ارفعيها بقوة لا تزيد على 200 نيوتن', ok: s => s.small }
]);
let acc = 0, mood = '';
K.loop(fig, (dt) => {
  if (mode === 'float') {
    const rho = OBJ[oi][2], H = 60, surf = 130;
    const sub = Math.max(0, Math.min(1, (y + H - surf) / H)); // نسبة المغمور
    const W = rho, Bf = rhoF * sub; let a = (W - Bf) / Math.max(rho, 0.3) * 900 - vy * 3.2;
    vy += a * dt; y += vy * dt;
    if (y + H > TB - 4) { y = TB - 4 - H; vy = 0; }
    body.setAttribute('y', y); bodyL.setAttribute('y', y + 36);
    const cx = 240, wy = y + H / 2; arrow(wl, wh, cx - 44, wy, wy + 18 + W * 14); arrow(bl, bh, cx + 44, wy, wy - (Bf * 14 + (Bf > 0.01 ? 18 : 0)));
    const lvl = 130 - sub * 6; water.setAttribute('y', lvl); water.setAttribute('height', TB - lvl);
    acc += dt; if (acc > 0.15) { acc = 0; status(sub); }
  } else {
    const P = F1 / A1, F2 = P * A2, target = F2 >= CAR ? 1 : 0; lift += (target - lift) * Math.min(1, dt * 2);
    drawHyd(P, F2);
  }
});
function status(sub) {
  const rho = OBJ[oi][2], d = rho - rhoF, atRest = Math.abs(vy) < 6;
  mood = d < -0.015 ? 'fl' : d > 0.015 ? 'sk' : 'sus';
  if (atRest) { if (mood === 'fl') seen.fl = 1; if (mood === 'sk') seen.sk = 1; if (mood === 'sus' && OBJ[oi][0] === 'egg' && sub > 0.98 && y + 60 < TB - 10) seen.sus = 1; }
  out.innerHTML = '<div class="big">' + (mood === 'fl' ? 'يطفو 🛟' : mood === 'sk' ? 'يغوص ⚓' : 'معلّق في السائل 🎈') + '</div><div>كثافة الجسم ' + rho + ' · كثافة السائل ' + rhoF.toFixed(2) + ' جم/سم³ · المغمور ' + Math.round(sub * 100) + '٪</div><div class="verdict">' +
    (mood === 'fl' ? 'الجسم أقل كثافة من السائل؛ يغوص منه جزء حتى تساوي قوة الطفو وزنه.' : mood === 'sk' ? 'الجسم أكثر كثافة؛ حتى وهو مغمور كله تبقى قوة الطفو أصغر من وزنه.' : 'الكثافتان متساويتان تقريبًا؛ قوة الطفو تساوي الوزن والجسم مغمور كله.') + '</div>';
  M.check(seen);
}
function drawHyd(P, F2) {
  const w1 = 20 + A1 * 1200, w2 = 60 + A2 * 180, x1 = 120, x2 = 330, base = 330, h1 = 160, h2 = 230 - lift * 50;
  fluid.setAttribute('d', `M${x1 - w1 / 2} ${h1} L${x1 - w1 / 2} ${base} L${x2 + w2 / 2} ${base} L${x2 + w2 / 2} ${h2} L${x2 - w2 / 2} ${h2} L${x2 - w2 / 2} ${base - 40} L${x1 + w1 / 2} ${base - 40} L${x1 + w1 / 2} ${h1} Z`);
  p1.setAttribute('x', x1 - w1 / 2 - 3); p1.setAttribute('width', w1 + 6); p1.setAttribute('y', h1 - 16 + lift * 40);
  p2.setAttribute('x', x2 - w2 / 2 - 3); p2.setAttribute('width', w2 + 6); p2.setAttribute('y', h2 - 18);
  car.setAttribute('transform', `translate(${x2} ${h2 - 18})`);
  const ay = h1 - 16 + lift * 40, len = 20 + F1 / 1000 * 70; fArr.setAttribute('d', `M${x1 - 4} ${ay - len} L${x1 + 4} ${ay - len} L${x1 + 4} ${ay - 12} L${x1 + 10} ${ay - 12} L${x1} ${ay} L${x1 - 10} ${ay - 12} L${x1 - 4} ${ay - 12}Z`);
  fL.setAttribute('x', x1); fL.setAttribute('y', ay - len - 8); fL.set('F₁ = ' + F1 + ' N');
  pL.set('الضغط في السائل = ' + Math.round(P).toLocaleString('en') + ' Pa');
  if (lift > 0.9) { seen.lift = 1; if (F1 <= 200) seen.small = 1; }
  acc += 0.016; if (acc > 0.15) { acc = 0;
    out.innerHTML = '<div class="big">\\(F_2 = P \\times A_2 \\approx ' + Math.round(F2).toLocaleString('en') + '\\ \\text{N}\\)</div><div>\\(P = F_1 \\div A_1 = ' + F1 + ' \\div ' + A1 + '\\)</div><div class="verdict">' + (F2 >= CAR ? 'ارتفعت السيارة! القوة الصغيرة صارت كبيرة لأن المكبس الكبير أوسع، والضغط واحد في كل السائل.' : 'القوة على المكبس الكبير أقل من وزن السيارة (10000 نيوتن). كبّري المكبس الكبير أو صغّري الصغير.') + '</div>';
    K.math(out); M.check(seen); }
}
function upd() {
  const F = mode === 'float';
  G1.style.display = F ? '' : 'none'; G2.style.display = F ? 'none' : '';
  [oSel.el, fSl.el, dB].forEach(e => e.style.display = F ? '' : 'none'); [s1.el, s2.el, s3.el].forEach(e => e.style.display = F ? 'none' : '');
  body.setAttribute('fill', OBJ[oi][3]); bodyL.set(OBJ[oi][1]); lvlL.set('مستوى الماء يرتفع حين يزيح الجسم جزءًا منه');
  if (!F) { acc = 1; }
}
upd();
