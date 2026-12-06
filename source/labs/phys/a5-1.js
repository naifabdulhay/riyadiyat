const { ctl, out, fig } = K.layout(root);
let mode = 'ray', th = 40, ox = -3, oy = 2;
const P = new K.Plot(fig, { xmin: -6, xmax: 6, ymin: -1, ymax: 7, bare: true, equal: true });
const gr = K.el('div', 'grp'), gi = K.el('div', 'grp');
K.seg(ctl, { label: 'النشاط', value: mode, options: [['ray', 'الانعكاس'], ['img', 'الصورة']] }, v => { mode = v; gr.hidden = v !== 'ray'; gi.hidden = v !== 'img'; upd(); });
ctl.appendChild(gr); ctl.appendChild(gi); gi.hidden = true;
K.slider(gr, { label: 'زاوية السقوط \\(\\theta_i\\)', min: 0, max: 85, step: 5, value: th, fmt: v => v + '°' }, v => { th = v; upd(); });
const sx = K.slider(gi, { label: 'بعد الجسم عن المرآة', min: 1, max: 5, step: 0.5, value: -ox, fmt: v => v + ' m' }, v => { ox = -v; upd(); });
K.slider(gi, { label: 'ارتفاع الجسم', min: 0.5, max: 4, step: 0.5, value: oy, fmt: v => v + ' m' }, v => { oy = v; upd(); });
P.drags.push({ x: () => mode === 'img' ? ox : 99, y: () => oy, move: (x, y) => { ox = Math.max(-5, Math.min(-1, Math.round(x * 2) / 2)); oy = Math.max(0.5, Math.min(4, Math.round(y * 2) / 2)); sx.v = -ox; upd(); } });
P.draw = p => {
  if (mode === 'ray') {
    p.seg(-5.5, 0, 5.5, 0, 'ink', { w: 4 }); p.seg(0, 0, 0, 6.5, 'mute', { w: 1.2, dash: [5, 5] });
    const a = th * Math.PI / 180, L = 5.5;
    p.seg(-L * Math.sin(a), L * Math.cos(a), 0, 0, 'c2', { w: 3, arrow: true });
    p.seg(0, 0, L * Math.sin(a), L * Math.cos(a), 'c3', { w: 3, arrow: true });
    if (th > 0) { p.param(t => 1.4 * Math.sin(t), t => 1.4 * Math.cos(t), -a, 0, 'c2', { w: 1.6 }); p.param(t => 1.7 * Math.sin(t), t => 1.7 * Math.cos(t), 0, a, 'c3', { w: 1.6 }); }
    p.text(-0.4, 6.4, 'العمود المقام', 'mute', { align: 'right', size: 12 });
  } else {
    p.seg(0, -0.8, 0, 6.5, 'ink', { w: 4 }); for (let y = -0.6; y < 6.5; y += 0.5) p.seg(0, y, 0.3, y - 0.3, 'mute', { w: 1 });
    p.seg(ox, 0, ox, oy, 'c2', { w: 4, arrow: true }); p.seg(-ox, 0, -ox, oy, 'c2', { w: 2, dash: [5, 4], arrow: true });
    p.seg(-6, 0, 6, 0, 'axis', { w: 1 });
    const ex = -5.5, ey = 5.5; p.pt(ex, ey, 'ink', { r: 5, label: 'العين', dy: -14, dx: 0, align: 'center' });
    // شعاعان من رأس الجسم إلى المرآة ثم إلى العين، مع امتدادهما إلى الصورة
    [0, 1].forEach(k => { const tx = -ox, ty = oy; const ye = ey + (k ? -1.2 : 0); const t = (0 - ex) / (tx - ex); const yh = ye + (ty - ye) * t;
      p.seg(ox, oy, 0, yh, 'c3', { w: 2, arrow: true }); p.seg(0, yh, ex, ye, 'c3', { w: 2, arrow: true }); p.seg(0, yh, tx, ty, 'c3', { w: 1.4, dash: [4, 4] }); });
    p.text(ox, oy + 0.5, 'الجسم', 'c2', { align: 'center', size: 12 }); p.text(-ox, oy + 0.5, 'الصورة', 'c2', { align: 'center', size: 12 });
  }
};
function upd() {
  let s;
  if (mode === 'ray') s = '<div>\\(\\theta_i = ' + th + '^\\circ\\) ⟸ \\(\\theta_r = ' + th + '^\\circ\\)</div><div class="big">الزاوية بين الشعاعين \\(' + 2 * th + '^\\circ\\)</div><div class="verdict">' + (th === 0 ? 'الشعاع عمودي على المرآة فينعكس على نفسه.' : 'زاوية الانعكاس تساوي زاوية السقوط، وكلتاهما من العمود المقام لا من سطح المرآة.') + '</div>';
  else s = '<div>بعد الجسم \\(' + (-ox) + '\\ \\text{m}\\)، وبعد الصورة خلف المرآة \\(' + (-ox) + '\\ \\text{m}\\)</div><div class="big">المسافة بين الجسم وصورته \\(' + (-2 * ox) + '\\ \\text{m}\\)</div><div class="verdict">الأشعة المنعكسة تصل إلى العين كأنها قادمة من نقطة خلف المرآة؛ امتداداتها (المتقطعة) تلتقي في الصورة، فهي صورة خيالية معتدلة مساوية للجسم. اسحب الجسم بالفأرة.</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
