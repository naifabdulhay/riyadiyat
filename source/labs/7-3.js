const { ctl, out, fig } = K.layout(root);
let c = [120, 40, 30, 60], q = 'BA';
const P = new K.Plot(fig, { xmin: -0.5, xmax: 10.5, ymin: -1.5, ymax: 10.5, bare: true });
const L = ['يتناول الإفطار ويمارس', 'يتناول الإفطار ولا يمارس', 'لا يتناول ويمارس', 'لا يتناول ولا يمارس'];
c.forEach((v, i) => K.slider(ctl, { label: L[i], min: 0, max: 200, step: 5, value: v }, x => { c[i] = x; upd(); }));
K.seg(ctl, { label: 'الاحتمال المطلوب', value: q, options: [['BA', 'P(يمارس | يتناول)'], ['AB', 'P(يتناول | يمارس)'], ['BnA', 'P(يمارس | لا يتناول)']] }, v => { q = v; upd(); });
P.draw = p => {
  const T = c.reduce((a, b) => a + b, 0) || 1, rA = (c[0] + c[1]) / T, w1 = rA * 10;
  const hA = (c[0] + c[1]) ? c[0] / (c[0] + c[1]) * 10 : 0, hN = (c[2] + c[3]) ? c[2] / (c[2] + c[3]) * 10 : 0;
  const hl = (x0, y0, x1, y1, col, a) => p.poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], col, { close: true, fill: col, alpha: a, w: 1.5 });
  const on = { BA: [0, 1], AB: [0, 2], BnA: [2, 3] }[q];
  const cells = [[0, 10 - hA, w1, 10, 0], [0, 0, w1, 10 - hA, 1], [w1, 10 - hN, 10, 10, 2], [w1, 0, 10, 10 - hN, 3]];
  cells.forEach(([x0, y0, x1, y1, k]) => { const num = k === on[0]; const inCond = q === 'AB' ? (k === 0 || k === 2) : on.includes(k); hl(x0, y0, x1, y1, num ? 'c2' : inCond ? 'c3' : 'mute', num ? 0.55 : inCond ? 0.22 : 0.07); if (Math.abs(x1 - x0) > 0.6 && Math.abs(y1 - y0) > 0.6) p.text((x0 + x1) / 2, (y0 + y1) / 2, String(c[k]), 'ink', { align: 'center', bold: true }); });
  p.text(w1 / 2, -0.7, 'يتناول الإفطار', 'mute', { align: 'center', size: 12 }); p.text((w1 + 10) / 2, -0.7, 'لا يتناول', 'mute', { align: 'center', size: 12 });
};
function upd() {
  const T = c.reduce((a, b) => a + b, 0), A = c[0] + c[1], nA = c[2] + c[3], B = c[0] + c[2];
  const f = (a, b) => b ? K.fmt(a / b, 3) : '\\text{undefined}';
  P.host.querySelector('.legend') && (P.host.querySelector('.legend').style.display = 'none');
  let h = '<div class="tbl-out"><table class="t"><thead><tr><th></th><th>يمارس</th><th>لا يمارس</th><th>المجموع</th></tr></thead><tbody>' +
    '<tr><th>يتناول</th><td>' + c[0] + '</td><td>' + c[1] + '</td><td>' + A + '</td></tr><tr><th>لا يتناول</th><td>' + c[2] + '</td><td>' + c[3] + '</td><td>' + nA + '</td></tr><tr><th>المجموع</th><td>' + B + '</td><td>' + (c[1] + c[3]) + '</td><td>' + T + '</td></tr></tbody></table></div>';
  let num, den, name;
  if (q === 'BA') { num = c[0]; den = A; name = 'احتمال «يمارس» بشرط «يتناول الإفطار»'; } else if (q === 'AB') { num = c[0]; den = B; name = 'احتمال «يتناول الإفطار» بشرط «يمارس»'; } else { num = c[2]; den = nA; name = 'احتمال «يمارس» بشرط «لا يتناول الإفطار»'; }
  h += '<div>' + name + ':</div><div class="big" style="font-size:19px">\\(\\dfrac{' + num + '}{' + den + '} = ' + f(num, den) + '\\)</div>';
  const pB = T ? B / T : 0, pBA = A ? c[0] / A : 0;
  h += '<div>للمقارنة، احتمال «يمارس» دون شرط: \\(\\dfrac{' + B + '}{' + T + '} = ' + f(B, T) + '\\)</div>';
  h += '<div class="verdict">' + (Math.abs(pBA - pB) < 0.005 ? 'معرفة تناول الإفطار لا تغيّر احتمال ممارسة الرياضة: الحادثتان <b>مستقلتان</b>.' : 'احتمال ممارسة الرياضة يتغير بمعرفة تناول الإفطار: الحادثتان <b>غير مستقلتين</b>.') + ' في المخطط: الشرط يحدد المنطقة الزرقاء (المقام)، والبرتقالية هي البسط.</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
