const { ctl, out, fig } = K.layout(root);
let Pw = 1750, r = 2.5;
const P = new K.Plot(fig, { xmin: 0, xmax: 6, ymin: 0, ymax: 400, xlab: 'r (m)', ylab: 'E (lx)' });
K.slider(ctl, { label: 'التدفق الضوئي \\(P\\)', min: 500, max: 5000, step: 250, value: Pw, fmt: v => v + ' lm' }, v => { Pw = v; upd(); });
K.slider(ctl, { label: 'المسافة \\(r\\)', min: 0.5, max: 6, step: 0.1, value: r, fmt: v => v.toFixed(1) + ' m' }, v => { r = v; upd(); });
const E = x => Pw / (4 * Math.PI * x * x);
P.draw = p => {
  p.hband(300, 500, 'c5', 0.12);
  p.fn(E, 'c1', { w: 3, from: 0.2 });
  p.fn(x => 1750 / (4 * Math.PI * x * x), 'mute', { w: 1.4, dash: [5, 5], from: 0.2 });
  p.seg(r, 0, r, Math.min(E(r), 400), 'c2', { w: 1.2, dash: [4, 4] });
  p.pt(r, Math.min(E(r), 399), 'c2', { r: 7, ring: true });
  p.text(5.9, 330, 'مدى مناسب للقراءة', 'c5', { align: 'right', size: 12 });
};
function upd() {
  K.legend(P, Pw === 1750 ? [['c1', 'P = 1750\\ \\text{lm}']] : [['c1', 'P = ' + Pw + '\\ \\text{lm}'], ['mute', 'P = 1750\\ \\text{lm}']]);
  const e = E(r);
  let s = '<div>\\(E = \\dfrac{P}{4\\pi r^2} = \\dfrac{' + Pw + '}{4\\pi(' + r.toFixed(1) + ')^2}\\)</div><div class="big">\\(E \\approx ' + K.fmt(e, 4) + '\\ \\text{lx}\\)</div>';
  s += '<div>عند ضعف المسافة \\(' + (2 * r).toFixed(1) + '\\ \\text{m}\\): \\(E \\approx ' + K.fmt(E(2 * r), 4) + '\\ \\text{lx}\\) (الربع).</div>';
  s += '<div class="verdict">' + (e >= 300 && e <= 500 ? 'الاستضاءة في المدى المناسب للقراءة.' : e < 300 ? 'الاستضاءة أقل من المناسب للقراءة: قرّب المصباح أو زد تدفقه.' : 'الاستضاءة عالية جدًّا وقد تسبب الوهج: أبعد المصباح قليلًا.') + ' لاحظ أن المنحنى يهبط بسرعة لأن الضوء يتوزع على مساحة \\(4\\pi r^2\\).</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
