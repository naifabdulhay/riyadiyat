const { ctl, out, fig } = K.layout(root);
let u = [3, 4], v = [2, -2], op = 'add';
const P = new K.Plot(fig, { xmin: -9, xmax: 9, ymin: -9, ymax: 9, equal: true });
K.seg(ctl, { label: 'العملية', value: op, options: [['add', '\\(\\vec u + \\vec v\\)'], ['sub', '\\(\\vec u - \\vec v\\)'], ['lin', '\\(2\\vec u - \\vec v\\)']] }, v2 => { op = v2; upd(); });
const box = K.el('div', 'grp'); ctl.appendChild(box);
const ins = [K.numIn(box, '\\(\\vec u = \\langle\\) الأفقية', u[0], x => { u[0] = x; upd(false); }), K.numIn(box, 'الرأسية \\(\\rangle\\)', u[1], x => { u[1] = x; upd(false); }), K.numIn(box, '\\(\\vec v = \\langle\\) الأفقية', v[0], x => { v[0] = x; upd(false); }), K.numIn(box, 'الرأسية \\(\\rangle\\)', v[1], x => { v[1] = x; upd(false); })];
const res = () => op === 'add' ? [u[0] + v[0], u[1] + v[1]] : op === 'sub' ? [u[0] - v[0], u[1] - v[1]] : [2 * u[0] - v[0], 2 * u[1] - v[1]];
const clampR = x => Math.max(-8, Math.min(8, Math.round(x)));
P.drags = [{ x: () => u[0], y: () => u[1], move: (x, y) => { u = [clampR(x), clampR(y)]; upd(); } }, { x: () => v[0], y: () => v[1], move: (x, y) => { v = [clampR(x), clampR(y)]; upd(); } }];
const ang = w => { let a = Math.atan2(w[1], w[0]) * 180 / Math.PI; if (a < 0) a += 360; return a; };
P.draw = p => {
  const r = res();
  if (op === 'add') { p.seg(u[0], u[1], r[0], r[1], 'c3', { dash: [5, 5], w: 1.6, arrow: true }); }
  else if (op === 'sub') { p.seg(0, 0, -v[0], -v[1], 'c4', { dash: [5, 5], w: 1.6, arrow: true }); p.seg(u[0], u[1], r[0], r[1], 'c4', { dash: [5, 5], w: 1.6, arrow: true }); }
  else { p.seg(0, 0, 2 * u[0], 2 * u[1], 'c1', { dash: [5, 5], w: 1.6, arrow: true }); p.seg(2 * u[0], 2 * u[1], r[0], r[1], 'c4', { dash: [5, 5], w: 1.6, arrow: true }); }
  p.seg(0, 0, u[0], u[1], 'c1', { w: 3, arrow: true }); p.seg(0, 0, v[0], v[1], 'c3', { w: 3, arrow: true });
  const m = Math.hypot(u[0], u[1]); if (m > 0) p.seg(0, 0, u[0] / m, u[1] / m, 'c5', { w: 4, arrow: true });
  p.seg(0, 0, r[0], r[1], 'c2', { w: 3.4, arrow: true });
  p.pt(u[0], u[1], 'c1', { r: 6, label: 'u', dy: -14 }); p.pt(v[0], v[1], 'c3', { r: 6, label: 'v', lc: 'c3', dy: -14 });
};
function upd(syncInputs) {
  if (syncInputs !== false) { ins[0].inp.value = u[0]; ins[1].inp.value = u[1]; ins[2].inp.value = v[0]; ins[3].inp.value = v[1]; }
  const r = res(), f = x => K.fmt(x, 2), mu = Math.hypot(u[0], u[1]);
  const lbl = op === 'add' ? '\\vec u + \\vec v' : op === 'sub' ? '\\vec u - \\vec v' : '2\\vec u - \\vec v';
  K.legend(P, [['c1', '\\vec u'], ['c3', '\\vec v'], ['c2', lbl], ['c5', '\\text{unit } \\hat u']]);
  let h = '<h4>\\(' + lbl + ' = \\langle ' + f(r[0]) + ', ' + f(r[1]) + ' \\rangle = ' + f(r[0]) + '\\vec i ' + (r[1] < 0 ? '- ' + f(-r[1]) : '+ ' + f(r[1])) + '\\vec j\\)</h4>';
  h += '<div class="tbl-out"><table class="t"><thead><tr><th></th><th>الطول</th><th>زاوية الاتجاه</th></tr></thead><tbody>' +
    [['\\vec u', u], ['\\vec v', v], [lbl, r]].map(([n, w]) => '<tr><td>\\(' + n + '\\)</td><td>\\(' + f(Math.hypot(w[0], w[1])) + '\\)</td><td>\\(' + (Math.hypot(w[0], w[1]) ? K.fmt(ang(w), 1) + '^\\circ' : '—') + '\\)</td></tr>').join('') + '</tbody></table></div>';
  h += '<div>متجه الوحدة في اتجاه \\(\\vec u\\): \\(' + (mu ? '\\left\\langle ' + K.fmt(u[0] / mu, 3) + ', ' + K.fmt(u[1] / mu, 3) + ' \\right\\rangle' : '\\text{undefined}') + '\\)</div>';
  h += '<div class="verdict">نجمع أو نطرح المركبات المتناظرة: \\(\\langle ' + u[0] + ', ' + u[1] + ' \\rangle\\) و \\(\\langle ' + v[0] + ', ' + v[1] + ' \\rangle\\). اسحب رأس أي متجه على الشبكة.</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
