const { ctl, out, fig } = K.layout(root);
const R = {
  par: { tex: 'y = x^2 - 3', fn: true, br: [x => x * x - 3] },
  side: { tex: 'x = y^2 - 4', fn: false, br: [x => x >= -4 ? Math.sqrt(x + 4) : NaN, x => x >= -4 ? -Math.sqrt(x + 4) : NaN] },
  circ: { tex: 'x^2 + y^2 = 16', fn: false, br: [x => Math.abs(x) <= 4 ? Math.sqrt(16 - x * x) : NaN, x => Math.abs(x) <= 4 ? -Math.sqrt(16 - x * x) : NaN] },
  abs: { tex: 'y = |x| - 2', fn: true, br: [x => Math.abs(x) - 2] },
  cub: { tex: 'y = \\tfrac{1}{4}x^3 - 2x', fn: true, br: [x => x * x * x / 4 - 2 * x] },
  vabs: { tex: 'x = |y|', fn: false, br: [x => x >= 0 ? x : NaN, x => x >= 0 ? -x : NaN] }
};
let key = 'par', a = 1.5, maxSeen = 0, sweeping = false;
const P = new K.Plot(fig, { xmin: -7, xmax: 7, ymin: -7, ymax: 7, equal: true });
K.seg(ctl, { label: 'اختر العلاقة', value: key, options: Object.keys(R).map(k => [k, '\\(' + R[k].tex + '\\)']) }, v => { key = v; maxSeen = 0; upd(); });
const s = K.slider(ctl, { label: 'موضع المستقيم الرأسي \\(x = a\\)', min: -6.5, max: 6.5, step: 0.1, value: a }, v => { a = v; upd(); });
const bt = K.el('button', 'btn p', 'امسح المستوى تلقائيًّا'); bt.type = 'button'; ctl.appendChild(bt);
function ys(x) { const r = []; R[key].br.forEach(f => { const y = f(x); if (Number.isFinite(y) && !r.some(q => Math.abs(q - y) < 1e-9)) r.push(y); }); return r; }
P.drags = [{ x: () => a, y: () => 0, move: (x) => { a = Math.max(-6.5, Math.min(6.5, Math.round(x * 10) / 10)); s.v = a; upd(); } }];
P.draw = p => {
  R[key].br.forEach(f => p.fn(f, 'c1', { w: 3 }));
  const pts = ys(a); const many = pts.length > 1;
  p.vline(a, many ? 'bad' : 'c2', { w: 2.4, dash: [7, 5] });
  pts.forEach(y => p.pt(a, y, many ? 'bad' : 'c2', { r: 6.5, ring: true }));
  p.pt(a, 0, 'c2', { r: 7, hollow: true });
  p.text(a, p.v.ymax, 'x = ' + K.fmt(a, 1), many ? 'bad' : 'c2', { dy: 14, align: 'center', bold: true });
};
function upd() {
  const pts = ys(a); maxSeen = Math.max(maxSeen, pts.length); const r = R[key];
  let msg = '<h4>عند \\(x = ' + K.fmt(a, 1) + '\\)</h4><div class="big">عدد نقاط التقاطع: ' + pts.length + '</div>';
  if (pts.length === 0) msg += '<p>المستقيم لا يقطع التمثيل؛ هذه القيمة لـ \\(x\\) ليست في مجال العلاقة.</p>';
  else msg += '<p>قيم \\(y\\) المرتبطة: ' + pts.map(y => '\\(' + K.fmt(y, 2) + '\\)').join('، ') + '</p>';
  let v;
  if (pts.length > 1) v = '✗ وجدنا مستقيمًا رأسيًّا يقطع التمثيل في ' + pts.length + ' نقاط؛ إذن \\(' + r.tex + '\\) <b>ليست دالة</b> في \\(x\\).';
  else if (maxSeen > 1) v = 'سبق أن وجدنا موضعًا فيه أكثر من نقطة تقاطع؛ لذا العلاقة <b>ليست دالة</b> حتى لو قطع الخط هنا مرة واحدة.';
  else v = 'حتى الآن لم يقطع أي مستقيم رأسي التمثيل في أكثر من نقطة. ' + (r.fn ? 'جرّب كل المواضع: ستجد أنها <b>دالة</b>.' : 'استمر في التحريك قبل أن تحكم!');
  out.innerHTML = msg + '<div class="verdict">' + v + '</div>';
  K.math(out); P.render();
}
bt.addEventListener('click', () => {
  if (sweeping) return; sweeping = true; bt.disabled = true; maxSeen = 0; a = -6.5;
  const tick = () => { a = Math.round((a + 0.1) * 10) / 10; s.v = a; upd(); if (a < 6.5) requestAnimationFrame(tick); else { sweeping = false; bt.disabled = false; } };
  tick();
});
upd();
