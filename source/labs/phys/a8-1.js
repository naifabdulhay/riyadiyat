const { ctl, out, fig } = K.layout(root);
// ترتيب مبسط لسلسلة الشحن بالاحتكاك: المادة الأعلى رتبةً تفقد الإلكترونات للمادة الأدنى
const SER = { hair: ['الشعر', 5], glass: ['ساق زجاجية', 4], wool: ['الصوف', 3], silk: ['الحرير', 2], rubber: ['بالون مطاطي', 1], plastic: ['ساق بلاستيكية', 0] };
let a = 'plastic', b = 'wool', rubs = 3, probe = 'neg';
const P = new K.Plot(fig, { xmin: 0, xmax: 12, ymin: 0, ymax: 8, bare: true, equal: true });
const opts = Object.keys(SER).map(k => [k, SER[k][0]]);
K.select(ctl, { label: 'الجسم الأول', value: a, options: opts }, v => { a = v; upd(); });
K.select(ctl, { label: 'الجسم الثاني', value: b, options: opts }, v => { b = v; upd(); });
K.slider(ctl, { label: 'عدد مرات الدلك', min: 0, max: 6, step: 1, value: rubs }, v => { rubs = v; upd(); });
K.seg(ctl, { label: 'قرّب من الجسم الأول ساقًا', value: probe, options: [['neg', 'سالبة'], ['pos', 'موجبة']] }, v => { probe = v; upd(); });
// lost > 0: عدد الإلكترونات التي فقدها الجسم الأول
const lost = () => { if (a === b) return 0; return (SER[a][1] > SER[b][1] ? 1 : -1) * rubs * 2; };
P.draw = p => {
  const L = lost();
  const body = (x, y, w, h, gone, label) => {
    p.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], 'mute', { close: true, fill: 'mute', alpha: 0.12, w: 1.5 });
    const dx = (w - 0.8) / 11;
    for (let i = 0; i < 12; i++) { p.text(x + 0.4 + (i % 6) * dx * 2.2, i < 6 ? y + 0.35 : y + h - 0.35, '+', 'c2', { align: 'center', bold: true, size: 15 }); }
    const ne = 12 - gone;
    for (let i = 0; i < ne; i++) { p.text(x + 0.4 + (i % 12) * dx, y + h / 2 + (i < 12 ? -0.25 : 0.25), '−', 'c3', { align: 'center', bold: true, size: 15 }); }
    p.text(x + w / 2, y + h + 0.5, label, 'ink', { align: 'center', size: 13 });
  };
  body(0.5, 4.2, 5, 2, L, SER[a][0]);
  body(6.5, 4.2, 5, 2, -L, SER[b][0]);
  const neg = probe === 'neg';
  p.poly([[0.8, 1], [5.2, 1], [5.2, 1.8], [0.8, 1.8]], neg ? 'c3' : 'c2', { close: true, fill: neg ? 'c3' : 'c2', alpha: 0.3, w: 1.5 });
  p.text(3, 1.4, neg ? '− − − −' : '+ + + +', neg ? 'c3' : 'c2', { align: 'center', bold: true });
  if (L !== 0) { const aPos = L > 0, rep = (aPos && !neg) || (!aPos && neg); if (rep) p.seg(3, 0.95, 3, 0.15, 'c4', { w: 3, arrow: true }); else p.seg(3, 1.85, 3, 3.6, 'c4', { w: 3, arrow: true }); }
};
function upd() {
  const L = lost();
  let s = '<div>عدد الإلكترونات المنتقلة في النموذج: \\(' + Math.abs(L) + '\\)</div>';
  if (L === 0) s += '<div class="big">لا شحن</div><div class="verdict">' + (a === b ? 'دلك مادتين متماثلتين لا ينقل إلكترونات.' : 'لم يحدث دلك بعد.') + '</div>';
  else {
    const aTxt = L > 0 ? 'موجب' : 'سالب', bTxt = L > 0 ? 'سالب' : 'موجب';
    s += '<div class="big">' + SER[a][0] + ': ' + aTxt + '<br>' + SER[b][0] + ': ' + bTxt + '</div>';
    const rep = (L > 0 && probe === 'pos') || (L < 0 && probe === 'neg');
    s += '<div class="verdict">' + (L > 0 ? SER[a][0] + ' فقد إلكترونات انتقلت إلى ' + SER[b][0] : SER[a][0] + ' اكتسب إلكترونات من ' + SER[b][0]) + '، ومجموع الشحنتين صفر (حفظ الشحنة). والساق المقرَّبة ' + (rep ? '<b>تتنافر</b> معه لأن الشحنتين متشابهتان.' : '<b>تتجاذب</b> معه لأن الشحنتين مختلفتان.') + '</div>';
  }
  out.innerHTML = s; K.math(out); P.render();
}
upd();
