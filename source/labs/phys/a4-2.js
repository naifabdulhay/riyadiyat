const { ctl, out, fig } = K.layout(root);
let mode = 'pol', th = 30, I1 = 80, R = 255, G = 255, B = 0;
const P = new K.Plot(fig, { xmin: 0, xmax: 180, ymin: 0, ymax: 100, xlab: 'θ (°)', ylab: 'I₂ (lx)', ticks: 'num', xstep: 30 });
const gp = K.el('div', 'grp'), gc = K.el('div', 'grp');
K.seg(ctl, { label: 'النشاط', value: mode, options: [['pol', 'الاستقطاب'], ['col', 'مزج الأضواء']] }, v => { mode = v; gp.hidden = v !== 'pol'; gc.hidden = v !== 'col'; upd(); });
ctl.appendChild(gp); ctl.appendChild(gc); gc.hidden = true;
K.slider(gp, { label: 'شدة الضوء المستقطب \\(I_1\\)', min: 20, max: 100, step: 10, value: I1, fmt: v => v + ' lx' }, v => { I1 = v; upd(); });
K.slider(gp, { label: 'زاوية المحلل \\(\\theta\\)', min: 0, max: 180, step: 5, value: th, fmt: v => v + '°' }, v => { th = v; upd(); });
K.slider(gc, { label: 'الأحمر', min: 0, max: 255, step: 15, value: R }, v => { R = v; upd(); });
K.slider(gc, { label: 'الأخضر', min: 0, max: 255, step: 15, value: G }, v => { G = v; upd(); });
K.slider(gc, { label: 'الأزرق', min: 0, max: 255, step: 15, value: B }, v => { B = v; upd(); });
const c2 = d => Math.cos(d * Math.PI / 180) ** 2;
P.draw = p => {
  if (mode === 'pol') {
    p.fn(x => I1 * c2(x), 'c1', { w: 3 });
    p.seg(th, 0, th, I1 * c2(th), 'c2', { w: 1.2, dash: [4, 4] }); p.pt(th, I1 * c2(th), 'c2', { r: 7, ring: true });
  } else {
    const g = p.g; g.save();
    g.fillStyle = '#05080a'; g.fillRect(p.X(-3.6), p.Y(3.3), p.X(3.6) - p.X(-3.6), p.Y(-3.8) - p.Y(3.3));
    g.globalCompositeOperation = 'lighter';
    const cs = (x, y, r, col) => { g.beginPath(); g.arc(p.X(x), p.Y(y), p.X(r) - p.X(0), 0, 2 * Math.PI); g.fillStyle = col; g.fill(); };
    cs(-1.1, 0.6, 2, 'rgb(' + R + ',0,0)'); cs(1.1, 0.6, 2, 'rgb(0,' + G + ',0)'); cs(0, -1.3, 2, 'rgb(0,0,' + B + ')');
    g.restore();
    p.poly([[4.2, -2.5], [6.8, -2.5], [6.8, 2.5], [4.2, 2.5]], 'ink', { close: true, fill: 'rgb(' + R + ',' + G + ',' + B + ')', alpha: 1, w: 1.5 });
    p.text(5.5, 3.1, 'اللون الناتج', 'ink', { align: 'center', size: 12 });
  }
};
const name = () => { const on = [R > 150, G > 150, B > 150], lo = [R < 60, G < 60, B < 60];
  if (on[0] && on[1] && on[2]) return 'أبيض'; if (lo[0] && lo[1] && lo[2]) return 'أسود (لا ضوء)';
  if (on[0] && on[1] && lo[2]) return 'أصفر'; if (on[1] && on[2] && lo[0]) return 'سماوي'; if (on[0] && on[2] && lo[1]) return 'أرجواني';
  if (on[0] && lo[1] && lo[2]) return 'أحمر'; if (on[1] && lo[0] && lo[2]) return 'أخضر'; if (on[2] && lo[0] && lo[1]) return 'أزرق'; return 'لون بين الألوان'; };
function upd() {
  let s;
  if (mode === 'pol') {
    P.set({ xmin: 0, xmax: 180, ymin: 0, ymax: 105, bare: false, equal: false, xlab: 'θ (°)', ylab: 'I₂ (lx)', xstep: 30 });
    K.legend(P, [['c1', 'I_2 = I_1\\cos^2\\theta']]);
    const I2 = I1 * c2(th);
    s = '<div>\\(I_2 = I_1 \\cos^2\\theta = ' + I1 + '\\cos^2 ' + th + '^\\circ\\)</div><div class="big">\\(I_2 \\approx ' + K.fmt(I2, 3) + '\\ \\text{lx}\\)</div>';
    s += '<div class="verdict">' + (Math.abs(th - 90) < 1 ? 'المرشحان متعامدان: لا ينفذ أي ضوء.' : th === 0 || th === 180 ? 'المحوران متوازيان: ينفذ الضوء المستقطب كله.' : 'جزء من الضوء فقط يوافق اتجاه المحلل فينفذ؛ عند 45° ينفذ النصف.') + '</div>';
  } else {
    P.set({ xmin: -4, xmax: 7.5, ymin: -4, ymax: 3.6, bare: true, equal: true });
    const lg = fig.querySelector('.legend'); if (lg) lg.innerHTML = '';
    s = '<div>الأحمر \\(' + R + '\\)، الأخضر \\(' + G + '\\)، الأزرق \\(' + B + '\\)</div><div class="big">' + name() + '</div>';
    s += '<div class="verdict">مزج الأضواء جمعٌ: كل ضوء يضيف إلى الآخر، والأساسية الثلاثة معًا بشدة كاملة تعطي الأبيض. هكذا تعمل شاشة جوالك.</div>';
  }
  out.innerHTML = s; K.math(out); P.render();
}
upd();
