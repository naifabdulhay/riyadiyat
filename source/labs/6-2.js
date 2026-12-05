const { ctl, out, fig } = K.layout(root);
let mode = 'pt', px = -3, py = -3, eq = 'c';
const P = new K.Plot(fig, { xmin: -6, xmax: 6, ymin: -6, ymax: 6, equal: true });
const R = d => d * Math.PI / 180, f = x => K.fmt(x, 2);
K.seg(ctl, { label: 'الوضع', value: mode, options: [['pt', 'تحويل نقطة'], ['eq', 'تحويل معادلة']] }, v => { mode = v; g1.hidden = v !== 'pt'; g2.hidden = v !== 'eq'; upd(); });
const g1 = K.el('div', 'grp'); ctl.appendChild(g1); const g2 = K.el('div', 'grp'); g2.hidden = true; ctl.appendChild(g2);
const sx = K.slider(g1, { label: 'الإحداثي \\(x\\)', min: -5, max: 5, step: 0.5, value: px }, v => { px = v; upd(); });
const sy = K.slider(g1, { label: 'الإحداثي \\(y\\)', min: -5, max: 5, step: 0.5, value: py }, v => { py = v; upd(); });
const EQ = {
  c: { pol: 'r = 3', rec: 'x^2 + y^2 = 9', steps: ['x^2 + y^2 = r^2 = 9'], draw: p => p.param(t => 3 * Math.cos(t), t => 3 * Math.sin(t), 0, 2 * Math.PI, 'c2', { w: 3 }) },
  l: { pol: '\\theta = 45^\\circ', rec: 'y = x', steps: ['\\tan\\theta = \\tfrac{y}{x} = 1', 'y = x'], draw: p => p.seg(-6, -6, 6, 6, 'c2', { w: 3 }) },
  v: { pol: 'r\\cos\\theta = 3', rec: 'x = 3', steps: ['r\\cos\\theta = x', 'x = 3'], draw: p => p.vline(3, 'c2', { w: 3 }) },
  h: { pol: 'r = 4\\cos\\theta', rec: '(x - 2)^2 + y^2 = 4', steps: ['r^2 = 4r\\cos\\theta', 'x^2 + y^2 = 4x', '(x - 2)^2 + y^2 = 4'], draw: p => p.param(t => 4 * Math.cos(t) * Math.cos(t), t => 4 * Math.cos(t) * Math.sin(t), 0, Math.PI, 'c2', { w: 3 }) },
  s: { pol: 'r = 2\\sec\\theta \\ \\text{i.e.}\\ r = \\tfrac{2}{\\sin\\theta}', rec: 'y = 2', steps: ['r\\sin\\theta = 2', 'y = 2'], draw: p => p.hline(2, 'c2', { w: 3 }) }
};
EQ.s.pol = 'r\\sin\\theta = 2';
K.seg(g2, { label: 'اختر المعادلة', value: eq, options: [['c', '\\(r = 3\\)'], ['l', '\\(\\theta = 45^\\circ\\)'], ['v', '\\(r\\cos\\theta = 3\\)'], ['s', '\\(r\\sin\\theta = 2\\)'], ['h', '\\(r = 4\\cos\\theta\\)']] }, v => { eq = v; upd(); });
P.drags = [{ x: () => px, y: () => py, move: (x, y) => { if (mode !== 'pt') return; px = Math.max(-5, Math.min(5, Math.round(x * 2) / 2)); py = Math.max(-5, Math.min(5, Math.round(y * 2) / 2)); sx.v = px; sy.v = py; upd(); } }];
P.draw = p => {
  if (mode === 'pt') {
    const r = Math.hypot(px, py); let t = Math.atan2(py, px); if (t < 0) t += 2 * Math.PI;
    p.seg(0, 0, px, 0, 'c3', { w: 2.4 }); p.seg(px, 0, px, py, 'c4', { w: 2.4 }); p.seg(0, 0, px, py, 'c2', { w: 3 });
    if (r > 0) p.param(u => 0.7 * Math.cos(u), u => 0.7 * Math.sin(u), 0, t, 'c5', { w: 2.2 });
    p.pt(px, py, 'c2', { r: 7.5, ring: true, label: '(' + f(px) + ', ' + f(py) + ')' });
  } else EQ[eq].draw(p);
};
function upd() {
  let h;
  if (mode === 'pt') {
    const r = Math.hypot(px, py); let t = Math.atan2(py, px) * 180 / Math.PI; if (t < 0) t += 360;
    const raw = px !== 0 ? Math.atan(py / px) * 180 / Math.PI : null;
    K.legend(P, [['c3', 'x = r\\cos\\theta'], ['c4', 'y = r\\sin\\theta'], ['c2', 'r']]);
    h = '<h4>ديكارتية \\((' + f(px) + ', ' + f(py) + ')\\) ⟷ قطبية \\((' + f(r) + ', ' + K.fmt(t, 1) + '^\\circ)\\)</h4>';
    h += '<div>\\(r = \\sqrt{(' + f(px) + ')^2 + (' + f(py) + ')^2} = ' + f(r) + '\\)</div>';
    if (raw != null) h += '<div>\\(\\tan^{-1}\\dfrac{' + f(py) + '}{' + f(px) + '} = ' + K.fmt(raw, 1) + '^\\circ\\)' + (px < 0 ? ' والنقطة يسار المحور \\(y\\) (\\(x < 0\\))، فنضيف \\(180^\\circ\\): \\(' + K.fmt(raw + 180, 1) + '^\\circ\\)' : (raw < 0 ? ' ثم نضيف \\(360^\\circ\\) لنحصل على زاوية موجبة.' : '')) + '</div>';
    else h += '<div>\\(x = 0\\): النقطة على المحور \\(y\\)، فالزاوية \\(' + (py > 0 ? '90^\\circ' : py < 0 ? '270^\\circ' : '\\text{أي زاوية}') + '\\).</div>';
    h += '<div class="verdict">عكسيًّا: \\(x = ' + f(r) + '\\cos ' + K.fmt(t, 1) + '^\\circ = ' + f(r * Math.cos(R(t))) + '\\)، \\(y = ' + f(r) + '\\sin ' + K.fmt(t, 1) + '^\\circ = ' + f(r * Math.sin(R(t))) + '\\) ✓</div>';
  } else {
    const E = EQ[eq];
    K.legend(P, [['c2', E.pol]]);
    h = '<h4>قطبية: \\(' + E.pol + '\\)</h4><ol style="margin:0;padding-inline-start:1.2em">' + E.steps.map(s => '<li>\\(' + s + '\\)</li>').join('') + '</ol><div class="big" style="font-size:19px">ديكارتية: \\(' + E.rec + '\\)</div>';
    h += '<div class="verdict">المنحنى نفسه بصورتين: استعملنا \\(x = r\\cos\\theta\\)، \\(y = r\\sin\\theta\\)، \\(x^2 + y^2 = r^2\\).</div>';
  }
  out.innerHTML = h; K.math(out); P.render();
}
upd();
