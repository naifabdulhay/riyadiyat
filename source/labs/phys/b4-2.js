const { ctl, out, fig } = K.layout(root);
let Vp = 220, Np = 2000, Ns = 100, RL = 5.5;
const P = new K.Plot(fig, { xmin: 0, xmax: 16, ymin: 0, ymax: 10, bare: true, equal: true });
K.slider(ctl, { label: 'جهد الابتدائي \\(V_p\\)', min: 10, max: 400, step: 10, value: Vp, fmt: a => a + ' V' }, a => { Vp = a; upd(); });
K.slider(ctl, { label: 'لفات الابتدائي \\(N_p\\)', min: 50, max: 3000, step: 50, value: Np }, a => { Np = a; upd(); });
K.slider(ctl, { label: 'لفات الثانوي \\(N_s\\)', min: 50, max: 3000, step: 50, value: Ns }, a => { Ns = a; upd(); });
K.slider(ctl, { label: 'مقاومة الحمل \\(R\\)', min: 1, max: 500, step: 0.5, value: RL, fmt: a => a + ' Ω' }, a => { RL = a; upd(); });
function coil(p, x0, n, col) { const k = Math.max(2, Math.min(14, Math.round(n / 200))); for (let i = 0; i < k; i++) { const y = 2.6 + i * 4.8 / Math.max(1, k - 1); p.param(t => x0 + 0.9 * Math.cos(t), t => y + 0.18 * Math.sin(t), 0, 2 * Math.PI, col, { w: 2.2, n: 80 }); } return k; }
P.draw = p => {
  p.poly([[4, 1.5], [12, 1.5], [12, 8.5], [4, 8.5]], 'mute', { close: true, fill: 'mute', alpha: 0.35, w: 1.5 });
  p.poly([[5.4, 2.9], [10.6, 2.9], [10.6, 7.1], [5.4, 7.1]], 'paper', { close: true, fill: 'paper', alpha: 1, w: 1.5 });
  coil(p, 4.7, Np, 'c1'); coil(p, 11.3, Ns, 'c4');
  p.seg(3.8, 2.6, 1.5, 2.6, 'c1', { w: 2 }); p.seg(3.8, 7.4, 1.5, 7.4, 'c1', { w: 2 }); p.param(t => 1.5 + 0.7 * Math.cos(t), t => 5 + 0.7 * Math.sin(t), 0, 2 * Math.PI, 'c1', { w: 2 }); p.fn(x => 5 + 0.35 * Math.sin((x - 1.5) * 6), 'c1', { w: 2, from: 1, to: 2 });
  p.seg(1.5, 2.6, 1.5, 4.3, 'c1', { w: 2 }); p.seg(1.5, 5.7, 1.5, 7.4, 'c1', { w: 2 });
  p.seg(12.2, 2.6, 14.5, 2.6, 'c4', { w: 2 }); p.seg(12.2, 7.4, 14.5, 7.4, 'c4', { w: 2 });
  const pts = [[14.5, 2.6]]; for (let i = 1; i < 8; i++) pts.push([14.5 + (i % 2 ? 0.3 : -0.3), 2.6 + 4.8 * i / 8]); pts.push([14.5, 7.4]); p.poly(pts, 'c5', { w: 2.5 });
  p.text(4.7, 9.3, 'الابتدائي', 'c1', { align: 'center', size: 12, bold: true }); p.text(11.3, 9.3, 'الثانوي', 'c4', { align: 'center', size: 12, bold: true }); p.text(15.4, 5, 'R', 'c5', { bold: true });
};
function upd() {
  const r = Ns / Np, Vs = Vp * r, Is = Vs / RL, Ip = Is * r, Pw = Vs * Is;
  let s = '<div>\\(\\dfrac{N_s}{N_p} = \\dfrac{' + Ns + '}{' + Np + '} \\approx ' + K.fmt(r, 4) + '\\) — محول <b>' + (r > 1 ? 'رافع' : r < 1 ? 'خافض' : 'نسبته 1') + '</b></div>';
  s += '<div class="tbl-out"><table class="t"><thead><tr><th></th><th>\\(V\\ (\\text{V})\\)</th><th>\\(I\\ (\\text{A})\\)</th><th>\\(P\\ (\\text{W})\\)</th></tr></thead><tbody>';
  s += '<tr><td>الابتدائي</td><td>' + K.fmt(Vp, 4) + '</td><td>' + K.fmt(Ip, 3) + '</td><td>' + K.fmt(Vp * Ip, 4) + '</td></tr>';
  s += '<tr><td>الثانوي</td><td>' + K.fmt(Vs, 4) + '</td><td>' + K.fmt(Is, 3) + '</td><td>' + K.fmt(Pw, 4) + '</td></tr></tbody></table></div>';
  s += '<div class="verdict">في المحول المثالي القدرة متساوية في الملفين: ما يُكسب في الجهد يُخسر في التيار. ' + (r > 1 ? 'الجهد ارتفع فقلّ التيار في الثانوي.' : r < 1 ? 'الجهد انخفض فزاد التيار في الثانوي.' : '') + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
