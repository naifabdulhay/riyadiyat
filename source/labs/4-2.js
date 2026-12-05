const { ctl, out, fig } = K.layout(root);
let rx = 5, ry = 3, h = 0, k = 0, ang = 60;
const P = new K.Plot(fig, { xmin: -9, xmax: 9, ymin: -9, ymax: 9, equal: true });
K.slider(ctl, { label: 'نصف طول المحور الأفقي', min: 1, max: 7, step: 0.5, value: rx }, v => { rx = v; upd(); });
K.slider(ctl, { label: 'نصف طول المحور الرأسي', min: 1, max: 7, step: 0.5, value: ry }, v => { ry = v; upd(); });
K.slider(ctl, { label: 'المركز \\(h\\)', min: -4, max: 4, step: 0.5, value: h }, v => { h = v; upd(); });
K.slider(ctl, { label: 'المركز \\(k\\)', min: -4, max: 4, step: 0.5, value: k }, v => { k = v; upd(); });
const sa = K.slider(ctl, { label: 'موضع النقطة \\(P\\) (زاوية)', min: 0, max: 360, step: 5, value: ang, fmt: v => v + '°' }, v => { ang = v; upd(); });
const R = d => d * Math.PI / 180;
const geo = () => { const hor = rx >= ry, a = Math.max(rx, ry), b = Math.min(rx, ry), c = Math.sqrt(a * a - b * b); return { hor, a, b, c, F1: hor ? [h - c, k] : [h, k - c], F2: hor ? [h + c, k] : [h, k + c] }; };
const Pp = () => [h + rx * Math.cos(R(ang)), k + ry * Math.sin(R(ang))];
P.drags = [{ x: () => Pp()[0], y: () => Pp()[1], move: (x, y) => { let d = Math.atan2((y - k) / ry, (x - h) / rx) * 180 / Math.PI; if (d < 0) d += 360; ang = Math.round(d / 5) * 5 % 360; sa.v = ang; upd(); } }];
P.draw = p => {
  const g = geo();
  p.param(t => h + rx * Math.cos(t), t => k + ry * Math.sin(t), 0, 2 * Math.PI, 'c1', { w: 3, fill: 'c1', alpha: 0.06 });
  if (g.hor) { p.seg(h - g.a, k, h + g.a, k, 'c3', { w: 1.8 }); p.seg(h, k - g.b, h, k + g.b, 'c4', { w: 1.8 }); } else { p.seg(h, k - g.a, h, k + g.a, 'c3', { w: 1.8 }); p.seg(h - g.b, k, h + g.b, k, 'c4', { w: 1.8 }); }
  const [px, py] = Pp();
  p.seg(px, py, g.F1[0], g.F1[1], 'c2', { w: 2.2 }); p.seg(px, py, g.F2[0], g.F2[1], 'c5', { w: 2.2 });
  p.pt(h, k, 'c1', { r: 5 });
  p.pt(g.F1[0], g.F1[1], 'c2', { r: 6.5, label: 'F₁', lc: 'c2', dy: 14 }); p.pt(g.F2[0], g.F2[1], 'c5', { r: 6.5, label: 'F₂', lc: 'c5', dy: 14 });
  p.pt(px, py, 'ink', { r: 7, ring: true, label: 'P' });
};
function upd() {
  const g = geo(), f = v => K.fmt(v, 2), [px, py] = Pp();
  const d1 = Math.hypot(px - g.F1[0], py - g.F1[1]), d2 = Math.hypot(px - g.F2[0], py - g.F2[1]);
  const sx = h === 0 ? 'x^2' : '(x ' + (h > 0 ? '- ' + f(h) : '+ ' + f(-h)) + ')^2', sy = k === 0 ? 'y^2' : '(y ' + (k > 0 ? '- ' + f(k) : '+ ' + f(-k)) + ')^2';
  const circle = Math.abs(rx - ry) < 1e-9;
  const eq = circle ? sx + ' + ' + sy + ' = ' + f(rx * rx) : '\\dfrac{' + sx + '}{' + f(rx * rx) + '} + \\dfrac{' + sy + '}{' + f(ry * ry) + '} = 1';
  K.legend(P, [['c2', 'PF_1'], ['c5', 'PF_2'], ['c3', '\\text{major}'], ['c4', '\\text{minor}']]);
  let html = '<h4>\\(' + eq + '\\)</h4>';
  html += '<div class="tbl-out"><table class="t"><tbody><tr><td>\\(a\\)</td><td>\\(' + f(g.a) + '\\)</td><td>\\(b\\)</td><td>\\(' + f(g.b) + '\\)</td><td>\\(c = \\sqrt{a^2 - b^2}\\)</td><td>\\(' + f(g.c) + '\\)</td></tr></tbody></table></div>';
  html += '<div>البؤرتان: \\((' + f(g.F1[0]) + ', ' + f(g.F1[1]) + ')\\) و \\((' + f(g.F2[0]) + ', ' + f(g.F2[1]) + ')\\)، المحور الأكبر ' + (circle ? '—' : g.hor ? 'أفقي' : 'رأسي') + '</div>';
  html += '<div class="big" style="font-size:18px">\\(PF_1 + PF_2 = ' + f(d1) + ' + ' + f(d2) + ' = ' + f(d1 + d2) + ' = 2a\\)</div>';
  html += '<div class="verdict">الاختلاف المركزي \\(e = \\dfrac{c}{a} = ' + K.fmt(g.c / g.a, 3) + '\\). ' + (circle ? 'لأن \\(a = b\\): البؤرتان انطبقتا على المركز، والشكل <b>دائرة</b> نصف قطرها \\(' + f(rx) + '\\).' : g.c / g.a < 0.4 ? 'القطع قريب من الدائرة.' : g.c / g.a > 0.85 ? 'القطع شديد الاستطالة.' : 'قطع ناقص متوسط الاستطالة.') + '</div>';
  out.innerHTML = html; K.math(out); P.render();
}
upd();
