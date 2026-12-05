const { ctl, out, fig } = K.layout(root);
let th = 120, showNeg = false, showCo = false;
const P = new K.Plot(fig, { xmin: -1.7, xmax: 1.9, ymin: -1.7, ymax: 1.7, equal: true, xstep: 0.5, ystep: 0.5 });
const s = K.slider(ctl, { label: 'الزاوية \\(\\theta\\)', min: 0, max: 360, step: 5, value: th, fmt: v => v + '°' }, v => { th = v; upd(); });
K.check(ctl, 'أظهر النقطة المناظرة لـ \\(-\\theta\\)', false, v => { showNeg = v; upd(); });
K.check(ctl, 'أظهر النقطة المناظرة لـ \\(90^\\circ - \\theta\\)', false, v => { showCo = v; upd(); });
const R = d => d * Math.PI / 180, S = d => Math.sin(R(d)), C = d => Math.cos(R(d));
const nz = v => Math.abs(v) < 1e-10 ? 0 : v;
P.drags = [{ x: () => C(th), y: () => S(th), move: (x, y) => { let a = Math.atan2(y, x) * 180 / Math.PI; if (a < 0) a += 360; th = Math.round(a / 5) * 5 % 361; s.v = th; upd(); } }];
P.draw = p => {
  p.param(Math.cos, Math.sin, 0, 2 * Math.PI, 'mute', { w: 1.6 });
  const c = C(th), sn = S(th);
  p.param(t => 0.22 * Math.cos(t), t => 0.22 * Math.sin(t), 0, R(th), 'c5', { w: 2.2 });
  p.seg(0, 0, c, sn, 'ink', { w: 1.6 });
  p.seg(0, 0, c, 0, 'c3', { w: 4 }); p.seg(c, 0, c, sn, 'c2', { w: 4 });
  if (Math.abs(c) > 0.05) { const t = sn / c; if (Math.abs(t) < 3) { p.vline(1, 'grid2', { w: 1 }); p.seg(1, 0, 1, t, 'c4', { w: 4 }); p.seg(0, 0, 1, t, 'c4', { dash: [3, 4], w: 1.2 }); } }
  if (showNeg) { p.seg(0, 0, C(-th), S(-th), 'mute', { dash: [4, 4], w: 1.4 }); p.pt(C(-th), S(-th), 'c1', { r: 6, hollow: true, label: '−θ', lc: 'c1' }); }
  if (showCo) { p.seg(0, 0, C(90 - th), S(90 - th), 'mute', { dash: [4, 4], w: 1.4 }); p.pt(C(90 - th), S(90 - th), 'c5', { r: 6, hollow: true, label: '90°−θ', lc: 'c5' }); }
  p.pt(c, sn, 'ink', { r: 7, ring: true, label: '(' + K.fmt(nz(c), 3) + ', ' + K.fmt(nz(sn), 3) + ')', dy: sn >= 0 ? -16 : 16 });
};
function val(v) { return Number.isFinite(v) && Math.abs(v) < 1e6 ? K.fmt(nz(v), 4) : '\\text{غير معرّف}'; }
function upd() {
  const c = nz(C(th)), sn = nz(S(th));
  const tn = Math.abs(c) < 1e-10 ? NaN : sn / c, ct = Math.abs(sn) < 1e-10 ? NaN : c / sn, sc = Math.abs(c) < 1e-10 ? NaN : 1 / c, cs = Math.abs(sn) < 1e-10 ? NaN : 1 / sn;
  K.legend(P, [['c3', '\\cos\\theta'], ['c2', '\\sin\\theta'], ['c4', '\\tan\\theta']]);
  const quad = th % 90 === 0 ? 'على أحد المحورين' : th < 90 ? 'الربع الأول' : th < 180 ? 'الربع الثاني' : th < 270 ? 'الربع الثالث' : 'الربع الرابع';
  let h = '<h4>\\(\\theta = ' + th + '^\\circ\\) (' + quad + ')</h4><div class="tbl-out"><table class="t"><tbody>' +
    '<tr><td>\\(\\sin\\theta\\)</td><td>\\(' + val(sn) + '\\)</td><td>\\(\\csc\\theta\\)</td><td>\\(' + val(cs) + '\\)</td></tr>' +
    '<tr><td>\\(\\cos\\theta\\)</td><td>\\(' + val(c) + '\\)</td><td>\\(\\sec\\theta\\)</td><td>\\(' + val(sc) + '\\)</td></tr>' +
    '<tr><td>\\(\\tan\\theta\\)</td><td>\\(' + val(tn) + '\\)</td><td>\\(\\cot\\theta\\)</td><td>\\(' + val(ct) + '\\)</td></tr></tbody></table></div>';
  h += '<h4>تحقق من المتطابقات</h4><div>\\(\\sin^2\\theta + \\cos^2\\theta = ' + K.fmt(sn * sn, 4) + ' + ' + K.fmt(c * c, 4) + ' = ' + K.fmt(sn * sn + c * c, 4) + '\\)</div>';
  if (Number.isFinite(tn)) h += '<div>\\(\\tan^2\\theta + 1 = ' + K.fmt(tn * tn + 1, 4) + ' = \\sec^2\\theta\\)</div>';
  if (showNeg) h += '<div>\\(\\sin(-\\theta) = ' + val(nz(S(-th))) + ' = -\\sin\\theta\\)، \\(\\cos(-\\theta) = ' + val(nz(C(-th))) + ' = \\cos\\theta\\)</div>';
  if (showCo) h += '<div>\\(\\sin(90^\\circ - \\theta) = ' + val(nz(S(90 - th))) + ' = \\cos\\theta\\)</div>';
  h += '<div class="verdict">إحداثيا النقطة على دائرة الوحدة هما \\((\\cos\\theta, \\sin\\theta)\\)؛ ولأن بعدها عن الأصل \\(1\\) يكون دائمًا \\(\\sin^2\\theta + \\cos^2\\theta = 1\\).</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
