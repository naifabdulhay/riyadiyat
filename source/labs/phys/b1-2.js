const { ctl, out, fig } = K.layout(root);
const APP = [['ac', 'مكيف', 2.0, 8], ['heater', 'سخان ماء', 1.5, 2], ['fridge', 'ثلاجة', 0.25, 24], ['tv', 'تلفاز', 0.12, 5], ['led', 'مصابيح LED', 0.1, 6], ['iron', 'مكواة', 1.0, 0.5]];
let mode = 'bill', price = 0.18, Vt = 100, Pt = 10, Rl = 5;
const hours = {}; APP.forEach(a => hours[a[0]] = a[3]);
const P = new K.Plot(fig, { xmin: 0, xmax: 7, ymin: 0, ymax: 600, bare: false });
const gb = K.el('div', 'grp'), gt = K.el('div', 'grp');
K.seg(ctl, { label: 'النشاط', value: mode, options: [['bill', 'الفاتورة'], ['line', 'نقل الطاقة']] }, v => { mode = v; gb.hidden = v !== 'bill'; gt.hidden = v !== 'line'; upd(); });
ctl.appendChild(gb); ctl.appendChild(gt); gt.hidden = true;
APP.forEach(a => K.slider(gb, { label: a[1] + ' (' + a[2] + ' kW): ساعات يوميًّا', min: 0, max: 24, step: 0.5, value: a[3], fmt: v => v + ' h' }, v => { hours[a[0]] = v; upd(); }));
K.slider(gt, { label: 'جهد النقل', min: 10, max: 500, step: 10, value: Vt, fmt: v => v + ' kV' }, v => { Vt = v; upd(); });
K.slider(gt, { label: 'القدرة المنقولة', min: 1, max: 50, step: 1, value: Pt, fmt: v => v + ' MW' }, v => { Pt = v; upd(); });
K.slider(gt, { label: 'مقاومة الخط', min: 1, max: 20, step: 1, value: Rl, fmt: v => v + ' Ω' }, v => { Rl = v; upd(); });
const monthly = a => a[2] * hours[a[0]] * 30;
const loss = v => { const I = Pt * 1e6 / (v * 1e3); return I * I * Rl / 1e6; }; // MW
P.draw = p => {
  if (mode === 'bill') {
    APP.forEach((a, i) => { const e = monthly(a); p.poly([[i + 0.6, 0], [i + 1.4, 0], [i + 1.4, e], [i + 0.6, e]], 'c1', { close: true, fill: 'c1', alpha: 0.55, w: 1.5 }); p.text(i + 1, Math.min(e, P.v.ymax * 0.92) + P.v.ymax * 0.04, Math.round(e) + '', 'ink', { align: 'center', size: 12 }); p.text(i + 1, -P.v.ymax * 0.045, a[1].split(' ')[0], 'ink', { align: 'center', size: 12 }); });
  } else {
    p.fn(v => loss(v) / Pt * 100, 'c2', { w: 3, from: 10 });
    p.pt(Vt, loss(Vt) / Pt * 100, 'c2', { r: 7, ring: true });
  }
};
function upd() {
  let s;
  if (mode === 'bill') {
    const tot = APP.reduce((t, a) => t + monthly(a), 0), mx = Math.max(50, ...APP.map(monthly));
    P.set({ xmin: 0, xmax: 7, ymin: -mx * 0.1, ymax: mx * 1.15, bare: true });
    const lg = fig.querySelector('.legend'); if (lg) lg.innerHTML = '';
    s = '<div>الاستهلاك الشهري (30 يومًا):</div><div class="big">\\(' + K.fmt(tot, 4) + '\\ \\text{kWh}\\)</div><div>التكلفة بسعر \\(0.18\\) ريال لكل kWh: <b>' + K.fmt(tot * price, 4) + ' ريال</b></div>';
    const top = APP.slice().sort((a, b) => monthly(b) - monthly(a))[0];
    s += '<div class="verdict">أكبر استهلاك: ' + top[1] + '، لأن الطاقة = القدرة × الزمن؛ فالجهاز القوي الذي يعمل ساعات طويلة يرفع الفاتورة أكثر.</div>';
  } else {
    P.set({ xmin: 0, xmax: 520, ymin: 0, ymax: Math.min(100, Math.max(5, loss(10) / Pt * 100 * 1.1)), bare: false, xlab: 'V (kV)', ylab: 'الفقد %' });
    K.legend(P, [['c2', 'نسبة القدرة الضائعة']]);
    const I = Pt * 1e6 / (Vt * 1e3), L = loss(Vt);
    s = '<div>\\(I = \\dfrac{P}{V} = ' + K.fmt(I, 4) + '\\ \\text{A}\\)</div><div>\\(P_{loss} = I^2R = ' + K.fmt(L * 1000, 4) + '\\ \\text{kW}\\)</div><div class="big">' + K.fmt(L / Pt * 100, 3) + '% من القدرة تضيع</div>';
    s += '<div class="verdict">رفع الجهد يخفض التيار، والفقد يتناسب مع مربع التيار؛ فمضاعفة الجهد تقسم الفقد على أربعة.</div>';
  }
  out.innerHTML = s; K.math(out); P.render();
}
upd();
