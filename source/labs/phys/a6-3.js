const { ctl, out, fig } = K.layout(root);
let eye = 'myo', lens = 'none';
const P = new K.Plot(fig, { xmin: -9, xmax: 6, ymin: -3.5, ymax: 3.5, bare: true, equal: true });
K.seg(ctl, { label: 'حالة العين', value: eye, options: [['norm', 'سليمة'], ['myo', 'قصر النظر'], ['hyp', 'طول النظر']] }, v => { eye = v; upd(); });
K.seg(ctl, { label: 'النظارة', value: lens, options: [['none', 'بلا نظارة'], ['cc', 'عدسة مقعرة'], ['cx', 'عدسة محدبة']] }, v => { lens = v; upd(); });
// العين: عدسة عند x = 0، والشبكية عند x = 4
const RET = 4;
const fEye = () => eye === 'norm' ? 4 : eye === 'myo' ? 3.2 : 5.2;
const fGl = () => lens === 'none' ? Infinity : lens === 'cc' ? -16 : 20;
function focus() {
  // أشعة متوازية تمر بالنظارة (x = -2) ثم العين (x = 0)
  const fg = fGl(), fe = fEye();
  if (!Number.isFinite(fg)) return fe;
  // صورة النظارة لجسم بعيد عند بؤرتها: x = -2 + fg، وتصبح جسمًا للعين على بعد d = 2 - fg
  const d = 2 - fg; const inv = 1 / fe - 1 / d; return 1 / inv;
}
P.draw = p => {
  p.param(t => 3.2 * Math.cos(t) + 1.8, t => 3 * Math.sin(t), 0, 2 * Math.PI, 'mute', { w: 2 });
  p.param(t => RET + 0.05 * Math.cos(t), t => 2.6 * Math.sin(t), -1.4, 1.4, 'c2', { w: 4 });
  p.param(t => 0.45 * Math.cos(t), t => 1.6 * Math.sin(t), 0, 2 * Math.PI, 'c3', { w: 2.4 });
  p.text(RET + 0.3, 2.9, 'الشبكية', 'c2', { size: 12 });
  if (lens !== 'none') { if (lens === 'cx') p.param(t => -2 + 0.35 * Math.cos(t), t => 2.6 * Math.sin(t), 0, 2 * Math.PI, 'c4', { w: 2.4 }); else p.poly([[-2.5, 2.6], [-1.5, 2.6], [-1.85, 0], [-1.5, -2.6], [-2.5, -2.6], [-2.15, 0], [-2.5, 2.6]], 'c4', { w: 2.4 }); }
  const xf = focus(), fg = fGl();
  [-1.2, -0.6, 0.6, 1.2].forEach(y0 => {
    let y = y0, x = -9;
    if (Number.isFinite(fg)) { p.seg(x, y, -2, y, 'c1', { w: 1.8 }); const slope = -y0 / fg; y = y0 + slope * 2; p.seg(-2, y0, 0, y, 'c1', { w: 1.8 }); }
    else { p.seg(x, y, 0, y, 'c1', { w: 1.8 }); }
    // من العين نحو نقطة التلاقي xf على المحور
    const s = -y / xf; const xEnd = RET + 1.2; p.seg(0, y, xEnd, y + s * xEnd, 'c1', { w: 1.8 });
  });
  if (xf > 0 && xf < 6) p.pt(xf, 0, 'c5', { r: 6 });
};
function upd() {
  const xf = focus(), d = xf - RET;
  let where = Math.abs(d) < 0.15 ? 'على الشبكية' : d < 0 ? 'أمام الشبكية' : 'خلف الشبكية';
  let s = '<div>الأشعة القادمة من جسم بعيد تلتقي:</div><div class="big">' + where + '</div>';
  const good = Math.abs(d) < 0.15;
  let v = good ? 'الصورة واضحة.' : 'الصورة مشوشة.';
  if (eye === 'myo') v += lens === 'cc' ? ' العدسة المقعرة فرّقت الأشعة قليلًا فتأخر التقاؤها إلى الشبكية.' : lens === 'cx' ? ' العدسة المحدبة زادت التجميع فساءت الحالة.' : ' العين القصيرة النظر تجمّع الأشعة مبكرًا: جرّب عدسة مقعرة.';
  if (eye === 'hyp') v += lens === 'cx' ? ' العدسة المحدبة ساعدت العين على التجميع فتقدمت الصورة إلى الشبكية.' : lens === 'cc' ? ' العدسة المقعرة أخّرت التقاء الأشعة أكثر.' : ' العين الطويلة النظر لا تجمّع الأشعة كفاية: جرّب عدسة محدبة.';
  if (eye === 'norm') v += lens === 'none' ? ' العين السليمة لا تحتاج نظارة.' : ' النظارة غير مناسبة لعين سليمة.';
  s += '<div class="verdict">' + v + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
