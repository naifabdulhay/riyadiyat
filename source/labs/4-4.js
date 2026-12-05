const { ctl, out, fig } = K.layout(root);
const PRE = {
  e: [1, 0, 4, -6, 0, -7], h: [16, 0, -25, -128, 0, -144], p: [0, 0, 4, 6, 0, -3], c: [3, 0, 3, -12, 6, 0], r: [4, -3, 1, 5, 0, -2], x: [3, 2, -5, 0, 0, 7]
};
let co = PRE.e.slice();
const P = new K.Plot(fig, { xmin: -10, xmax: 10, ymin: -10, ymax: 10, equal: true });
K.seg(ctl, { label: 'أمثلة جاهزة', value: 'e', options: [['e', 'ناقص'], ['h', 'زائد'], ['p', 'مكافئ'], ['c', 'دائرة'], ['r', 'ناقص مدوَّر'], ['x', 'زائد مدوَّر']] }, v => { co = PRE[v].slice(); S.forEach((s, i) => { s.v = co[i]; }); upd(); });
const names = ['A', 'B', 'C', 'D', 'E', 'F'], rng = [[-20, 20], [-10, 10], [-30, 30], [-150, 150], [-60, 60], [-200, 200]];
const S = names.map((n, i) => K.slider(ctl, { label: 'المعامل \\(' + n + '\\)', min: rng[i][0], max: rng[i][1], step: 1, value: co[i] }, v => { co[i] = v; upd(); }));
const G = (x, y) => co[0] * x * x + co[1] * x * y + co[2] * y * y + co[3] * x + co[4] * y + co[5];
function term(c, s, first) { if (c === 0) return ''; const sg = c < 0 ? '-' : '+'; const m = Math.abs(c); const body = (m === 1 && s) ? s : m + s; return first ? (c < 0 ? '-' : '') + body : ' ' + sg + ' ' + body; }
function eqTex() { let s = ''; const parts = [[co[0], 'x^2'], [co[1], 'xy'], [co[2], 'y^2'], [co[3], 'x'], [co[4], 'y'], [co[5], '']]; parts.forEach(([c, v]) => { s += term(c, v, s === ''); }); return (s || '0') + ' = 0'; }
function hasCurve() { let pos = false, neg = false; for (let i = -40; i <= 40; i++) for (let j = -40; j <= 40; j++) { const v = G(i / 4, j / 4); if (v > 0) pos = true; else if (v < 0) neg = true; if (pos && neg) return true; } return false; }
P.draw = p => { p.implicit(G, 'c1', { w: 3, cell: 3 }); };
function upd() {
  const [A, B, C] = co, d = B * B - 4 * A * C;
  K.legend(P, []); P.host.querySelector('.legend').style.display = 'none';
  let type;
  if (A === 0 && B === 0 && C === 0) type = 'ليست معادلة قطع مخروطي (لا توجد حدود تربيعية).';
  else if (d < 0) type = (B === 0 && A === C) ? 'دائرة' : 'قطع ناقص';
  else if (d === 0) type = 'قطع مكافئ'; else type = 'قطع زائد';
  let h = '<h4>\\(' + eqTex() + '\\)</h4><div>\\(B^2 - 4AC = (' + B + ')^2 - 4(' + A + ')(' + C + ') = ' + d + '\\)</div>';
  h += '<div class="big">' + (d < 0 ? 'سالب ⟸ ' : d === 0 ? 'صفر ⟸ ' : 'موجب ⟸ ') + type + '</div>';
  if (B !== 0) h += '<div>يوجد حد \\(xy\\)، لذا القطع <b>مدوَّر</b> بالنسبة للمحورين.</div>';
  else if (!(A === 0 && C === 0)) h += '<div>\\(B = 0\\): يمكن إكمال المربع للوصول إلى الصورة القياسية.</div>';
  const vis = hasCurve();
  h += '<div class="verdict">' + (vis ? 'المنحنى المرسوم هو مجموعة النقاط التي تحقق المعادلة.' : 'لا تظهر نقاط في هذه النافذة: قد يكون القطع خارجها، أو «منحلًّا» (نقطة واحدة أو لا توجد نقاط حقيقية). جرّب تغيير F.') + '</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
