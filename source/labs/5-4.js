const { ctl, out, fig } = K.layout(root);
let A = [2, 3, 4], Bp = [-3, 1, 2], phi = -35;
const P = new K.Plot(fig, { xmin: -7, xmax: 7, ymin: -6, ymax: 7, equal: true, bare: true });
const V = K.v3({ phi: phi });
const names = ['x', 'y', 'z'];
names.forEach((n, i) => K.slider(ctl, { label: 'النقطة \\(A\\): الإحداثي \\(' + n + '\\)', min: -5, max: 5, step: 1, value: A[i] }, v => { A[i] = v; upd(); }));
names.forEach((n, i) => K.slider(ctl, { label: 'النقطة \\(B\\): الإحداثي \\(' + n + '\\)', min: -5, max: 5, step: 1, value: Bp[i] }, v => { Bp[i] = v; upd(); }));
K.slider(ctl, { label: 'زاوية الرؤية', min: -180, max: 180, step: 5, value: phi, fmt: v => v + '°' }, v => { V.o.phi = v; upd(); });
P.draw = p => {
  V.grid(p, 5); V.axes(p, 5.5);
  V.box(p, A, 'c1'); V.box(p, Bp, 'c3');
  V.seg(p, A, Bp, 'c2', { w: 3.4, arrow: true });
  const M = A.map((v, i) => (v + Bp[i]) / 2); V.pt(p, M, 'c5', { r: 5, label: 'M' });
  V.pt(p, A, 'c1', { r: 7, ring: true, label: 'A(' + A.join(', ') + ')' }); V.pt(p, Bp, 'c3', { r: 7, ring: true, label: 'B(' + Bp.join(', ') + ')', lc: 'c3' });
};
function oct(q) { if (q.filter(v => v === 0).length >= 2) return q.every(v => v === 0) ? 'نقطة الأصل' : 'على أحد المحاور'; if (q.some(v => v === 0)) return 'في أحد المستويات الإحداثية'; if (q.every(v => v > 0)) return 'في الثمن الأول'; return 'في ثمن آخر (إشارات: ' + q.map(v => v > 0 ? '+' : '−').join(' ') + ')'; }
function upd() {
  const d = Bp.map((v, i) => v - A[i]), L = Math.hypot(...d), M = A.map((v, i) => (v + Bp[i]) / 2), f = x => K.fmt(x, 2);
  K.legend(P, [['c1', 'A'], ['c3', 'B'], ['c2', '\\overrightarrow{AB}']]);
  let h = '<h4>\\(\\overrightarrow{AB} = \\langle ' + d.join(', ') + ' \\rangle = ' + d[0] + '\\vec i ' + (d[1] < 0 ? '- ' + (-d[1]) : '+ ' + d[1]) + '\\vec j ' + (d[2] < 0 ? '- ' + (-d[2]) : '+ ' + d[2]) + '\\vec k\\)</h4>';
  h += '<div>\\(AB = \\sqrt{' + d.map(v => '(' + v + ')^2').join(' + ') + '} = \\sqrt{' + d.reduce((s, v) => s + v * v, 0) + '} \\approx ' + f(L) + '\\)</div>';
  h += '<div>نقطة المنتصف \\(M(' + M.map(f).join(',\\ ') + ')\\)</div>';
  h += '<div class="verdict">\\(A\\) ' + oct(A) + '، و \\(B\\) ' + oct(Bp) + '. الخطوط المتقطعة ترسم مسار كل نقطة: على \\(x\\)، ثم موازيًا لـ \\(y\\)، ثم موازيًا لـ \\(z\\). غيّر زاوية الرؤية: الطول لا يتغير.</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
