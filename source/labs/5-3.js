const { ctl, out, fig } = K.layout(root);
let a = [4, 1], b = [1, 3];
const P = new K.Plot(fig, { xmin: -6, xmax: 6, ymin: -6, ymax: 6, equal: true });
const note = K.el('div', null, 'اسحب رأسي المتجهين على الشبكة، أو اختر مثالًا:'); note.style.fontSize = '15px'; ctl.appendChild(note);
K.seg(ctl, { label: '', value: 'x', options: [['acute', 'حادة'], ['right', 'قائمة'], ['obtuse', 'منفرجة'], ['same', 'الاتجاه نفسه']] }, v => { const ex = { acute: [[4, 1], [1, 3]], right: [[3, 6].map(x => x / 1.5), [-4, 2].map(x => x / 1)], obtuse: [[3, 2], [-4, -1]], same: [[2, 1], [4, 2]] }[v]; a = ex[0].slice(); b = ex[1].slice(); upd(); });
const cl = x => Math.max(-5.5, Math.min(5.5, Math.round(x * 2) / 2));
P.drags = [{ x: () => a[0], y: () => a[1], move: (x, y) => { a = [cl(x), cl(y)]; upd(); } }, { x: () => b[0], y: () => b[1], move: (x, y) => { b = [cl(x), cl(y)]; upd(); } }];
const dot = () => a[0] * b[0] + a[1] * b[1];
P.draw = p => {
  const ma = Math.hypot(...a), mb = Math.hypot(...b);
  if (ma > 0 && mb > 0) { const t1 = Math.atan2(a[1], a[0]), t2 = Math.atan2(b[1], b[0]); let d = t2 - t1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; p.param(t => 0.8 * Math.cos(t), t => 0.8 * Math.sin(t), t1, t1 + d, 'c5', { w: 2.4 });
    const k = dot() / (ma * ma); p.seg(b[0], b[1], k * a[0], k * a[1], 'mute', { dash: [4, 4], w: 1.3 }); p.seg(0, 0, k * a[0], k * a[1], 'c4', { w: 5 }); }
  p.seg(0, 0, a[0], a[1], 'c1', { w: 3, arrow: true }); p.seg(0, 0, b[0], b[1], 'c3', { w: 3, arrow: true });
  p.pt(a[0], a[1], 'c1', { r: 6, label: 'a' }); p.pt(b[0], b[1], 'c3', { r: 6, label: 'b', lc: 'c3' });
};
function upd() {
  const d = dot(), ma = Math.hypot(...a), mb = Math.hypot(...b), f = x => K.fmt(x, 2);
  K.legend(P, [['c1', '\\vec a'], ['c3', '\\vec b'], ['c4', '\\text{projection of } \\vec b']]);
  let h = '<h4>\\(\\vec a = \\langle ' + f(a[0]) + ', ' + f(a[1]) + ' \\rangle\\)، \\(\\vec b = \\langle ' + f(b[0]) + ', ' + f(b[1]) + ' \\rangle\\)</h4>';
  h += '<div>\\(\\vec a \\cdot \\vec b = (' + f(a[0]) + ')(' + f(b[0]) + ') + (' + f(a[1]) + ')(' + f(b[1]) + ')\\)</div><div class="big">\\(= ' + f(d) + '\\)</div>';
  if (ma && mb) { const c = Math.max(-1, Math.min(1, d / (ma * mb))), th = Math.acos(c) * 180 / Math.PI;
    h += '<div>\\(\\cos\\theta = \\dfrac{' + f(d) + '}{' + f(ma) + ' \\times ' + f(mb) + '} = ' + K.fmt(c, 3) + '\\)، فـ \\(\\theta \\approx ' + K.fmt(th, 1) + '^\\circ\\)</div>';
    const kind = Math.abs(d) < 1e-9 ? 'المتجهان <b>متعامدان</b> (الزاوية قائمة) لأن الضرب الداخلي صفر.' : d > 0 ? 'الضرب الداخلي موجب: الزاوية <b>حادة</b>' + (Math.abs(th) < 0.01 ? '، والمتجهان في الاتجاه نفسه فالضرب الداخلي يساوي حاصل ضرب الطولين.' : '.') : 'الضرب الداخلي سالب: الزاوية <b>منفرجة</b>' + (Math.abs(th - 180) < 0.01 ? '، والمتجهان متعاكسان.' : '.');
    h += '<div class="verdict">' + kind + ' القطعة البنفسجية هي المسقط العمودي لـ \\(\\vec b\\) على \\(\\vec a\\)، وطولها مضروبًا في \\(|\\vec a|\\) يساوي الضرب الداخلي.</div>'; }
  else h += '<div class="verdict">أحد المتجهين صفري؛ الزاوية غير معرّفة.</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
