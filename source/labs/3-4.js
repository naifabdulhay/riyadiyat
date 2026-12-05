const { ctl, out, fig } = K.layout(root);
let mode = 'ds', th = 60, v0 = 20;
const P = new K.Plot(fig, { xmin: -15, xmax: 375, ymin: -2.3, ymax: 2.3, ticks: 'deg', xstep: 90, xlab: 'θ' });
K.seg(ctl, { label: 'الوضع', value: mode, options: [['ds', '\\(\\sin 2\\theta\\)'], ['dc', '\\(\\cos 2\\theta\\)'], ['h', 'نصف الزاوية'], ['p', 'المقذوف']] }, v => { mode = v; sv.el.hidden = v !== 'p'; upd(); });
const st = K.slider(ctl, { label: 'الزاوية \\(\\theta\\)', min: 0, max: 360, step: 5, value: th, fmt: v => v + '°' }, v => { th = v; upd(); });
const sv = K.slider(ctl, { label: 'سرعة القذف \\(v\\) (م/ث)', min: 5, max: 40, step: 1, value: v0 }, v => { v0 = v; upd(); }); sv.el.hidden = true;
const R = d => d * Math.PI / 180, S = d => Math.sin(R(d)), C = d => Math.cos(R(d));
const f = v => K.fmt(Math.abs(v) < 1e-12 ? 0 : v, 4);
const range = d => v0 * v0 * Math.sin(R(2 * d)) / 9.8;
P.drags = [{ x: () => th, y: () => mode === 'p' ? range(th) : 0, move: x => { const mx = mode === 'p' ? 90 : 360; th = Math.max(0, Math.min(mx, Math.round(x / 5) * 5)); st.v = th; upd(); } }];
P.draw = p => {
  if (mode === 'ds') { p.fn(d => 2 * S(d), 'mute', { dash: [6, 6], w: 2 }); p.fn(d => 2 * S(d) * C(d), 'c1', { w: 6 }); p.fn(d => S(2 * d), 'c2', { w: 2.4 }); p.vline(th, 'grid2', { w: 1 }); p.pt(th, S(2 * th), 'c2', { r: 6.5, ring: true }); p.pt(th, 2 * S(th), 'mute', { r: 5, hollow: true }); }
  else if (mode === 'dc') { p.fn(d => 2 * C(d), 'mute', { dash: [6, 6], w: 2 }); p.fn(d => 1 - 2 * S(d) ** 2, 'c1', { w: 6 }); p.fn(d => C(2 * d), 'c2', { w: 2.4 }); p.vline(th, 'grid2', { w: 1 }); p.pt(th, C(2 * th), 'c2', { r: 6.5, ring: true }); p.pt(th, 2 * C(th), 'mute', { r: 5, hollow: true }); }
  else if (mode === 'h') { p.band(180, 360, 'c2', 0.07); p.fn(d => Math.sqrt((1 + C(d)) / 2), 'c1', { w: 6 }); p.fn(d => C(d / 2), 'c2', { w: 2.4 }); p.vline(th, 'grid2', { w: 1 }); p.pt(th, C(th / 2), 'c2', { r: 6.5, ring: true }); p.text(270, -1.9, 'هنا θ/2 في الربع الثاني', 'c2', { align: 'center', size: 13 }); }
  else { p.fn(d => range(d), 'c1', { w: 3, from: 0, to: 90 }); const m = range(45); p.hline(m, 'c5', { dash: [4, 5], w: 1.3 }); p.pt(th, range(th), 'c2', { r: 7, ring: true, label: 'R ≈ ' + K.fmt(range(th), 2) + ' م' }); if (th !== 90 - th && th <= 90) p.pt(90 - th, range(90 - th), 'c3', { r: 5, hollow: true }); }
};
function upd() {
  let h = '';
  if (mode === 'p') { th = Math.min(th, 90); st.v = th; const m = v0 * v0 / 9.8; P.set({ xmin: -5, xmax: 95, ymin: -m * 0.1, ymax: m * 1.25, ticks: 'deg', xstep: 15 }); }
  else P.set({ xmin: -15, xmax: 375, ymin: mode === 'h' ? -2.2 : -2.3, ymax: mode === 'h' ? 1.6 : 2.3, ticks: 'deg', xstep: 90 });
  if (mode === 'ds') {
    K.legend(P, [['c2', '\\sin 2\\theta'], ['c1', '2\\sin\\theta\\cos\\theta'], ['mute', '2\\sin\\theta']]);
    h = '<h4>\\(\\theta = ' + th + '^\\circ\\)</h4><div>\\(\\sin 2\\theta = \\sin ' + (2 * th) + '^\\circ = ' + f(S(2 * th)) + '\\)</div><div>\\(2\\sin\\theta\\cos\\theta = 2(' + f(S(th)) + ')(' + f(C(th)) + ') = ' + f(2 * S(th) * C(th)) + '\\) ✓</div><div>\\(2\\sin\\theta = ' + f(2 * S(th)) + '\\) ' + (Math.abs(2 * S(th) - S(2 * th)) < 1e-9 ? '(تساوي صدفةً هنا)' : '✗') + '</div><div class="verdict">المنحنى البرتقالي يقع داخل الشريط الأخضر تمامًا: \\(\\sin 2\\theta = 2\\sin\\theta\\cos\\theta\\) متطابقة، أما \\(2\\sin\\theta\\) (المتقطع) فمختلف.</div>';
  } else if (mode === 'dc') {
    K.legend(P, [['c2', '\\cos 2\\theta'], ['c1', '1 - 2\\sin^2\\theta'], ['mute', '2\\cos\\theta']]);
    h = '<h4>\\(\\theta = ' + th + '^\\circ\\)</h4><div>\\(\\cos 2\\theta = ' + f(C(2 * th)) + '\\)</div><div>\\(\\cos^2\\theta - \\sin^2\\theta = ' + f(C(th) ** 2 - S(th) ** 2) + '\\)</div><div>\\(2\\cos^2\\theta - 1 = ' + f(2 * C(th) ** 2 - 1) + '\\)</div><div>\\(1 - 2\\sin^2\\theta = ' + f(1 - 2 * S(th) ** 2) + '\\)</div><div class="verdict">الصور الثلاث متساوية دائمًا، أما \\(2\\cos\\theta = ' + f(2 * C(th)) + '\\) فلا.</div>';
  } else if (mode === 'h') {
    K.legend(P, [['c2', '\\cos\\frac{\\theta}{2}'], ['c1', '+\\sqrt{\\frac{1 + \\cos\\theta}{2}}']]);
    const half = th / 2, pos = C(half) >= -1e-12;
    h = '<h4>\\(\\theta = ' + th + '^\\circ\\)، \\(\\dfrac{\\theta}{2} = ' + K.fmt(half, 1) + '^\\circ\\) (' + (half < 90 ? 'الربع الأول' : half === 90 ? 'على المحور' : 'الربع الثاني') + ')</h4>';
    h += '<div>\\(\\sqrt{\\dfrac{1 + \\cos\\theta}{2}} = ' + f(Math.sqrt((1 + C(th)) / 2)) + '\\)</div><div>\\(\\cos\\dfrac{\\theta}{2} = ' + f(C(half)) + '\\)</div>';
    h += '<div class="verdict">' + (pos ? 'الزاوية النصفية في الربع الأول؛ نختار الإشارة <b>الموجبة</b>.' : 'الزاوية النصفية في الربع الثاني حيث جيب التمام سالب؛ نختار الإشارة <b>السالبة</b>. لهذا لا يكفي الجذر الموجب وحده.') + '</div>';
  } else {
    K.legend(P, [['c1', 'R(\\theta) = \\frac{v^2\\sin 2\\theta}{9.8}']]);
    h = '<h4>\\(v = ' + v0 + '\\) م/ث، \\(\\theta = ' + th + '^\\circ\\)</h4><div>\\(R = \\dfrac{' + v0 + '^2 \\sin ' + (2 * th) + '^\\circ}{9.8} \\approx ' + K.fmt(range(th), 2) + '\\) م</div>';
    h += '<div class="verdict">أكبر مدى عند \\(45^\\circ\\) لأن \\(\\sin 90^\\circ = 1\\): \\(R_{max} \\approx ' + K.fmt(range(45), 2) + '\\) م. والزاوية المتممة \\(' + (90 - th) + '^\\circ\\) تعطي المدى نفسه لأن \\(\\sin(180^\\circ - 2\\theta) = \\sin 2\\theta\\).</div>';
  }
  out.innerHTML = h; K.math(out); P.render();
}
upd();
