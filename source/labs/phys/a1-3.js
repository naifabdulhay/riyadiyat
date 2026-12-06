const { ctl, out, fig } = K.layout(root);
let mode = 'buoy', rhoB = 500, vol = 2, rhoF = 1000, A1 = 0.002, A2 = 0.2, F1 = 150;
const P = new K.Plot(fig, { xmin: 0, xmax: 10, ymin: 0, ymax: 10, bare: true });
const gb = K.el('div', 'grp'), gh = K.el('div', 'grp');
K.seg(ctl, { label: 'النشاط', value: mode, options: [['buoy', 'الطفو'], ['hyd', 'الرافعة الهيدروليكية']] }, v => { mode = v; gb.hidden = v !== 'buoy'; gh.hidden = v !== 'hyd'; upd(); });
ctl.appendChild(gb); ctl.appendChild(gh); gh.hidden = true;
K.slider(gb, { label: 'كثافة الجسم', min: 100, max: 3000, step: 50, value: rhoB, fmt: v => v + ' kg/m³' }, v => { rhoB = v; upd(); });
K.slider(gb, { label: 'حجم الجسم', min: 1, max: 4, step: 0.5, value: vol, fmt: v => v + ' L' }, v => { vol = v; upd(); });
K.select(gb, { label: 'السائل', value: '1000', options: [['790', 'كحول (790 kg/m³)'], ['1000', 'ماء عذب (1000 kg/m³)'], ['1030', 'ماء البحر (1030 kg/m³)'], ['1240', 'ماء البحر الميت (1240 kg/m³)'], ['13600', 'زئبق (13600 kg/m³)']] }, v => { rhoF = +v; upd(); });
K.slider(gh, { label: 'مساحة المكبس الصغير \\(A_1\\)', min: 0.001, max: 0.01, step: 0.001, value: A1, fmt: v => v.toFixed(3) + ' m²' }, v => { A1 = v; upd(); });
K.slider(gh, { label: 'مساحة المكبس الكبير \\(A_2\\)', min: 0.05, max: 0.5, step: 0.05, value: A2, fmt: v => v.toFixed(2) + ' m²' }, v => { A2 = v; upd(); });
K.slider(gh, { label: 'القوة \\(F_1\\)', min: 50, max: 400, step: 10, value: F1, fmt: v => v + ' N' }, v => { F1 = v; upd(); });
P.draw = p => {
  if (mode === 'buoy') {
    p.poly([[0.5, 6], [9.5, 6], [9.5, 0.5], [0.5, 0.5]], rhoF > 5000 ? 'mute' : 'c3', { close: true, fill: rhoF > 5000 ? 'mute' : 'c3', alpha: 0.22, w: 0 });
    p.poly([[0.5, 9], [0.5, 0.5], [9.5, 0.5], [9.5, 9]], 'ink', { w: 2.5 });
    const s = Math.cbrt(vol) * 1.6, frac = Math.min(1, rhoB / rhoF);
    const bottom = frac < 1 ? 6 - frac * s : 0.5;
    p.poly([[5 - s / 2, bottom], [5 + s / 2, bottom], [5 + s / 2, bottom + s], [5 - s / 2, bottom + s]], 'c5', { close: true, fill: 'c5', alpha: 0.55, w: 2 });
    const W = rhoB * vol / 1000 * 9.8, Fb = rhoF * Math.min(1, frac) * vol / 1000 * 9.8 * (frac < 1 ? 1 : 1);
    const k = 1.6 / Math.max(W, 1);
    p.seg(5, bottom + s / 2, 5, bottom + s / 2 - W * k, 'c2', { w: 3, arrow: true });
    p.seg(5.25, bottom + s / 2, 5.25, bottom + s / 2 + Math.min(W, rhoF * vol / 1000 * 9.8) * k, 'c1', { w: 3, arrow: true });
  } else {
    const h2 = Math.min(3, F1 * 0 + 1), r1 = Math.sqrt(A1 / 0.01) * 1.2, r2 = Math.sqrt(A2 / 0.5) * 3.2;
    p.poly([[1, 2], [9, 2], [9, 0.5], [1, 0.5]], 'c3', { close: true, fill: 'c3', alpha: 0.25, w: 0 });
    p.poly([[2.5 - r1 / 2, 5.5], [2.5 - r1 / 2, 2], [2.5 + r1 / 2, 2], [2.5 + r1 / 2, 5.5]], 'c3', { close: true, fill: 'c3', alpha: 0.25, w: 0 });
    p.poly([[6.5 - r2 / 2, 4], [6.5 - r2 / 2, 2], [6.5 + r2 / 2, 2], [6.5 + r2 / 2, 4]], 'c3', { close: true, fill: 'c3', alpha: 0.25, w: 0 });
    p.poly([[2.5 - r1 / 2, 5.5], [2.5 + r1 / 2, 5.5], [2.5 + r1 / 2, 5.9], [2.5 - r1 / 2, 5.9]], 'mute', { close: true, fill: 'mute', alpha: 0.8 });
    p.poly([[6.5 - r2 / 2, 4], [6.5 + r2 / 2, 4], [6.5 + r2 / 2, 4.4], [6.5 - r2 / 2, 4.4]], 'mute', { close: true, fill: 'mute', alpha: 0.8 });
    p.seg(2.5, 8, 2.5, 6, 'c2', { w: 3, arrow: true });
    const F2 = F1 * A2 / A1, L2 = Math.min(4.5, 1 + Math.log10(F2 / F1 + 1) * 1.6);
    p.seg(6.5, 4.4, 6.5, 4.4 + L2, 'c2', { w: 5, arrow: true });
    p.text(2.5, 8.6, 'F₁', 'c2', { align: 'center', bold: true }); p.text(6.5, Math.min(9.6, 4.9 + L2), 'F₂', 'c2', { align: 'center', bold: true });
  }
};
function upd() {
  let s = '';
  if (mode === 'buoy') {
    const V = vol / 1000, W = rhoB * V * 9.8, frac = rhoB / rhoF;
    K.legend(P, [['c2', 'الوزن'], ['c1', 'قوة الطفو']]);
    if (frac < 1) {
      s = '<div>الجسم <b>يطفو</b>، والجزء المغمور \\(\\dfrac{\\rho_B}{\\rho_F} = ' + K.fmt(frac * 100, 3) + '\\%\\) من حجمه.</div><div>قوة الطفو = الوزن:</div><div class="big">\\(F_b = ' + K.fmt(W, 3) + '\\ \\text{N}\\)</div>';
      s += '<div class="verdict">كثافة الجسم أقل من كثافة السائل، فيكفي أن يُغمر جزء منه لتتوازن قوة الطفو مع وزنه.</div>';
    } else {
      const Fb = rhoF * V * 9.8;
      s = '<div>الجسم <b>' + (frac === 1 ? 'معلّق' : 'يغوص') + '</b>. قوة الطفو \\(F_b = \\rho_F V g = ' + K.fmt(Fb, 3) + '\\ \\text{N}\\)، والوزن \\(' + K.fmt(W, 3) + '\\ \\text{N}\\).</div><div>الوزن الظاهري:</div><div class="big">\\(W_{app} = ' + K.fmt(W - Fb, 3) + '\\ \\text{N}\\)</div>';
      s += '<div class="verdict">كثافة الجسم ' + (frac === 1 ? 'تساوي' : 'أكبر من') + ' كثافة السائل؛ قوة الطفو تساوي وزن السائل المزاح (مبدأ أرخميدس)، وهي ' + (frac === 1 ? 'تساوي' : 'أقل من') + ' الوزن.</div>';
    }
  } else {
    const F2 = F1 * A2 / A1; K.legend(P, [['c2', 'القوة']]);
    s = '<div>\\(P = \\dfrac{F_1}{A_1} = ' + K.fmt(F1 / A1, 4) + '\\ \\text{Pa}\\) ينتقل إلى المكبس الكبير.</div><div>\\(F_2 = F_1 \\dfrac{A_2}{A_1}\\)</div><div class="big">\\(F_2 = ' + K.fmt(F2, 4) + '\\ \\text{N}\\)</div>';
    s += '<div class="verdict">القوة تضاعفت \\(' + K.fmt(A2 / A1, 3) + '\\) مرة، لكن المكبس الكبير يتحرك مسافة أقل بالنسبة نفسها؛ فالشغل لا يزداد.</div>';
  }
  out.innerHTML = s; K.math(out); P.render();
}
upd();
