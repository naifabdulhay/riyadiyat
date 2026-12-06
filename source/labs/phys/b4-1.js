const { ctl, out, fig } = K.layout(root);
let mode = 'rod', v = 4, B = 0.2, Lr = 0.5, R = 0.8, x = 6, Vm = 311, f = 60;
const P = new K.Plot(fig, { xmin: 0, xmax: 14, ymin: 0, ymax: 9, bare: true, equal: true });
const g1 = K.el('div', 'grp'), g2 = K.el('div', 'grp');
K.seg(ctl, { label: 'النشاط', value: mode, options: [['rod', 'السلك المتحرك'], ['gen', 'المولد (AC)']] }, m => { mode = m; g1.hidden = m !== 'rod'; g2.hidden = m !== 'gen'; upd(); });
ctl.appendChild(g1); ctl.appendChild(g2); g2.hidden = true;
K.slider(g1, { label: 'السرعة \\(v\\)', min: -8, max: 8, step: 1, value: v, fmt: a => a + ' m/s' }, a => { v = a; upd(); });
K.slider(g1, { label: 'المجال \\(B\\)', min: 0.1, max: 1, step: 0.05, value: B, fmt: a => a.toFixed(2) + ' T' }, a => { B = a; upd(); });
K.slider(g1, { label: 'طول السلك \\(L\\)', min: 0.2, max: 1, step: 0.05, value: Lr, fmt: a => a.toFixed(2) + ' m' }, a => { Lr = a; upd(); });
K.slider(g1, { label: 'المقاومة \\(R\\)', min: 0.2, max: 4, step: 0.1, value: R, fmt: a => a.toFixed(1) + ' Ω' }, a => { R = a; upd(); });
K.slider(g1, { label: 'موضع السلك', min: 3.5, max: 12.5, step: 0.25, value: x, fmt: a => '' }, a => { x = a; upd(); });
K.slider(g2, { label: 'الجهد الأعظم \\(V_{max}\\)', min: 50, max: 400, step: 1, value: Vm, fmt: a => a + ' V' }, a => { Vm = a; upd(); });
K.slider(g2, { label: 'التردد \\(f\\)', min: 10, max: 120, step: 10, value: f, fmt: a => a + ' Hz' }, a => { f = a; upd(); });
function drawRod(p) {
  {
    const yb = 4.5 - Lr * 3.5, yt = 4.5 + Lr * 3.5;
    for (let i = 1.5; i < 14; i += 1.2) for (let j = 0.6; j < 9; j += 1.2) { p.seg(i - 0.12, j - 0.12, i + 0.12, j + 0.12, 'mute', { w: 1 }); p.seg(i - 0.12, j + 0.12, i + 0.12, j - 0.12, 'mute', { w: 1 }); }
    p.seg(1, yt, 13.5, yt, 'ink', { w: 3 }); p.seg(1, yb, 13.5, yb, 'ink', { w: 3 });
    const n = 8, pts = [[1, yb]]; for (let i = 1; i < n; i++) pts.push([1 + (i % 2 ? 0.3 : -0.3), yb + (yt - yb) * i / n]); pts.push([1, yt]); p.poly(pts, 'c4', { w: 2.5 }); p.text(0.4, 4.5, 'R', 'c4', { bold: true, align: 'center' });
    p.seg(x, yb - 0.4, x, yt + 0.4, 'c5', { w: 6 });
    if (v) p.seg(x, yt + 0.9, x + Math.sign(v) * 1.6, yt + 0.9, 'c1', { w: 3, arrow: true });
    if (v) { const up = v > 0; const yc = 4.5; p.seg(x + 0.45, yc - (up ? 0.8 : -0.8), x + 0.45, yc + (up ? 0.8 : -0.8), 'c2', { w: 3, arrow: true }); p.seg(1.6, yc + (up ? 0.8 : -0.8), 1.6, yc - (up ? 0.8 : -0.8), 'c2', { w: 3, arrow: true }); }
  }
}
function drawGen(p) { const Ve = 0.707 * Vm; p.fn(t => Vm * Math.sin(2 * Math.PI * f * t / 1000), 'c1', { w: 3 }); p.fn(() => Ve, 'c2', { w: 2, dash: [6, 5] }); p.fn(() => -Ve, 'c2', { w: 2, dash: [6, 5] }); }
function upd() {
  let s; P.draw = mode === 'rod' ? drawRod : drawGen;
  if (mode === 'rod') {
    P.set({ xmin: 0, xmax: 14, ymin: 0, ymax: 9, bare: true, equal: true }); K.legend(P, [['c1', 'اتجاه الحركة v'], ['c2', 'اتجاه التيار الحثي'], ['mute', 'B داخل الشاشة ⊗']]);
    const E = B * Lr * Math.abs(v), I = E / R;
    s = '<div>\\(EMF = BLv = (' + B.toFixed(2) + ')(' + Lr.toFixed(2) + ')(' + Math.abs(v) + ')\\)</div><div class="big">\\(EMF = ' + K.fmt(E, 3) + '\\ \\text{V}\\quad I = ' + K.fmt(I, 3) + '\\ \\text{A}\\)</div>';
    s += '<div class="verdict">' + (v === 0 ? 'السلك ساكن: لا تغير، فلا تيار حثي.' : 'التيار يدور ' + (v > 0 ? 'عكس عقارب الساعة' : 'مع عقارب الساعة') + '. لاحظ أن اتجاهه ينعكس بعكس الحركة، وأن مقداره يتناسب مع السرعة والمجال وطول السلك.') + '</div>';
  } else {
    const T = 1000 / f, Ve = 0.707 * Vm;
    P.set({ xmin: 0, xmax: 50, ymin: -420, ymax: 420, bare: false, equal: false, xlab: 't (ms)', ylab: 'V (V)', xstep: 10, ystep: 100 });
    K.legend(P, [['c1', 'الجهد اللحظي'], ['c2', 'القيمة الفعالة ±']]);
    s = '<div>\\(V_{eff} = 0.707 \\times ' + Vm + '\\)</div><div class="big">\\(V_{eff} \\approx ' + Ve.toFixed(1) + '\\ \\text{V}\\)</div><div>الزمن الدوري \\(T = \\dfrac{1}{f} \\approx ' + T.toFixed(1) + '\\ \\text{ms}\\)، ويعكس التيار اتجاهه \\(' + (2 * f) + '\\) مرة في الثانية.</div>';
    s += '<div class="verdict">التيار المتناوب يتغير جيبيًّا؛ والقيمة الفعالة هي قيمة التيار المستمر الذي يعطي القدرة المتوسطة نفسها.</div>';
  }
  out.innerHTML = s; K.math(out); P.render();
}
upd();
