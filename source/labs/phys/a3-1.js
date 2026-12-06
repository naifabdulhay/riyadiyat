const { ctl, out, fig } = K.layout(root);
const V = 343;
let vs = 100, fs = 400;
const P = new K.Plot(fig, { xmin: -10, xmax: 10, ymin: -6, ymax: 6, bare: true, equal: true });
K.slider(ctl, { label: 'سرعة المصدر \\(v_s\\)', min: 0, max: 320, step: 10, value: vs, fmt: v => v + ' m/s' }, v => { vs = v; upd(); });
K.slider(ctl, { label: 'تردد المصدر \\(f_s\\)', min: 200, max: 1000, step: 50, value: fs, fmt: v => v + ' Hz' }, v => { fs = v; upd(); });
P.draw = p => {
  // مقدمات موجات أُطلقت كل دورتين لصفّها بوضوح، والرسم بمقياس زمني مصغر
  const n = 9, dt = 1, sx = 7 / (V * n * dt) * V; // نصف قطر أكبر دائرة = 7
  const srcX = -2;
  for (let i = 1; i <= n; i++) {
    const age = i * dt; const r = age * sx; const cx = srcX - (vs / V) * age * sx;
    p.param(t => cx + r * Math.cos(t), t => r * Math.sin(t), 0, 2 * Math.PI, 'c1', { w: 1.6 });
  }
  p.pt(srcX, 0, 'c2', { r: 8 }); if (vs > 0) p.seg(srcX, 0, srcX + 1.6, 0, 'c2', { w: 3, arrow: true });
  p.pt(8.5, 0, 'c3', { r: 7, label: 'السامع أ', dy: -16, align: 'center', dx: 0 });
  p.pt(-9.2, 0, 'c4', { r: 7, label: 'السامع ب', dy: -16, align: 'center', dx: 0 });
};
function upd() {
  const fA = fs * V / (V - vs), fB = fs * V / (V + vs);
  let s = '<div>أمام المصدر (أ): \\(f_d = ' + fs + ' \\times \\dfrac{343}{343 - ' + vs + '}\\)</div><div class="big">\\(\\approx ' + Math.round(fA) + '\\ \\text{Hz}\\)</div>';
  s += '<div>خلف المصدر (ب): \\(f_d = ' + fs + ' \\times \\dfrac{343}{343 + ' + vs + '} \\approx ' + Math.round(fB) + '\\ \\text{Hz}\\)</div>';
  s += '<div class="verdict">' + (vs === 0 ? 'المصدر ساكن: مقدمات الموجات دوائر متحدة المركز، فيسمع السامعان التردد نفسه.' : 'المصدر يلاحق موجاته أمامه فتتزاحم مقدماتها (طول موجي أقصر، تردد أعلى عند أ)، وتتباعد خلفه (تردد أقل عند ب).' + (vs > 300 ? ' كلما اقتربت سرعة المصدر من سرعة الصوت تراكمت المقدمات أمامه، وهذا أصل «حاجز الصوت».' : '')) + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
