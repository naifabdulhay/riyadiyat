const { ctl, out, fig } = K.layout(root);
let dice = 2, counts = {}, total = 0, sum = 0;
const P = new K.Plot(fig, { xmin: 0, xmax: 13, ymin: -0.02, ymax: 0.3, xstep: 1, ystep: 0.05, ylab: 'P' });
K.seg(ctl, { label: 'عدد أحجار النرد', value: '2', options: [['1', 'نرد واحد'], ['2', 'نردان (المجموع)']] }, v => { dice = +v; reset(); });
const row = K.el('div', 'btns'); [['1', 1], ['10', 10], ['100', 100], ['1000', 1000]].forEach(([t, k]) => { const b = K.el('button', 'btn' + (k === 100 ? ' p' : ''), 'ارمِ ' + t); b.type = 'button'; b.addEventListener('click', () => roll(k)); row.appendChild(b); });
const rb = K.el('button', 'btn', 'ابدأ من جديد'); rb.type = 'button'; rb.addEventListener('click', reset); row.appendChild(rb); ctl.appendChild(row);
function theo(s) { if (dice === 1) return s >= 1 && s <= 6 ? 1 / 6 : 0; return s >= 2 && s <= 12 ? (6 - Math.abs(s - 7)) / 36 : 0; }
function roll(k) { for (let i = 0; i < k; i++) { let s = 0; for (let d = 0; d < dice; d++) s += 1 + Math.floor(Math.random() * 6); counts[s] = (counts[s] || 0) + 1; total++; sum += s; } upd(); }
function reset() { counts = {}; total = 0; sum = 0; upd(); }
P.draw = p => {
  const lo = dice, hi = 6 * dice;
  for (let s = lo; s <= hi; s++) {
    const e = total ? (counts[s] || 0) / total : 0;
    if (e > 0) p.poly([[s - 0.38, 0], [s + 0.38, 0], [s + 0.38, e], [s - 0.38, e]], 'c1', { close: true, fill: 'c1', alpha: 0.45, w: 1.5 });
    p.pt(s, theo(s), 'c2', { r: 5.5 });
  }
  const E = dice * 3.5; p.vline(E, 'c4', { dash: [5, 5], w: 1.6 }); if (total) p.vline(sum / total, 'c5', { w: 2 });
};
function upd() {
  P.set(dice === 1 ? { xmin: 0, xmax: 7, ymin: -0.02, ymax: 0.4 } : { xmin: 1, xmax: 13, ymin: -0.02, ymax: 0.3 });
  K.legend(P, [['c1', '\\text{experimental}'], ['c2', '\\text{theoretical}'], ['c4', 'E(X)'], ['c5', '\\bar{x}']]);
  const E = dice * 3.5, mean = total ? sum / total : NaN;
  const t7 = dice === 2 ? 7 : 6; const exp7 = total ? (counts[t7] || 0) / total : 0;
  let h = '<h4>عدد الرميات: ' + total + '</h4>';
  h += '<div>القيمة المتوقعة \\(E(X) = ' + (dice === 1 ? '\\sum x \\cdot \\tfrac16 = 3.5' : '7') + '\\)' + (total ? '، ومتوسط النتائج \\(\\bar{x} = ' + K.fmt(mean, 3) + '\\)' : '') + '</div>';
  h += '<div>احتمال ' + (dice === 2 ? 'المجموع 7' : 'العدد 6') + ': نظري \\(' + K.fmt(theo(t7), 3) + '\\)، تجريبي \\(' + K.fmt(exp7, 3) + '\\)</div>';
  h += '<div class="verdict">' + (total < 50 ? 'مع عدد قليل من الرميات قد يختلف التجريبي كثيرًا عن النظري. زِد عدد الرميات.' : 'مع ' + total + ' رمية تقترب الأعمدة من النقاط، ويقترب المتوسط من القيمة المتوقعة: قانون الأعداد الكبيرة.') + (dice === 2 ? ' المجموع 7 أكثر احتمالًا لأن له 6 طرق من 36.' : '') + '</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
