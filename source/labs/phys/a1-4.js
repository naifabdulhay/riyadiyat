const { ctl, out, fig } = K.layout(root);
const MAT = { al: ['الألومنيوم', 25e-6], cu: ['النحاس', 16e-6], con: ['الخرسانة', 12e-6], gl: ['الزجاج العادي', 9e-6], py: ['البايركس', 3e-6] };
let mode = 'rod', key = 'al', L1 = 10, dT = 40;
const P = new K.Plot(fig, { xmin: 0, xmax: 10, ymin: 0, ymax: 10, bare: true });
const gr = K.el('div', 'grp');
K.seg(ctl, { label: 'النشاط', value: mode, options: [['rod', 'قضيب يتمدد'], ['bi', 'شريط ثنائي الفلز']] }, v => { mode = v; gr.hidden = v !== 'rod'; upd(); });
ctl.appendChild(gr);
K.select(gr, { label: 'المادة', value: key, options: Object.keys(MAT).map(k => [k, MAT[k][0]]) }, v => { key = v; upd(); });
K.slider(gr, { label: 'الطول الأصلي \\(L_1\\)', min: 1, max: 100, step: 1, value: L1, fmt: v => v + ' m' }, v => { L1 = v; upd(); });
K.slider(ctl, { label: 'التغيّر في درجة الحرارة \\(\\Delta T\\)', min: -60, max: 200, step: 5, value: dT, fmt: v => (v > 0 ? '+' : '') + v + ' °C' }, v => { dT = v; upd(); });
P.draw = p => {
  if (mode === 'rod') {
    const a = MAT[key][1], dL = a * L1 * dT;
    const vis = Math.sign(dL) * 2.5 * Math.sqrt(Math.abs(dL) / 0.5); // تكبير غير خطي للتوضيح
    p.poly([[1, 6.2], [7, 6.2], [7, 7.2], [1, 7.2]], 'mute', { close: true, fill: 'mute', alpha: 0.25, w: 1.5 });
    p.text(4, 7.8, 'قبل التسخين', 'ink', { align: 'center', size: 12 });
    p.poly([[1, 3.2], [7 + vis, 3.2], [7 + vis, 4.2], [1, 4.2]], dT >= 0 ? 'c2' : 'c3', { close: true, fill: dT >= 0 ? 'c2' : 'c3', alpha: 0.35, w: 1.5 });
    p.seg(7, 2.6, 7, 8, 'ink', { w: 1, dash: [4, 4] });
    if (Math.abs(vis) > 0.05) p.seg(7, 2.8, 7 + vis, 2.8, 'c2', { w: 2.5, arrow: true });
    p.text(4, 2.2, 'بعد تغيّر درجة الحرارة (التمدد مكبّر)', 'ink', { align: 'center', size: 12 });
  } else {
    const k = dT / 200 * 0.9; // انحناء
    const R = Math.abs(k) < 1e-6 ? 1e6 : 5 / k;
    const arc = (off, c) => { const pts = []; for (let i = 0; i <= 60; i++) { const s = -4 + 8 * i / 60; const th = s / R; pts.push([5 + (R - off) * Math.sin(th), 5 + R - (R - off) * Math.cos(th) - 0.0]); } p.poly(pts, c, { w: 9 }); };
    arc(-0.18, 'c2'); arc(0.18, 'mute');
    p.text(1.2, 8.8, 'نحاس (يتمدد أكثر)', 'c2', { size: 13 }); p.text(1.2, 8.1, 'حديد (يتمدد أقل)', 'mute', { size: 13 });
  }
};
function upd() {
  let s;
  if (mode === 'rod') {
    const a = MAT[key][1], dL = a * L1 * dT;
    s = '<div>\\(\\Delta L = \\alpha L_1 \\Delta T = (' + K.fmt(a * 1e6, 3) + ' \\times 10^{-6})(' + L1 + ')(' + dT + ')\\)</div>';
    s += '<div class="big">\\(\\Delta L = ' + K.fmt(dL * 1000, 4) + '\\ \\text{mm}\\)</div><div>الطول الجديد \\(' + K.fmt(L1 + dL, 7) + '\\ \\text{m}\\)</div>';
    s += '<div class="verdict">' + (dT >= 0 ? 'التسخين يزيد اهتزاز الجسيمات فتتباعد ويطول القضيب.' : 'التبريد يقلل اهتزاز الجسيمات فينكمش القضيب.') + ' التمدد يتناسب طرديًّا مع الطول الأصلي ومع \\(\\Delta T\\) ومع معامل التمدد.</div>';
  } else {
    s = '<div>الشريط مكوّن من نحاس \\((\\alpha = 16 \\times 10^{-6})\\) وحديد \\((\\alpha = 12 \\times 10^{-6})\\).</div>';
    s += '<div class="verdict">' + (dT > 0 ? 'عند التسخين يصبح النحاس أطول فيكون على الجهة الخارجية، فينحني الشريط نحو الحديد.' : dT < 0 ? 'عند التبريد ينكمش النحاس أكثر فيصبح أقصر، فينحني الشريط نحو النحاس.' : 'لا تغيّر في درجة الحرارة: الشريط مستقيم.') + ' بهذه الفكرة يفتح الثرموستات الدائرة الكهربائية ويغلقها.</div>';
  }
  out.innerHTML = s; K.math(out); P.render();
}
upd();
