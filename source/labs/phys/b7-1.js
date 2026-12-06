const { ctl, out, fig } = K.layout(root);
let ni = 3, nf = 2;
const P = new K.Plot(fig, { xmin: 0, xmax: 12, ymin: -16, ymax: 2.5, bare: true });
const E = n => -13.6 / (n * n);
K.slider(ctl, { label: 'المستوى الابتدائي \\(n_i\\)', min: 1, max: 6, step: 1, value: ni }, a => { ni = a; upd(); });
K.slider(ctl, { label: 'المستوى النهائي \\(n_f\\)', min: 1, max: 6, step: 1, value: nf }, a => { nf = a; upd(); });
function wl(l) {
  if (l < 380) return '#7b3fa0'; if (l > 700) return '#8b1a1a';
  const s = [[380, [120, 0, 200]], [440, [40, 40, 255]], [490, [0, 180, 220]], [510, [0, 190, 60]], [580, [230, 210, 0]], [645, [255, 60, 0]], [700, [200, 0, 0]]];
  for (let i = 0; i < s.length - 1; i++) if (l <= s[i + 1][0]) { const t = (l - s[i][0]) / (s[i + 1][0] - s[i][0]); return 'rgb(' + s[i][1].map((a, j) => Math.round(a + (s[i + 1][1][j] - a) * t)) + ')'; }
  return '#c00';
}
// مقياس غير خطي للعرض حتى لا تتزاحم المستويات العليا
const Yd = n => n === Infinity ? 1.2 : -15 + 16 * (1 - 1 / Math.pow(n, 0.9)) * 1.0;
P.draw = p => {
  for (let n = 1; n <= 6; n++) { const y = Yd(n); p.seg(2.2, y, 9, y, n === ni || n === nf ? 'ink' : 'mute', { w: n === ni || n === nf ? 2.6 : 1.4 }); p.text(1.9, y, 'n = ' + n, 'ink', { align: 'right', size: 11 }); p.text(9.2, y, E(n).toFixed(2) + ' eV', 'mute', { size: 10 }); }
  p.seg(2.2, Yd(Infinity), 9, Yd(Infinity), 'mute', { w: 1, dash: [5, 4] }); p.text(1.9, Yd(Infinity), 'n = ∞', 'mute', { align: 'right', size: 11 }); p.text(9.2, Yd(Infinity), '0 eV', 'mute', { size: 10 });
  if (ni !== nf) {
    const dE = E(ni) - E(nf), lam = 1240 / Math.abs(dE), col = wl(lam);
    const g = p.g; g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 4;
    const x = 5.6, y1 = p.Y(Yd(ni)), y2 = p.Y(Yd(nf)), px = p.X(x);
    g.beginPath(); g.moveTo(px, y1); g.lineTo(px, y2); g.stroke();
    const d = y2 > y1 ? 1 : -1; g.beginPath(); g.moveTo(px, y2); g.lineTo(px - 7, y2 - d * 12); g.lineTo(px + 7, y2 - d * 12); g.fill();
    // فوتون متموج: يخرج عند الانبعاث ويدخل عند الامتصاص
    g.lineWidth = 2; g.beginPath(); const yc = (y1 + y2) / 2;
    for (let i = 0; i <= 50; i++) { const xx = px + 14 + i * 2.4, yy = yc + 6 * Math.sin(i * 0.9); i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); }
    g.stroke(); const ax = dE > 0 ? px + 140 : px + 12, dir = dE > 0 ? 1 : -1;
    g.beginPath(); g.moveTo(ax, yc); g.lineTo(ax - dir * 11, yc - 6); g.lineTo(ax - dir * 11, yc + 6); g.fill();
    g.restore();
  }
  p.pt(5.6, Yd(ni), 'c3', { r: 7 });
};
function upd() {
  let s;
  if (ni === nf) s = '<div class="verdict">اختر مستويين مختلفين.</div>';
  else {
    const dE = E(ni) - E(nf), lam = 1240 / Math.abs(dE), em = dE > 0;
    const ser = { 1: 'ليمان (فوق بنفسجية)', 2: 'بالمر (معظمها مرئية)', 3: 'باشن (تحت حمراء)' }[Math.min(ni, nf)] || 'تحت حمراء بعيدة';
    const reg = lam < 380 ? 'فوق البنفسجية' : lam <= 700 ? 'الضوء المرئي' : 'تحت الحمراء';
    s = '<div>\\(E_{' + ni + '} = ' + E(ni).toFixed(2) + '\\ \\text{eV}\\)، \\(E_{' + nf + '} = ' + E(nf).toFixed(2) + '\\ \\text{eV}\\)</div>';
    s += '<div class="big">\\(|\\Delta E| = ' + Math.abs(dE).toFixed(2) + '\\ \\text{eV}\\quad \\lambda \\approx ' + Math.round(lam) + '\\ \\text{nm}\\)</div>';
    s += '<div>' + (em ? '<b>انبعاث</b> فوتون' : '<b>امتصاص</b> فوتون') + ' — منطقة ' + reg + ' — سلسلة ' + ser + '</div>';
    s += '<div class="verdict">' + (em ? 'الإلكترون نزل إلى مستوى أدنى فأطلق فوتونًا طاقته تساوي فرق المستويين بالضبط.' : 'لكي يصعد الإلكترون يجب أن يمتص فوتونًا طاقته تساوي الفرق بالضبط؛ أي فوتون آخر لا يُمتص.') + '</div>';
  }
  out.innerHTML = s; K.math(out); P.render();
}
upd();
