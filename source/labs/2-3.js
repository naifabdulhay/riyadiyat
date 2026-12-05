const { ctl, out, fig } = K.layout(root);
let b = 2, x = 8, showExp = true;
const P = new K.Plot(fig, { xmin: -4, xmax: 10, ymin: -5, ymax: 9, equal: true });
const sb = K.slider(ctl, { label: 'الأساس \\(b\\)', min: 0.2, max: 5, step: 0.1, value: b, fmt: v => Math.abs(v - 1) < 1e-9 ? '1 (غير مسموح)' : K.fmt(v, 1) }, v => { b = v; upd(); });
const sx = K.slider(ctl, { label: 'العدد \\(x\\)', min: 0.1, max: 16, step: 0.1, value: x }, v => { x = v; upd(); });
K.check(ctl, 'أظهر \\(y = b^x\\) والمستقيم \\(y = x\\)', true, v => { showExp = v; upd(); });
const lg = (v) => Math.log(v) / Math.log(b);
P.drags = [{ x: () => x, y: () => lg(x), move: (X) => { x = Math.max(0.1, Math.min(16, Math.round(X * 10) / 10)); sx.v = x; upd(); } }];
P.draw = p => {
  if (Math.abs(b - 1) < 1e-9) return;
  if (showExp) { p.line(0, 0, 1, 1, 'mute', { dash: [5, 5], w: 1.3 }); p.fn(t => Math.pow(b, t), 'c3', { w: 2.4, dash: [8, 5] }); }
  p.vline(0, 'c2', { dash: [3, 4], w: 1.2 });
  p.fn(t => t > 0 ? lg(t) : NaN, 'c1', { w: 3, from: 0.0005 });
  const y = lg(x);
  p.seg(x, 0, x, y, 'c2', { dash: [4, 4], w: 1.6 }); p.seg(0, y, x, y, 'c2', { dash: [4, 4], w: 1.6 });
  p.pt(1, 0, 'c1', { r: 5, label: '(1, 0)', dy: 14 });
  p.pt(x, y, 'c2', { r: 7, ring: true, label: '(' + K.fmt(x, 2) + ', ' + K.fmt(y, 3) + ')' });
  if (showExp) p.pt(y, x, 'c3', { r: 6, label: '(' + K.fmt(y, 3) + ', ' + K.fmt(x, 2) + ')', lc: 'c3', dy: -14 });
};
function upd() {
  let h;
  if (Math.abs(b - 1) < 1e-9) { h = '<div class="verdict">الأساس \\(b = 1\\) مرفوض: \\(1^y = 1\\) دائمًا، فلا يمكن أن نحصل على أي عدد آخر.</div>'; }
  else {
    const y = lg(x); const yr = Math.round(y); const exact = Math.abs(y - yr) < 1e-9; const yh = Math.round(y * 2) / 2; const half = !exact && Math.abs(y - yh) < 1e-9;
    K.legend(P, showExp ? [['c1', 'y = \\log_{' + K.fmt(b, 1) + '} x'], ['c3', 'y = ' + K.fmt(b, 1) + '^x'], ['mute', 'y = x']] : [['c1', 'y = \\log_{' + K.fmt(b, 1) + '} x']]);
    h = '<h4>الصورتان المتكافئتان</h4><div class="big" style="font-size:19px">\\(\\log_{' + K.fmt(b, 1) + '} ' + K.fmt(x, 2) + ' = ' + K.fmt(y, 3) + '\\)</div><div style="text-align:center;color:var(--mute)">⟺</div><div class="big" style="font-size:19px">\\(' + K.fmt(b, 1) + '^{' + K.fmt(y, 3) + '} = ' + K.fmt(x, 2) + '\\)</div>';
    if (exact) h += '<div>قيمة تامة: \\(' + K.fmt(x, 2) + ' = ' + K.fmt(b, 1) + '^{' + yr + '}\\)؛ إذن اللوغاريتم \\(' + yr + '\\).</div>';
    else if (half) h += '<div>قيمة تامة: الأس \\(' + K.fmt(yh, 1) + '\\) (جذر تربيعي متضمَّن).</div>';
    let v = (b > 1 ? 'الأساس أكبر من 1: الدالة <b>متزايدة</b>.' : 'الأساس بين 0 و 1: الدالة <b>متناقصة</b>.') + ' ';
    v += x < 1 ? (b > 1 ? 'العدد أقل من 1، فاللوغاريتم <b>سالب</b>.' : 'العدد أقل من 1، فاللوغاريتم <b>موجب</b>.') : x > 1 ? (b > 1 ? 'العدد أكبر من 1، فاللوغاريتم <b>موجب</b>.' : 'العدد أكبر من 1، فاللوغاريتم <b>سالب</b>.') : '\\(\\log_b 1 = 0\\) دائمًا.';
    h += '<div class="verdict">' + v + '<br>المجال \\((0, \\infty)\\)، وخط التقارب الرأسي \\(x = 0\\).</div>';
  }
  out.innerHTML = h; K.math(out); P.render();
}
void sb; upd();
