const { ctl, out, fig } = K.layout(root);
let mode = 'sw', n = 2, Ls = 1.2, v = 48, t = 0, kind = 'same';
const P = new K.Plot(fig, { xmin: -0.1, xmax: 1.3, ymin: -1.6, ymax: 1.6, xlab: 'x (m)', ylab: 'y' });
const gs = K.el('div', 'grp'), gp = K.el('div', 'grp');
K.seg(ctl, { label: 'النشاط', value: mode, options: [['sw', 'الوتر'], ['pul', 'نبضتان']] }, vv => { mode = vv; gs.hidden = vv !== 'sw'; gp.hidden = vv !== 'pul'; upd(); });
ctl.appendChild(gs); ctl.appendChild(gp); gp.hidden = true;
K.slider(gs, { label: 'رقم النغمة \\(n\\)', min: 1, max: 6, step: 1, value: n }, vv => { n = vv; upd(); });
K.slider(gs, { label: 'طول الوتر \\(L\\)', min: 0.4, max: 2, step: 0.1, value: Ls, fmt: vv => vv.toFixed(1) + ' m' }, vv => { Ls = vv; upd(); });
K.slider(gs, { label: 'سرعة الموجة \\(v\\)', min: 20, max: 200, step: 4, value: v, fmt: vv => vv + ' m/s' }, vv => { v = vv; upd(); });
K.seg(gp, { label: 'النبضتان', value: kind, options: [['same', 'قمة وقمة'], ['opp', 'قمة وقاع']] }, vv => { kind = vv; upd(); });
K.slider(ctl, { label: 'الزمن (نسبة من الدورة)', min: 0, max: 1, step: 0.02, value: t, fmt: vv => vv.toFixed(2) }, vv => { t = vv; upd(); });
P.draw = p => {
  if (mode === 'sw') {
    const lam = 2 * Ls / n, c = Math.cos(2 * Math.PI * t);
    p.fn(x => Math.sin(2 * Math.PI * x / lam), 'mute', { w: 1, dash: [4, 4], from: 0, to: Ls });
    p.fn(x => -Math.sin(2 * Math.PI * x / lam), 'mute', { w: 1, dash: [4, 4], from: 0, to: Ls });
    p.fn(x => c * Math.sin(2 * Math.PI * x / lam), 'c1', { w: 3, from: 0, to: Ls });
    for (let i = 0; i <= n; i++) p.pt(i * lam / 2, 0, 'c2', { r: 5 });
    for (let i = 0; i < n; i++) p.pt((i + 0.5) * lam / 2, 0, 'c4', { r: 3.5 });
    p.seg(0, -1.5, 0, 1.5, 'ink', { w: 4 }); p.seg(Ls, -1.5, Ls, 1.5, 'ink', { w: 4 });
  } else {
    const sgn = kind === 'same' ? 1 : -1, w = 0.08, c1 = 0.1 + t, c2 = 1.1 - t;
    const p1 = x => Math.exp(-((x - c1) ** 2) / (2 * w * w));
    const p2 = x => sgn * Math.exp(-((x - c2) ** 2) / (2 * w * w));
    p.fn(p1, 'c3', { w: 1.5, dash: [5, 4] }); p.fn(p2, 'c4', { w: 1.5, dash: [5, 4] });
    p.fn(x => p1(x) + p2(x), 'c1', { w: 3 });
  }
};
function upd() {
  P.set(mode === 'sw' ? { xmin: -0.1, xmax: Math.max(1.3, Ls + 0.1), ymin: -1.6, ymax: 1.6 } : { xmin: -0.1, xmax: 1.3, ymin: -2.3, ymax: 2.3 });
  let s;
  if (mode === 'sw') {
    const lam = 2 * Ls / n, f = v / lam;
    K.legend(P, [['c1', 'الوتر'], ['c2', 'عقدة'], ['c4', 'بطن']]);
    s = '<div>\\(\\lambda_n = \\dfrac{2L}{n} = \\dfrac{2(' + Ls.toFixed(1) + ')}{' + n + '} = ' + K.fmt(lam, 3) + '\\ \\text{m}\\)</div><div>\\(f_n = \\dfrac{v}{\\lambda_n}\\)</div><div class="big">\\(f_' + n + ' = ' + K.fmt(f, 4) + '\\ \\text{Hz}\\)</div>';
    s += '<div class="verdict">عدد العقد مع الطرفين \\(' + (n + 1) + '\\)، وعدد البطون \\(' + n + '\\). التردد \\(f_n = n f_1\\)، فالنغمة الثانية ضعف تردد الأساسية. الوتر الأطول تردده أقل.</div>';
  } else {
    K.legend(P, [['c3', 'النبضة الأولى'], ['c4', 'النبضة الثانية'], ['c1', 'المحصلة']]);
    s = '<div class="verdict">' + (kind === 'same' ? 'عند التقاء قمتين تُجمع الإزاحتان فتتضاعف السعة لحظيًّا (تداخل بنّاء).' : 'عند التقاء قمة وقاع متساويين تلغي إحداهما الأخرى لحظيًّا (تداخل هدّام)، ثم تتابع كل نبضة طريقها.') + ' حرّك الزمن إلى 0.5 لترى لحظة التطابق.</div>';
  }
  out.innerHTML = s; K.math(out); P.render();
}
upd();
