const { ctl, out, fig } = K.layout(root);
let d = 2, c = 3, rel = '=';
const P = new K.Plot(fig, { xmin: -6, xmax: 12, ymin: -5, ymax: 8 });
K.slider(ctl, { label: 'العدد \\(d\\) في \\(\\log_2(x - d)\\)', min: 0, max: 6, step: 1, value: d }, v => { d = v; upd(); });
K.slider(ctl, { label: 'الطرف الأيمن \\(c\\)', min: 0, max: 6, step: 1, value: c }, v => { c = v; upd(); });
K.seg(ctl, { label: 'نوع العلاقة', value: '=', options: [['=', '\\(=\\)'], ['>=', '\\(\\ge\\)'], ['<=', '\\(\\le\\)']] }, v => { rel = v; upd(); });
const lhs = x => (x > 0 && x - d > 0) ? Math.log2(x) + Math.log2(x - d) : NaN;
function roots() { const D = d * d + 4 * Math.pow(2, c); return [(d + Math.sqrt(D)) / 2, (d - Math.sqrt(D)) / 2]; }
const f = v => K.fmt(v, 3);
P.draw = p => {
  const [r1, r2] = roots();
  if (rel === '>=') p.band(r1, p.v.xmax, 'c1', 0.13); if (rel === '<=') p.band(d, r1, 'c1', 0.13);
  p.vline(d, 'mute', { dash: [3, 5], w: 1.3 }); p.text(d, p.v.ymax, 'x = ' + d, 'mute', { dy: 14, dx: 4 });
  p.hline(c, 'c2', { w: 2.2 }); p.fn(lhs, 'c1', { w: 3, from: d + 1e-4 });
  p.pt(r1, c, 'c1', { r: 7, ring: true }); p.pt(r1, 0, 'ok', { r: 7, label: '✓ ' + f(r1), dy: 16 });
  p.pt(r2, 0, 'bad', { r: 7, hollow: true, label: '✗ ' + f(r2) + ' دخيل', dy: 16, align: 'right', dx: -10 });
};
function upd() {
  const [r1, r2] = roots(), k = Math.pow(2, c);
  P.set({ xmin: Math.min(-6, r2 - 2), xmax: Math.max(12, r1 + 3), ymin: -5, ymax: Math.max(8, c + 3) });
  K.legend(P, [['c1', 'y = \\log_2 x + \\log_2(x - ' + d + ')'], ['c2', 'y = ' + c]]);
  const R = rel === '=' ? '=' : rel === '>=' ? '\\ge' : '\\le';
  let h = '<h4>\\(\\log_2 x + \\log_2(x - ' + d + ') ' + R + ' ' + c + '\\)</h4><ol style="margin:0;padding-inline-start:1.2em">';
  h += '<li>خاصية الضرب: \\(\\log_2[x(x - ' + d + ')] ' + R + ' ' + c + '\\)</li>';
  h += '<li>الصورة الأسية: \\(x^2 - ' + d + 'x ' + R + ' 2^{' + c + '} = ' + k + '\\)</li>';
  h += '<li>حلول \\(x^2 - ' + d + 'x - ' + k + ' = 0\\): \\(x \\approx ' + f(r1) + '\\) أو \\(x \\approx ' + f(r2) + '\\)</li>';
  h += '<li>التحقق: يجب أن يكون \\(x > 0\\) و \\(x - ' + d + ' > 0\\)، أي \\(x > ' + d + '\\). الحل \\(' + f(r2) + '\\) <b>دخيل</b> لأنه سالب.</li></ol>';
  let ans;
  if (rel === '=') ans = 'x \\approx ' + f(r1); else if (rel === '>=') ans = 'x \\ge ' + f(r1); else ans = d + ' < x \\le ' + f(r1);
  h += '<div class="big" style="margin-top:6px">\\(' + ans + '\\)</div>';
  h += '<div class="verdict">' + (rel === '=' ? 'المنحنى معرّف فقط عندما \\(x > ' + d + '\\)؛ لذا يقطع المستقيم مرة واحدة، والحل الآخر للمعادلة التربيعية لا يقع في المجال.' : 'المنطقة المظلّلة: حيث المنحنى ' + (rel === '>=' ? 'أعلى من' : 'أسفل') + ' المستقيم \\(y = ' + c + '\\)' + (rel === '<=' ? '، وتبدأ بعد \\(x = ' + d + '\\) (حدود المجال) لا قبله.' : '.')) + '</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
