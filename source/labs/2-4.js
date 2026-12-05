const { ctl, out, fig } = K.layout(root);
let prop = 'mul', b = 2, M = 4, N = 8, pw = 3;
const P = new K.Plot(fig, { xmin: -2, xmax: 70, ymin: -3, ymax: 8 });
K.seg(ctl, { label: 'الخاصية', value: prop, options: [['mul', 'الضرب'], ['div', 'القسمة'], ['pow', 'القوة']] }, v => { prop = v; sN.el.hidden = v === 'pow'; sP.el.hidden = v !== 'pow'; upd(); });
K.seg(ctl, { label: 'الأساس \\(b\\)', value: '2', options: [['2', '2'], ['3', '3'], ['10', '10']] }, v => { b = +v; upd(); });
K.slider(ctl, { label: 'العدد \\(M\\)', min: 0.5, max: 32, step: 0.5, value: M }, v => { M = v; upd(); });
const sN = K.slider(ctl, { label: 'العدد \\(N\\)', min: 0.5, max: 32, step: 0.5, value: N }, v => { N = v; upd(); });
const sP = K.slider(ctl, { label: 'الأس \\(p\\)', min: -2, max: 4, step: 0.5, value: pw }, v => { pw = v; upd(); }); sP.el.hidden = true;
const lg = v => Math.log(v) / Math.log(b), f = v => K.fmt(v, 3);
function R() { return prop === 'mul' ? M * N : prop === 'div' ? M / N : Math.pow(M, pw); }
P.draw = p => {
  p.fn(x => x > 0 ? lg(x) : NaN, 'c1', { w: 3, from: 0.001 });
  const r = R();
  p.pt(M, lg(M), 'c3', { r: 6, label: 'M', dy: -12 });
  if (prop !== 'pow') p.pt(N, lg(N), 'c4', { r: 6, label: 'N', dy: -12, lc: 'c4' });
  if (r <= p.v.xmax) { p.seg(r, 0, r, lg(r), 'c2', { dash: [4, 4], w: 1.5 }); p.pt(r, lg(r), 'c2', { r: 7, ring: true, label: prop === 'mul' ? 'MN' : prop === 'div' ? 'M/N' : 'Mᵖ', lc: 'c2' }); }
};
function bar(label, v, mx, c) { const w = Math.min(100, Math.abs(v) / mx * 100); return '<div style="display:grid;grid-template-columns:7.5em 1fr 4.5em;gap:8px;align-items:center;margin:3px 0"><span>' + label + '</span><span style="display:block;height:14px;border-radius:7px;background:var(--line);overflow:hidden;direction:ltr"><i style="display:block;height:100%;width:' + w + '%;background:var(--' + (v < 0 ? 'coral' : c) + ')"></i></span><span style="direction:ltr;text-align:left">' + f(v) + '</span></div>'; }
function upd() {
  const r = R(), lb = '\\log_{' + b + '}';
  const xmax = Math.max(34, Math.min(r * 1.15, 1100));
  P.set({ xmin: -xmax * 0.04, xmax: xmax, ymin: Math.min(-3, lg(Math.max(r, 0.01)) - 1), ymax: Math.max(4, lg(xmax) + 1) });
  K.legend(P, [['c1', 'y = ' + lb + ' x']]);
  let h, rows;
  if (prop === 'mul') {
    h = '<div>\\(' + lb + '(' + f(M) + ' \\times ' + f(N) + ') = ' + lb + f(M) + ' + ' + lb + f(N) + '\\)</div><div class="big" style="font-size:18px">\\(' + f(lg(r)) + ' = ' + f(lg(M)) + ' + ' + f(lg(N)) + '\\)</div>';
    const mx = Math.max(Math.abs(lg(M)), Math.abs(lg(N)), Math.abs(lg(r)), 0.01);
    rows = bar('\\(' + lb + ' M\\)', lg(M), mx, 'blue') + bar('\\(' + lb + ' N\\)', lg(N), mx, 'violet') + bar('\\(' + lb + ' MN\\)', lg(r), mx, 'teal-mid');
  } else if (prop === 'div') {
    h = '<div>\\(' + lb + '\\dfrac{' + f(M) + '}{' + f(N) + '} = ' + lb + f(M) + ' - ' + lb + f(N) + '\\)</div><div class="big" style="font-size:18px">\\(' + f(lg(r)) + ' = ' + f(lg(M)) + ' - ' + f(lg(N)) + '\\)</div>';
    const mx = Math.max(Math.abs(lg(M)), Math.abs(lg(N)), Math.abs(lg(r)), 0.01);
    rows = bar('\\(' + lb + ' M\\)', lg(M), mx, 'blue') + bar('\\(' + lb + ' N\\)', lg(N), mx, 'violet') + bar('\\(' + lb + ' \\tfrac{M}{N}\\)', lg(r), mx, 'teal-mid');
  } else {
    h = '<div>\\(' + lb + f(M) + '^{' + f(pw) + '} = ' + f(pw) + '\\cdot ' + lb + f(M) + '\\)</div><div class="big" style="font-size:18px">\\(' + f(lg(r)) + ' = ' + f(pw) + ' \\times ' + f(lg(M)) + '\\)</div>';
    const mx = Math.max(Math.abs(lg(M)), Math.abs(lg(r)), 0.01);
    rows = bar('\\(' + lb + ' M\\)', lg(M), mx, 'blue') + bar('\\(' + lb + ' M^p\\)', lg(r), mx, 'teal-mid');
  }
  h += '<div style="margin-top:8px">' + rows + '</div>';
  const note = prop === 'mul' ? 'ضرب العددين يقابله <b>جمع</b> لوغاريتميهما.' : prop === 'div' ? 'قسمة العددين يقابلها <b>طرح</b> لوغاريتميهما' + (M < N ? '؛ وبما أن \\(M < N\\) فالناتج أقل من 1 ولوغاريتمه سالب.' : '.') : 'الأس \\(p\\) ينزل <b>معاملًا</b> مضروبًا في اللوغاريتم' + (pw === 0 ? '؛ و \\(M^0 = 1\\) فلوغاريتمه 0.' : '.');
  h += '<div class="verdict">' + note + ' الشرائح البرتقالية تعني قيمًا سالبة.</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
