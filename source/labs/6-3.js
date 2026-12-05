const { ctl, out, fig } = K.layout(root);
let mode = 'pow', z = [1, 0.6], w = [0.5, 1.5], n = 5, m = 6;
const P = new K.Plot(fig, { xmin: -4, xmax: 4, ymin: -4, ymax: 4, equal: true, xlab: 'Re', ylab: 'Im' });
const f = x => K.fmt(x, 2), deg = a => { let d = Math.atan2(a[1], a[0]) * 180 / Math.PI; if (d < 0) d += 360; return d; };
K.seg(ctl, { label: 'الوضع', value: mode, options: [['pow', 'القوى \\(z^n\\)'], ['roots', 'جذور الواحد'], ['mul', 'ضرب \\(z \\cdot w\\)']] }, v => { mode = v; sn.el.hidden = v !== 'pow'; sm.el.hidden = v !== 'roots'; upd(); });
const sn = K.slider(ctl, { label: 'الأس \\(n\\)', min: 1, max: 10, step: 1, value: n }, v => { n = v; upd(); });
const sm = K.slider(ctl, { label: 'عدد الجذور \\(n\\)', min: 2, max: 12, step: 1, value: m }, v => { m = v; upd(); }); sm.el.hidden = true;
const tip = K.el('div', null, 'اسحب النقطة \\(z\\) (و \\(w\\) في وضع الضرب) في المستوى.'); tip.style.fontSize = '14.5px'; tip.style.color = 'var(--mute)'; ctl.appendChild(tip);
const cl = v => Math.max(-3.8, Math.min(3.8, Math.round(v * 20) / 20));
P.drags = [{ x: () => z[0], y: () => z[1], move: (x, y) => { if (mode === 'roots') return; z = [cl(x), cl(y)]; upd(); } }, { x: () => w[0], y: () => w[1], move: (x, y) => { if (mode !== 'mul') return; w = [cl(x), cl(y)]; upd(); } }];
const pol = a => [Math.hypot(...a), Math.atan2(a[1], a[0])];
P.draw = p => {
  p.param(Math.cos, Math.sin, 0, 2 * Math.PI, 'grid2', { w: 1.6, dash: [4, 4] });
  if (mode === 'pow') {
    const [r, t] = pol(z); let prev = [1, 0];
    for (let k = 1; k <= n; k++) { const q = [Math.pow(r, k) * Math.cos(k * t), Math.pow(r, k) * Math.sin(k * t)]; p.seg(prev[0], prev[1], q[0], q[1], 'c4', { w: 1.6, dash: [3, 4] }); p.pt(q[0], q[1], k === n ? 'c2' : 'c4', { r: k === n ? 7 : 4.5, ring: k === n, label: k === n ? 'z^' + n : (k === 1 ? 'z' : null) }); prev = q; }
    p.seg(0, 0, z[0], z[1], 'c1', { w: 2.4, arrow: true });
  } else if (mode === 'roots') {
    const pts = []; for (let k = 0; k < m; k++) { const a = 2 * Math.PI * k / m; pts.push([Math.cos(a), Math.sin(a)]); }
    p.poly(pts, 'c2', { close: true, fill: 'c2', alpha: 0.12, w: 2 }); pts.forEach((q, k) => p.pt(q[0], q[1], 'c2', { r: 6, label: k === 0 ? '1' : null }));
  } else {
    const [r1, t1] = pol(z), [r2, t2] = pol(w); const q = [r1 * r2 * Math.cos(t1 + t2), r1 * r2 * Math.sin(t1 + t2)];
    p.seg(0, 0, z[0], z[1], 'c1', { w: 2.6, arrow: true }); p.seg(0, 0, w[0], w[1], 'c3', { w: 2.6, arrow: true }); p.seg(0, 0, q[0], q[1], 'c2', { w: 3.2, arrow: true });
    p.pt(w[0], w[1], 'c3', { r: 6.5, label: 'w', lc: 'c3' }); p.pt(q[0], q[1], 'c2', { r: 6.5, label: 'zw', lc: 'c2' });
  }
  if (mode !== 'roots') p.pt(z[0], z[1], 'c1', { r: 6.5, ring: true, label: mode === 'pow' ? null : 'z' });
};
const ztex = a => f(a[0]) + (a[1] < 0 ? ' - ' + f(-a[1]) : ' + ' + f(a[1])) + 'i';
function upd() {
  let h;
  if (mode === 'pow') {
    const [r, t] = pol(z), rn = Math.pow(r, n), tn = deg(z) * n;
    const R = Math.max(2, rn * 1.15, r * 1.3); P.set({ xmin: -R, xmax: R, ymin: -R, ymax: R });
    K.legend(P, [['c1', 'z'], ['c4', 'z^k'], ['c2', 'z^' + n]]);
    h = '<h4>\\(z = ' + ztex(z) + ' = ' + f(r) + '(\\cos ' + K.fmt(deg(z), 1) + '^\\circ + i\\sin ' + K.fmt(deg(z), 1) + '^\\circ)\\)</h4>';
    h += '<div>نظرية ديموافر: \\(z^{' + n + '} = ' + f(r) + '^{' + n + '}(\\cos ' + K.fmt(tn, 1) + '^\\circ + i\\sin ' + K.fmt(tn, 1) + '^\\circ)\\)</div>';
    h += '<div class="big" style="font-size:18px">\\(z^{' + n + '} \\approx ' + ztex([rn * Math.cos(n * t), rn * Math.sin(n * t)]) + '\\)</div>';
    h += '<div class="verdict">' + (Math.abs(r - 1) < 0.03 ? 'المقياس 1: القوى تدور على دائرة الوحدة دون أن تكبر أو تصغر.' : r > 1 ? 'المقياس أكبر من 1: القوى تبتعد عن الأصل في حلزون يتسع.' : 'المقياس أصغر من 1: القوى تقترب من الأصل في حلزون يضيق.') + ' كل قوة تزيد الزاوية بمقدار ' + K.fmt(deg(z), 1) + '°.</div>';
    void t;
  } else if (mode === 'roots') {
    P.set({ xmin: -1.8, xmax: 1.8, ymin: -1.8, ymax: 1.8 });
    K.legend(P, [['c2', 'z^{' + m + '} = 1']]);
    h = '<h4>الجذور النونية للعدد واحد: \\(z^{' + m + '} = 1\\)</h4><div>\\(z_k = \\cos\\dfrac{360^\\circ k}{' + m + '} + i\\sin\\dfrac{360^\\circ k}{' + m + '},\\ k = 0, 1, \\dots, ' + (m - 1) + '\\)</div>';
    const list = []; for (let k = 0; k < Math.min(m, 6); k++) { const a = 2 * Math.PI * k / m; list.push('\\(' + ztex([Math.cos(a), Math.sin(a)]) + '\\)'); }
    h += '<div style="font-size:14.5px">' + list.join('، ') + (m > 6 ? '، …' : '') + '</div>';
    h += '<div class="verdict">' + m + ' جذور متباعدة بزاوية \\(' + K.fmt(360 / m, 1) + '^\\circ\\)، تشكّل مضلعًا منتظمًا على دائرة الوحدة أحد رؤوسه العدد 1.</div>';
  } else {
    const [r1] = pol(z), [r2] = pol(w); const q = [r1 * r2 * Math.cos(Math.atan2(z[1], z[0]) + Math.atan2(w[1], w[0])), r1 * r2 * Math.sin(Math.atan2(z[1], z[0]) + Math.atan2(w[1], w[0]))];
    const R = Math.max(3, r1 * r2 * 1.15, r1 * 1.2, r2 * 1.2); P.set({ xmin: -R, xmax: R, ymin: -R, ymax: R });
    K.legend(P, [['c1', 'z'], ['c3', 'w'], ['c2', 'zw']]);
    h = '<h4>\\(|zw| = |z||w| = ' + f(r1) + ' \\times ' + f(r2) + ' = ' + f(r1 * r2) + '\\)</h4><div>السعة: \\(' + K.fmt(deg(z), 1) + '^\\circ + ' + K.fmt(deg(w), 1) + '^\\circ = ' + K.fmt((deg(z) + deg(w)) % 360, 1) + '^\\circ\\)</div>';
    h += '<div class="big" style="font-size:18px">\\(zw \\approx ' + ztex(q) + '\\)</div><div class="verdict">تحقق جبريًّا: \\((' + ztex(z) + ')(' + ztex(w) + ')\\) يعطي النتيجة نفسها.</div>';
  }
  out.innerHTML = h; K.math(out); P.render();
}
upd();
