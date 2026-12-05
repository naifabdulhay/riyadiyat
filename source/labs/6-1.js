const { ctl, out, fig } = K.layout(root);
let r = 3, th = 60, r2 = 2, th2 = 150, showC = false, k = 2, showL = false, al = 45, showD = false;
const P = new K.Plot(fig, { xmin: -6.2, xmax: 6.2, ymin: -6.2, ymax: 6.2, equal: true, bare: true });
const R = d => d * Math.PI / 180, f = x => K.fmt(x, 2);
const sr = K.slider(ctl, { label: 'المسافة \\(r\\)', min: -5, max: 5, step: 0.5, value: r }, v => { r = v; upd(); });
const st = K.slider(ctl, { label: 'الزاوية \\(\\theta\\)', min: -360, max: 360, step: 15, value: th, fmt: v => v + '°' }, v => { th = v; upd(); });
K.check(ctl, 'ارسم الدائرة \\(r = k\\)', false, v => { showC = v; sk.el.hidden = !v; upd(); });
const sk = K.slider(ctl, { label: '\\(k\\)', min: 1, max: 5, step: 0.5, value: k }, v => { k = v; upd(); }); sk.el.hidden = true;
K.check(ctl, 'ارسم المستقيم \\(\\theta = \\alpha\\)', false, v => { showL = v; sa.el.hidden = !v; upd(); });
const sa = K.slider(ctl, { label: '\\(\\alpha\\)', min: 0, max: 180, step: 15, value: al, fmt: v => v + '°' }, v => { al = v; upd(); }); sa.el.hidden = true;
K.check(ctl, 'نقطة ثانية لحساب المسافة', false, v => { showD = v; s2a.el.hidden = s2b.el.hidden = !v; upd(); });
const s2a = K.slider(ctl, { label: '\\(r_2\\)', min: 0, max: 5, step: 0.5, value: r2 }, v => { r2 = v; upd(); });
const s2b = K.slider(ctl, { label: '\\(\\theta_2\\)', min: 0, max: 360, step: 15, value: th2, fmt: v => v + '°' }, v => { th2 = v; upd(); }); s2a.el.hidden = s2b.el.hidden = true;
const cart = (rr, t) => [rr * Math.cos(R(t)), rr * Math.sin(R(t))];
P.drags = [{ x: () => cart(r, th)[0], y: () => cart(r, th)[1], move: (x, y) => { r = Math.min(5, Math.round(Math.hypot(x, y) * 2) / 2); let t = Math.atan2(y, x) * 180 / Math.PI; if (t < 0) t += 360; th = Math.round(t / 15) * 15; sr.v = r; st.v = th; upd(); } }];
P.draw = p => {
  K.polarGrid(p, 5, 30);
  if (showC) p.param(t => k * Math.cos(t), t => k * Math.sin(t), 0, 2 * Math.PI, 'c3', { w: 3 });
  if (showL) p.seg(-6 * Math.cos(R(al)), -6 * Math.sin(R(al)), 6 * Math.cos(R(al)), 6 * Math.sin(R(al)), 'c4', { w: 3 });
  const term = cart(5.6, th); p.seg(0, 0, term[0], term[1], 'c5', { w: 1.8, dash: [6, 5] });
  p.param(t => 0.6 * Math.cos(t), t => 0.6 * Math.sin(t), 0, R(th), 'c5', { w: 2.2 });
  const [x, y] = cart(r, th);
  if (r < 0) p.seg(0, 0, x, y, 'c2', { w: 2, dash: [3, 4] });
  p.pt(x, y, 'c2', { r: 7.5, ring: true, label: '(' + f(r) + ', ' + th + '°)' });
  if (showD) { const [x2, y2] = cart(r2, th2); p.seg(x, y, x2, y2, 'c1', { w: 2.4 }); p.pt(x2, y2, 'c1', { r: 6.5, label: '(' + f(r2) + ', ' + th2 + '°)' }); }
};
function upd() {
  const [x, y] = cart(r, th);
  K.legend(P, [['c2', 'P'], ['c5', '\\theta']].concat(showC ? [['c3', 'r = ' + k]] : []).concat(showL ? [['c4', '\\theta = ' + al + '^\\circ']] : []));
  const n = ((th % 360) + 360) % 360;
  const reps = r === 0 ? [] : [[r, n - 360], [r, n], [-r, n - 180], [-r, n + 180]].filter(q => q[1] >= -360 && q[1] <= 360 && !(q[0] === r && q[1] === th));
  let h = '<h4>\\(P(' + f(r) + ', ' + th + '^\\circ)\\)</h4>';
  h += '<div>' + (r < 0 ? 'لأن \\(r < 0\\): النقطة على امتداد ضلع الانتهاء في الاتجاه المعاكس (عند ' + (((th + 180) % 360 + 360) % 360) + '°).' : r === 0 ? 'عندما \\(r = 0\\) تكون النقطة هي القطب مهما كانت الزاوية.' : 'النقطة على ضلع انتهاء الزاوية، وعلى بعد ' + f(r) + ' من القطب.') + '</div>';
  if (reps.length) h += '<div>تمثيلات أخرى للنقطة نفسها: ' + reps.map(q => '\\((' + f(q[0]) + ', ' + q[1] + '^\\circ)\\)').join('، ') + '</div>';
  h += '<div style="color:var(--mute);font-size:14px">موقعها في المستوى الديكارتي تقريبًا \\((' + f(x) + ', ' + f(y) + ')\\) (ستتعلم التحويل في الدرس التالي).</div>';
  if (showD) { const d = Math.sqrt(r * r + r2 * r2 - 2 * r * r2 * Math.cos(R(th2 - th))); h += '<div class="big" style="font-size:18px">المسافة \\(= \\sqrt{' + f(r * r) + ' + ' + f(r2 * r2) + ' - 2(' + f(r) + ')(' + f(r2) + ')\\cos ' + (th2 - th) + '^\\circ} \\approx ' + f(d) + '\\)</div>'; }
  out.innerHTML = h; K.math(out); P.render();
}
upd();
