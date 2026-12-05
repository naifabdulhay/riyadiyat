const { ctl, out, fig } = K.layout(root);
let mode = 's', b = 5, c = 62, m = 3.2, k = -4;
const P = new K.Plot(fig, { xmin: -2, xmax: 6, ymin: -10, ymax: 100 });
K.seg(ctl, { label: 'الوضع', value: mode, options: [['s', 'حل \\(b^x = c\\)'], ['p', 'مقياس الحموضة \\(pH\\)']] }, v => { mode = v; g1.hidden = v !== 's'; g2.hidden = v !== 'p'; upd(); });
const g1 = K.el('div', 'grp'); ctl.appendChild(g1); const g2 = K.el('div', 'grp'); g2.hidden = true; ctl.appendChild(g2);
K.slider(g1, { label: 'الأساس \\(b\\)', min: 1.5, max: 10, step: 0.5, value: b }, v => { b = v; upd(); });
K.slider(g1, { label: 'الطرف الأيمن \\(c\\)', min: 0.5, max: 200, step: 0.5, value: c }, v => { c = v; upd(); });
K.slider(g2, { label: 'المعامل \\(m\\) في \\([H^+] = m \\times 10^{k}\\)', min: 1, max: 9.9, step: 0.1, value: m }, v => { m = v; upd(); });
K.slider(g2, { label: 'الأس \\(k\\)', min: -14, max: -1, step: 1, value: k }, v => { k = v; upd(); });
const lg = Math.log10, f = v => K.fmt(v, 4);
P.draw = p => {
  if (mode === 's') {
    const xs = lg(c) / lg(b);
    p.hline(c, 'c2', { w: 2.2 }); p.fn(x => Math.pow(b, x), 'c1', { w: 3 });
    p.vline(xs, 'mute', { dash: [4, 5], w: 1.3 }); p.pt(xs, c, 'c2', { r: 7, ring: true }); p.pt(xs, 0, 'c2', { r: 6, label: 'x ≈ ' + K.fmt(xs, 3), dy: 16 });
  } else {
    const ph = -lg(m * Math.pow(10, k));
    for (let i = 0; i < 14; i++) { const col = i < 6 ? 'c2' : i < 8 ? 'ok' : 'c3'; p.band(i, i + 1, col, 0.08 + Math.abs(7 - (i + 0.5)) * 0.03); }
    p.vline(7, 'ok', { w: 1.5, dash: [4, 4] });
    p.seg(ph, -0.9, ph, 0.9, 'ink', { w: 3 }); p.pt(ph, 0, 'ink', { r: 8, ring: true, label: 'pH ≈ ' + K.fmt(ph, 2), dy: -26, align: 'center', dx: 0, size: 15 });
    p.text(3, 0.75, 'حمضي', 'c2', { align: 'center', bold: true }); p.text(7, -0.75, 'متعادل', 'ok', { align: 'center', bold: true }); p.text(11, 0.75, 'قاعدي', 'c3', { align: 'center', bold: true });
  }
};
function upd() {
  let h = '';
  if (mode === 's') {
    const xs = lg(c) / lg(b);
    P.set({ xmin: Math.min(-2, xs - 2), xmax: Math.max(6, xs + 2), ymin: -c * 0.15, ymax: c * 1.6, xlab: 'x', ylab: 'y', xstep: null });
    K.legend(P, [['c1', 'y = ' + K.fmt(b, 1) + '^x'], ['c2', 'y = ' + K.fmt(c, 1)]]); P.host.querySelector('.legend').style.display = '';
    h += '<h4>\\(' + K.fmt(b, 1) + '^x = ' + K.fmt(c, 1) + '\\)</h4><ol style="margin:0;padding-inline-start:1.2em"><li>اللوغاريتم للطرفين: \\(\\log ' + K.fmt(b, 1) + '^x = \\log ' + K.fmt(c, 1) + '\\)</li><li>خاصية القوة: \\(x \\log ' + K.fmt(b, 1) + ' = \\log ' + K.fmt(c, 1) + '\\)</li><li>\\(x = \\dfrac{\\log ' + K.fmt(c, 1) + '}{\\log ' + K.fmt(b, 1) + '} = \\dfrac{' + f(lg(c)) + '}{' + f(lg(b)) + '}\\)</li></ol>';
    h += '<div class="big">\\(x \\approx ' + K.fmt(xs, 3) + '\\)</div><div class="verdict">هذا هو \\(\\log_{' + K.fmt(b, 1) + '} ' + K.fmt(c, 1) + '\\) بصيغة تغيير الأساس. تحقّق: \\(' + K.fmt(b, 1) + '^{' + K.fmt(xs, 3) + '} \\approx ' + K.fmt(Math.pow(b, xs), 2) + '\\).</div>';
  } else {
    const H = m * Math.pow(10, k), ph = -lg(H);
    P.set({ xmin: -0.5, xmax: 14.5, ymin: -1.2, ymax: 1.2, xlab: 'pH', ylab: '', xstep: 1 });
    K.legend(P, []); P.host.querySelector('.legend').style.display = 'none';
    h += '<div>\\([H^+] = ' + K.fmt(m, 1) + ' \\times 10^{' + k + '}\\) مول/لتر</div><div>\\(pH = -\\log(' + K.fmt(m, 1) + ' \\times 10^{' + k + '}) = -(\\log ' + K.fmt(m, 1) + ' + (' + k + '))\\)</div><div class="big">\\(pH \\approx ' + K.fmt(ph, 2) + '\\)</div>';
    const kind = ph < 6.95 ? 'حمضي' : ph > 7.05 ? 'قاعدي' : 'متعادل';
    h += '<div class="verdict">المحلول <b>' + kind + '</b>. زيادة الأس \\(k\\) بمقدار 1 تعني تركيزًا أكبر بـ 10 مرات، فتنقص \\(pH\\) بمقدار 1 بالضبط.</div>';
  }
  out.innerHTML = h; K.math(out); P.render();
}
upd();
