const { ctl, out, fig } = K.layout(root);
const R = 8.31;
let mode = 'box', n = 1, T = 300, V = 0.025;
const P = new K.Plot(fig, { xmin: 0, xmax: 10, ymin: 0, ymax: 10, bare: true });
K.seg(ctl, { label: 'العرض', value: mode, options: [['box', 'الأسطوانة'], ['pv', 'منحنى بويل']] }, v => { mode = v; upd(); });
K.slider(ctl, { label: 'عدد المولات \\(n\\)', min: 0.5, max: 3, step: 0.5, value: n, fmt: v => v + ' mol' }, v => { n = v; upd(); });
K.slider(ctl, { label: 'درجة الحرارة \\(T\\)', min: 200, max: 600, step: 25, value: T, fmt: v => v + ' K' }, v => { T = v; upd(); });
K.slider(ctl, { label: 'الحجم \\(V\\)', min: 0.01, max: 0.05, step: 0.005, value: V, fmt: v => (v * 1000).toFixed(0) + ' L' }, v => { V = v; upd(); });
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
P.draw = p => {
  const Pr = n * R * T / V;
  if (mode === 'box') {
    const top = 1 + V / 0.05 * 7.6;
    p.poly([[1.5, top + 0.6], [1.5, 0.6], [6.5, 0.6], [6.5, top + 0.6]], 'ink', { w: 3 });
    p.poly([[1.6, top], [6.4, top], [6.4, top + 0.45], [1.6, top + 0.45]], 'mute', { close: true, fill: 'mute', alpha: 0.5, w: 1.5 });
    p.seg(4, top + 0.45, 4, 9.8, 'mute', { w: 4 });
    seed = 7; const N = Math.round(n * 18), sp = Math.sqrt(T / 300) * 0.45;
    for (let i = 0; i < N; i++) { const x = 1.8 + rnd() * 4.4, y = 0.9 + rnd() * (top - 1.2), a = rnd() * 6.283; p.pt(x, y, 'c1', { r: 4 }); if (i % 3 === 0) p.seg(x, y, x + sp * Math.cos(a), y + sp * Math.sin(a), 'c2', { w: 1.6, arrow: true }); }
    const g = Math.min(1, Pr / 6e5);
    p.poly([[8, 1], [9, 1], [9, 1 + 8 * g], [8, 1 + 8 * g]], 'c2', { close: true, fill: 'c2', alpha: 0.5, w: 1.5 });
    p.poly([[8, 1], [9, 1], [9, 9], [8, 9]], 'ink', { close: true, w: 1.5 });
    p.text(8.5, 9.5, 'الضغط', 'ink', { align: 'center', size: 13 });
  } else {
    p.fn(v => n * R * 300 / (v / 1000) / 1000, 'mute', { w: 1.6, dash: [6, 5] });
    p.fn(v => n * R * T / (v / 1000) / 1000, 'c1', { w: 3 });
    p.pt(V * 1000, Pr / 1000, 'c2', { r: 7, ring: true });
  }
};
function upd() {
  const Pr = n * R * T / V;
  if (mode === 'box') P.set({ xmin: 0, xmax: 10, ymin: 0, ymax: 10.2, bare: true, equal: false });
  else { P.set({ xmin: 0, xmax: 55, ymin: 0, ymax: 700, bare: false, xlab: 'V (L)', ylab: 'P (kPa)' }); K.legend(P, [['c1', 'T = ' + T + '\\ \\text{K}'], ['mute', 'T = 300\\ \\text{K}']]); }
  if (mode === 'box') { const lg = fig.querySelector('.legend'); if (lg) lg.innerHTML = ''; }
  let h = '<div>\\(P = \\dfrac{nRT}{V} = \\dfrac{(' + n + ')(8.31)(' + T + ')}{' + V.toFixed(3) + '}\\)</div>';
  h += '<div class="big">\\(P \\approx ' + K.fmt(Pr / 1000, 4) + '\\ \\text{kPa}\\)</div>';
  h += '<div>أي نحو \\(' + K.fmt(Pr / 101300, 3) + '\\) من الضغط الجوي.</div>';
  const v = mode === 'box' ? 'كل جزيء يصطدم بالجدار يدفعه، وكثرة الاصطدامات وسرعتها تعني ضغطًا أكبر: زيادة المولات تزيد الاصطدامات، ورفع الحرارة يزيد سرعة الجزيئات، وتصغير الحجم يجعلها تصطدم بالجدار أكثر.' : 'على المنحنى الواحد درجة الحرارة ثابتة، فحاصل ضرب \\(PV\\) ثابت: إذا تضاعف الحجم قلّ الضغط إلى النصف (قانون بويل). المنحنى المتقطع عند 300 K للمقارنة.';
  h += '<div class="verdict">' + v + '</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
