const { ctl, out, fig } = K.layout(root);
let mode = 'ser', V = 12, R = [10, 15, 5];
const P = new K.Plot(fig, { xmin: 0, xmax: 12, ymin: 0, ymax: 9, bare: true, equal: true });
K.seg(ctl, { label: 'التوصيل', value: mode, options: [['ser', 'توالٍ'], ['par', 'توازٍ']] }, v => { mode = v; upd(); });
K.slider(ctl, { label: 'جهد البطارية', min: 3, max: 24, step: 1, value: V, fmt: v => v + ' V' }, v => { V = v; upd(); });
[0, 1, 2].forEach(i => K.slider(ctl, { label: '\\(R_' + (i + 1) + '\\)', min: 5, max: 60, step: 5, value: R[i], fmt: v => v + ' Ω' }, v => { R[i] = v; upd(); }));
const Req = () => mode === 'ser' ? R[0] + R[1] + R[2] : 1 / (1 / R[0] + 1 / R[1] + 1 / R[2]);
function zig(p, x1, y, x2, col, lab) { const n = 8, pts = [[x1, y]]; for (let i = 1; i < n; i++) pts.push([x1 + (x2 - x1) * i / n, y + (i % 2 ? 0.3 : -0.3)]); pts.push([x2, y]); p.poly(pts, col, { w: 2.5 }); p.text((x1 + x2) / 2, y + 0.75, lab, col, { align: 'center', size: 12, bold: true }); }
function zigV(p, x, y1, y2, col, lab) { const n = 8, pts = [[x, y1]]; for (let i = 1; i < n; i++) pts.push([x + (i % 2 ? 0.3 : -0.3), y1 + (y2 - y1) * i / n]); pts.push([x, y2]); p.poly(pts, col, { w: 2.5 }); p.text(x + 0.9, (y1 + y2) / 2, lab, col, { size: 12, bold: true }); }
P.draw = p => {
  const cols = ['c1', 'c4', 'c5'];
  // البطارية على اليسار
  p.seg(1, 1, 1, 4, 'ink', { w: 2.5 }); p.seg(1, 5, 1, 8, 'ink', { w: 2.5 });
  p.seg(0.3, 5, 1.7, 5, 'ink', { w: 3 }); p.seg(0.6, 4, 1.4, 4, 'ink', { w: 5 }); p.text(2.1, 5.1, V + ' V', 'ink', { size: 12 });
  if (mode === 'ser') {
    p.seg(1, 8, 2, 8, 'ink', { w: 2.5 }); zig(p, 2, 8, 4.5, cols[0], 'R₁'); p.seg(4.5, 8, 5.5, 8, 'ink', { w: 2.5 }); zig(p, 5.5, 8, 8, cols[1], 'R₂'); p.seg(8, 8, 10.5, 8, 'ink', { w: 2.5 });
    p.seg(10.5, 8, 10.5, 6.2, 'ink', { w: 2.5 }); zigV(p, 10.5, 6.2, 2.8, cols[2], 'R₃'); p.seg(10.5, 2.8, 10.5, 1, 'ink', { w: 2.5 }); p.seg(10.5, 1, 1, 1, 'ink', { w: 2.5 });
  } else {
    p.seg(1, 8, 10.5, 8, 'ink', { w: 2.5 }); p.seg(1, 1, 10.5, 1, 'ink', { w: 2.5 });
    [4, 7, 10.5].forEach((x, i) => { p.seg(x, 8, x, 6.3, 'ink', { w: 2.5 }); zigV(p, x, 6.3, 2.7, cols[i], 'R' + '₁₂₃'[i]); p.seg(x, 2.7, x, 1, 'ink', { w: 2.5 }); });
  }
};
function upd() {
  const Rq = Req(), I = V / Rq;
  let s = '<div>\\(R_{eq} ' + (mode === 'ser' ? '= R_1 + R_2 + R_3' : '= \\left(\\tfrac{1}{R_1} + \\tfrac{1}{R_2} + \\tfrac{1}{R_3}\\right)^{-1}') + ' \\approx ' + K.fmt(Rq, 4) + '\\ \\Omega\\)</div><div class="big">\\(I = ' + K.fmt(I, 3) + '\\ \\text{A}\\)</div>';
  s += '<div class="tbl-out"><table class="t"><thead><tr><th></th><th>\\(R\\ (\\Omega)\\)</th><th>\\(I\\ (\\text{A})\\)</th><th>\\(V\\ (\\text{V})\\)</th></tr></thead><tbody>';
  let sumV = 0, sumI = 0;
  R.forEach((r, i) => { const Ii = mode === 'ser' ? I : V / r, Vi = mode === 'ser' ? I * r : V; sumV += Vi; sumI += Ii; s += '<tr><td>\\(R_' + (i + 1) + '\\)</td><td>' + r + '</td><td>' + K.fmt(Ii, 3) + '</td><td>' + K.fmt(Vi, 3) + '</td></tr>'; });
  s += '</tbody></table></div>';
  s += '<div class="verdict">' + (mode === 'ser' ? 'التيار نفسه في المقاومات الثلاث، ومجموع الهبوط في الجهد \\(' + K.fmt(sumV, 3) + '\\ \\text{V}\\) يساوي جهد البطارية.' : 'فرق الجهد نفسه على كل فرع، ومجموع تيارات الفروع \\(' + K.fmt(sumI, 3) + '\\ \\text{A}\\) يساوي التيار الكلي. المقاومة المكافئة أصغر من أصغر مقاومة.') + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
