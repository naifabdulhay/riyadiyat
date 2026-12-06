const { ctl, out, fig } = K.layout(root);
const V = 220, LIM = 20;
const DEV = [['kettle', 'غلاية', 2000], ['heater', 'مدفأة', 1500], ['iron', 'مكواة', 1200], ['micro', 'ميكروويف', 1000], ['tv', 'تلفاز', 150], ['lamp', 'مصباح LED', 15]];
const on = { kettle: true, tv: true, lamp: true };
const P = new K.Plot(fig, { xmin: 0, xmax: 30, ymin: 0, ymax: 8, bare: true });
DEV.forEach(d => K.check(ctl, d[1] + ' (' + d[2] + ' W)', !!on[d[0]], v => { on[d[0]] = v; upd(); }));
const total = () => DEV.reduce((t, d) => t + (on[d[0]] ? d[2] / V : 0), 0);
P.draw = p => {
  const I = total(), trip = I > LIM;
  p.poly([[0.5, 2], [29.5, 2], [29.5, 5], [0.5, 5]], 'mute', { close: true, w: 1.2 });
  const w = Math.min(29, I / 30 * 29);
  p.poly([[0.5, 2], [0.5 + w, 2], [0.5 + w, 5], [0.5, 5]], trip ? 'c2' : 'c1', { close: true, fill: trip ? 'c2' : 'c1', alpha: 0.6, w: 0 });
  const xl = 0.5 + LIM / 30 * 29; p.seg(xl, 1.2, xl, 5.8, 'c2', { w: 2.5, dash: [5, 4] }); p.text(xl, 6.5, 'حد القاطع 20 A', 'c2', { align: 'center', size: 12 });
  for (let a = 0; a <= 30; a += 5) { const x = 0.5 + a / 30 * 29; p.seg(x, 2, x, 1.6, 'ink', { w: 1 }); p.text(x, 1.0, a + ' A', 'mute', { align: 'center', size: 11 }); }
};
function upd() {
  const I = total(), Pw = I * V, trip = I > LIM;
  let s = '<div>القدرة الكلية \\(' + Math.round(Pw) + '\\ \\text{W}\\)، و \\(I = \\dfrac{P}{V} = \\dfrac{' + Math.round(Pw) + '}{220}\\)</div><div class="big">\\(I \\approx ' + K.fmt(I, 3) + '\\ \\text{A}\\)</div>';
  s += '<div class="verdict">' + (trip ? '<b>فصل القاطع!</b> التيار تجاوز 20 A، ولو استمر لسخنت الأسلاك وقد تحترق. أطفئ بعض الأجهزة.' : 'التيار أقل من حد القاطع. كل جهاز على التوازي يضيف تيارًا \\(P/V\\) إلى السلك الرئيس.') + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
