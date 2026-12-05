const { ctl, out, fig } = K.layout(root);
let A = 45, B = 30, op = '+';
const P = new K.Plot(fig, { xmin: -1.5, xmax: 1.5, ymin: -1.5, ymax: 1.5, equal: true, xstep: 0.5, ystep: 0.5 });
K.slider(ctl, { label: 'الزاوية \\(A\\)', min: 0, max: 360, step: 15, value: A, fmt: v => v + '°' }, v => { A = v; upd(); });
K.slider(ctl, { label: 'الزاوية \\(B\\)', min: 0, max: 360, step: 15, value: B, fmt: v => v + '°' }, v => { B = v; upd(); });
K.seg(ctl, { label: 'العملية', value: '+', options: [['+', 'المجموع \\(A + B\\)'], ['-', 'الفرق \\(A - B\\)']] }, v => { op = v; upd(); });
const R = d => d * Math.PI / 180, S = d => Math.sin(R(d)), C = d => Math.cos(R(d)), z = v => Math.abs(v) < 1e-12 ? 0 : v;
const EX = { 0: ['0', '1'], 30: ['\\tfrac12', '\\tfrac{\\sqrt3}{2}'], 45: ['\\tfrac{\\sqrt2}{2}', '\\tfrac{\\sqrt2}{2}'], 60: ['\\tfrac{\\sqrt3}{2}', '\\tfrac12'], 90: ['1', '0'] };
function exact(d) { d = ((d % 360) + 360) % 360; const q = Math.floor(d / 90), r = d % 90; let base = EX[r] ? EX[r].slice() : null; if (!base) return null; let sn = base[0], cs = base[1];
  const neg = x => x === '0' ? '0' : '-' + x; if (q === 1) { const t = sn; sn = cs; cs = neg(t); } else if (q === 2) { sn = neg(sn); cs = neg(cs); } else if (q === 3) { const t = sn; sn = neg(cs); cs = t; } return [sn.replace('--', ''), cs.replace('--', '')]; }
const T = () => op === '+' ? A + B : A - B;
P.draw = p => {
  p.param(Math.cos, Math.sin, 0, 2 * Math.PI, 'mute', { w: 1.4 });
  const t = T();
  p.param(u => 0.25 * Math.cos(u), u => 0.25 * Math.sin(u), 0, R(A), 'c3', { w: 2.4 });
  p.param(u => 0.4 * Math.cos(u), u => 0.4 * Math.sin(u), R(A), R(t), 'c4', { w: 2.4 });
  p.seg(0, 0, C(A), S(A), 'c3', { w: 2 }); p.seg(0, 0, C(t), S(t), 'c2', { w: 3 });
  p.seg(C(t), 0, C(t), S(t), 'c2', { dash: [4, 4], w: 1.4 });
  p.pt(C(A), S(A), 'c3', { r: 6, label: 'A', lc: 'c3' });
  p.pt(C(t), S(t), 'c2', { r: 7, ring: true, label: 'A ' + (op === '+' ? '+' : '−') + ' B', lc: 'c2' });
};
function upd() {
  const t = T(), sA = S(A), cA = C(A), sB = S(B), cB = C(B);
  K.legend(P, [['c3', 'A'], ['c4', op === '+' ? '+B' : '-B'], ['c2', 'A ' + op + ' B']]);
  const sv = op === '+' ? sA * cB + cA * sB : sA * cB - cA * sB, cv = op === '+' ? cA * cB - sA * sB : cA * cB + sA * sB;
  const e1 = exact(A), e2 = exact(B); const f = v => K.fmt(z(v), 4);
  let h = '<h4>\\(' + A + '^\\circ ' + op + ' ' + B + '^\\circ = ' + t + '^\\circ\\)</h4>';
  h += '<div>\\(\\sin(A ' + op + ' B) = \\sin A\\cos B ' + op + ' \\cos A\\sin B\\)</div>';
  if (e1 && e2) h += '<div>\\(= \\left(' + e1[0] + '\\right)\\left(' + e2[1] + '\\right) ' + op + ' \\left(' + e1[1] + '\\right)\\left(' + e2[0] + '\\right)\\)</div>';
  h += '<div>\\(= ' + f(sA * cB) + ' ' + op + ' (' + f(cA * sB) + ') = ' + f(sv) + '\\)</div>';
  h += '<div>\\(\\cos(A ' + op + ' B) = \\cos A\\cos B ' + (op === '+' ? '-' : '+') + ' \\sin A\\sin B = ' + f(cv) + '\\)</div>';
  h += '<div style="margin-top:6px">مباشرة بالحاسبة: \\(\\sin ' + t + '^\\circ = ' + f(S(t)) + '\\)، \\(\\cos ' + t + '^\\circ = ' + f(C(t)) + '\\) ✓</div>';
  const wrong = op === '+' ? sA + sB : sA - sB;
  h += '<div class="verdict">الخطأ الشائع: \\(\\sin A ' + op + ' \\sin B = ' + f(wrong) + '\\) ' + (Math.abs(wrong - sv) < 1e-9 ? 'يساوي الناتج هنا صدفةً (جرّب زوايا أخرى).' : '≠ \\(' + f(sv) + '\\)؛ جيب المجموع ليس مجموع الجيوب.') + '</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
