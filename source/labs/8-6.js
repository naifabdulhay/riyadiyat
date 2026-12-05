const { ctl, out, fig } = K.layout(root);
const FX = {
  sq: { tex: 'x^2', Ftex: '\\dfrac{x^3}{3}', f: x => x * x, F: x => x ** 3 / 3, r: [-2, 3], va: [-3, 3.5, -1.5, 9.5], vF: [-3, 3.5, -4, 9] },
  lin: { tex: '2x + 1', Ftex: 'x^2 + x', f: x => 2 * x + 1, F: x => x * x + x, r: [-1, 4], va: [-2, 4.5, -2, 10], vF: [-2, 4.5, -2, 21] },
  cub: { tex: 'x^3 - 3x', Ftex: '\\dfrac{x^4}{4} - \\dfrac{3x^2}{2}', f: x => x ** 3 - 3 * x, F: x => x ** 4 / 4 - 1.5 * x * x, r: [-2, 2.5], va: [-3, 3, -5, 6], vF: [-3, 3, -4, 6] },
  v: { tex: '-32t', Ftex: '-16t^2', f: x => -32 * x, F: x => -16 * x * x, r: [0, 5], va: [-0.5, 5.5, -170, 20], vF: [-0.5, 5.5, -420, 60], t: true }
};
let key = 'sq', a = 0, b = 2, C = 0, view = 'area';
const P = new K.Plot(fig, { xmin: -3, xmax: 3.5, ymin: -1.5, ymax: 9.5 });
K.seg(ctl, { label: 'الدالة \\(f\\)', value: key, options: [['sq', '\\(x^2\\)'], ['lin', '\\(2x + 1\\)'], ['cub', '\\(x^3 - 3x\\)'], ['v', 'سرعة القلم']] }, v => { key = v; const R = FX[v].r; [sa, sb].forEach(s => { s.inp.min = R[0]; s.inp.max = R[1]; }); a = R[0] < 0 && !FX[v].t ? 0 : R[0]; b = FX[v].t ? 5 : Math.min(2, R[1]); sa.v = a; sb.v = b; upd(); });
K.seg(ctl, { label: 'العرض', value: view, options: [['area', 'المساحة تحت \\(f\\)'], ['anti', 'الدالة الأصلية \\(F\\)']] }, v => { view = v; upd(); });
const sa = K.slider(ctl, { label: 'الحد الأدنى \\(a\\)', min: -2, max: 3, step: 0.25, value: a }, v => { a = v; upd(); });
const sb = K.slider(ctl, { label: 'الحد الأعلى \\(b\\)', min: -2, max: 3, step: 0.25, value: b }, v => { b = v; upd(); });
K.slider(ctl, { label: 'ثابت التكامل \\(C\\)', min: -3, max: 3, step: 0.5, value: C }, v => { C = v; upd(); });
P.draw = p => {
  const F = FX[key], k = F.t ? 40 : 1;
  if (view === 'area') {
    const lo = Math.min(a, b), hi = Math.max(a, b);
    p.fillUnder(x => Math.max(F.f(x), 0), () => 0, lo, hi, 'c1', 0.3);
    p.fillUnder(x => Math.min(F.f(x), 0), () => 0, lo, hi, 'c2', 0.3);
    p.fn(F.f, 'c1', { w: 3 }); p.vline(a, 'mute', { dash: [4, 4], w: 1.2 }); p.vline(b, 'mute', { dash: [4, 4], w: 1.2 });
  } else {
    const G = x => F.F(x) + C * k;
    p.fn(x => F.F(x), 'mute', { w: 1.4, dash: [5, 5] });
    p.fn(G, 'c4', { w: 3 });
    p.pt(a, G(a), 'c3', { r: 6 }); p.pt(b, G(b), 'c2', { r: 6 });
    p.seg(a, G(a), b, G(a), 'mute', { dash: [3, 4], w: 1.2 });
    p.seg(b, G(a), b, G(b), 'c2', { w: 4, arrow: true });
  }
};
function upd() {
  const F = FX[key], k = F.t ? 40 : 1, I = F.F(b) - F.F(a), v = F.t ? 't' : 'x';
  const vw = view === 'area' ? F.va : F.vF;
  P.set({ xmin: vw[0], xmax: vw[1], ymin: vw[2] + (view === 'anti' ? Math.min(0, C * k) : 0), ymax: vw[3] + (view === 'anti' ? Math.max(0, C * k) : 0), xlab: v, ylab: view === 'area' ? (F.t ? 'v' : 'y') : 'F' });
  K.legend(P, view === 'area' ? [['c1', 'f(' + v + ') = ' + F.tex], ['c2', 'f(' + v + ') < 0']] : [['c4', 'F(' + v + ') = ' + F.Ftex + (C ? (C * k > 0 ? ' + ' : ' - ') + Math.abs(C * k) : '')], ['c2', 'F(b) - F(a)']]);
  const Cs = C ? (C * k > 0 ? ' + ' : ' - ') + Math.abs(C * k) : '';
  let h = '<div>\\(F(' + v + ') = ' + F.Ftex + Cs + '\\)</div>';
  h += '<div>\\(\\displaystyle\\int_{' + K.fmt(a, 2) + '}^{' + K.fmt(b, 2) + '} ' + F.tex + '\\,d' + v + ' = F(' + K.fmt(b, 2) + ') - F(' + K.fmt(a, 2) + ')\\)</div>';
  h += '<div>\\(= ' + K.fmt(F.F(b) + C * k, 4) + ' - (' + K.fmt(F.F(a) + C * k, 4) + ')\\)</div>';
  h += '<div class="big">\\(= ' + K.fmt(I, 4) + '\\)</div>';
  let vd = view === 'area' ? 'المساحة المظللة (الخضراء موجبة، والبرتقالية تحت المحور تُحسب سالبة) تساوي الفرق \\(F(b) - F(a)\\).' : 'السهم البرتقالي هو \\(F(b) - F(a)\\). حرّك \\(C\\): المنحنى كله يرتفع أو ينخفض، لكن طول السهم لا يتغير، لذلك نحذف \\(C\\) في التكامل المحدد.';
  if (Math.abs(a - b) < 1e-9) vd += ' وعندما \\(a = b\\) يكون التكامل صفرًا.';
  if (a > b) vd += ' لاحظ: عندما \\(a > b\\) تنعكس إشارة التكامل.';
  if (F.t) vd += ' للقلم: \\(F(5) - F(0) = -400\\)، أي أنه هبط \\(400\\ \\text{ft}\\).';
  h += '<div class="verdict">' + vd + '</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
