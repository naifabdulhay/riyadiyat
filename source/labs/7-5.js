const { ctl, out, fig } = K.layout(root);
let mu = 170, sg = 8, za = -1, zb = 1;
const P = new K.Plot(fig, { xmin: 130, xmax: 210, ymin: -0.006, ymax: 0.06, ylab: '' });
K.slider(ctl, { label: 'المتوسط \\(\\mu\\)', min: 150, max: 190, step: 1, value: mu }, v => { mu = v; upd(); });
K.slider(ctl, { label: 'الانحراف المعياري \\(\\sigma\\)', min: 4, max: 15, step: 0.5, value: sg }, v => { sg = v; upd(); });
K.slider(ctl, { label: 'بداية الفترة \\(a\\) (بوحدات \\(\\sigma\\))', min: -3.5, max: 3.5, step: 0.25, value: za, fmt: v => 'μ ' + (v < 0 ? '− ' + Math.abs(v) : '+ ' + v) + 'σ' }, v => { za = v; upd(); });
K.slider(ctl, { label: 'نهاية الفترة \\(b\\) (بوحدات \\(\\sigma\\))', min: -3.5, max: 3.5, step: 0.25, value: zb, fmt: v => 'μ ' + (v < 0 ? '− ' + Math.abs(v) : '+ ' + v) + 'σ' }, v => { zb = v; upd(); });
function erf(x) { const s = Math.sign(x); x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; }
const Phi = z => 0.5 * (1 + erf(z / Math.SQRT2));
const pdf = x => Math.exp(-((x - mu) ** 2) / (2 * sg * sg)) / (sg * Math.sqrt(2 * Math.PI));
P.draw = p => {
  const a = mu + Math.min(za, zb) * sg, b = mu + Math.max(za, zb) * sg;
  p.fillUnder(pdf, () => 0, a, b, 'c2', 0.35);
  for (let k = -3; k <= 3; k++) { p.seg(mu + k * sg, 0, mu + k * sg, pdf(mu + k * sg), k ? 'grid2' : 'c4', { w: k ? 1.2 : 2, dash: k ? [3, 4] : null }); p.text(mu + k * sg, -0.0035, k === 0 ? 'μ' : (k > 0 ? 'μ+' + k + 'σ' : 'μ−' + (-k) + 'σ'), 'mute', { align: 'center', size: 11 }); }
  p.fn(pdf, 'c1', { w: 3 });
};
function upd() {
  P.set({ xmin: mu - 4.2 * sg, xmax: mu + 4.2 * sg, ymin: -0.08 / sg * 0.6, ymax: 0.5 / sg, xstep: sg, ystep: null });
  const lo = Math.min(za, zb), hi = Math.max(za, zb), area = Phi(hi) - Phi(lo), f = x => K.fmt(x, 1);
  K.legend(P, [['c1', '\\text{normal curve}'], ['c2', '\\text{area} = P(a < X < b)']]);
  let h = '<h4>\\(P(' + f(mu + lo * sg) + ' < X < ' + f(mu + hi * sg) + ')\\)</h4><div class="big">\\(\\approx ' + K.fmt(area * 100, 1) + '\\%\\)</div>';
  const known = { '-1,1': 68, '-2,2': 95, '-3,3': 99.7, '0,1': 34, '-1,0': 34, '1,2': 13.5, '-2,-1': 13.5, '2,3': 2.35, '-3,-2': 2.35, '-1,2': 81.5 }[lo + ',' + hi];
  h += '<div>المئين للقيمة \\(' + f(mu + hi * sg) + '\\) نحو \\(' + K.fmt(Phi(hi) * 100, 1) + '\\)</div>';
  h += '<div class="verdict">' + (known ? 'القانون التجريبي يقدّر هذه المساحة بـ ' + known + '%.' : 'قسّم الفترة إلى أجزاء معروفة (34%، 13.5%، 2.35%، 0.15%) لتقديرها بالقانون التجريبي.') + ' تغيير σ يغيّر انتشار المنحنى، لكن المساحة الكلية تبقى 1.</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
