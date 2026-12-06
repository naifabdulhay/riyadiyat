const { ctl, out, fig } = K.layout(root);
const SYM = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U'.split(' ');
let Z = 2, N = 2, view = 'nuc';
const P = new K.Plot(fig, { xmin: -6, xmax: 6, ymin: -6, ymax: 6, bare: true, equal: true });
K.seg(ctl, { label: 'العرض', value: view, options: [['nuc', 'النواة'], ['curve', 'منحنى طاقة الربط']] }, a => { view = a; upd(); });
const sz = K.slider(ctl, { label: 'البروتونات \\(Z\\)', min: 1, max: 92, step: 1, value: Z }, a => { Z = a; upd(); });
const sn = K.slider(ctl, { label: 'النيوترونات \\(N\\)', min: 0, max: 146, step: 1, value: N }, a => { N = a; upd(); });
function BE(z, n) { // نموذج قطرة السائل (تقريبي)
  const A = z + n; if (A < 2) return 0;
  let b = 15.8 * A - 18.3 * Math.pow(A, 2 / 3) - 0.714 * z * (z - 1) / Math.pow(A, 1 / 3) - 23.2 * (A - 2 * z) * (A - 2 * z) / A;
  const d = 12 / Math.sqrt(A); if (z % 2 === 0 && n % 2 === 0) b += d; else if (z % 2 && n % 2) b -= d;
  if (A === 4 && z === 2) b = 28.3; if (A === 2 && z === 1) b = 2.22; if (A === 3) b = z === 1 ? 8.48 : 7.72;
  return Math.max(0, b);
}
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function nuc(p) {
  const A = Z + N, R = 0.55 * Math.cbrt(A) + 0.4, rr = rng(11), arr = [];
  for (let i = 0; i < A; i++) arr.push(i < Z ? 'c2' : 'mute');
  for (let i = A - 1; i > 0; i--) { const j = Math.floor(rr() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  const ga = Math.PI * (3 - Math.sqrt(5)), rad = Math.min(14, 120 / Math.sqrt(A) + 3);
  arr.forEach((c, i) => { const r = R * Math.sqrt((i + 0.5) / A), t = i * ga; p.pt(r * Math.cos(t), r * Math.sin(t), c, { r: rad }); });
}
function curve(p) {
  p.fn(A => { const z = Math.round(A / (2 + 0.0153 * Math.pow(A, 2 / 3))); return BE(z, Math.round(A) - z) / A; }, 'c1', { w: 2.6, from: 2 });
  const A = Z + N; p.pt(A, BE(Z, N) / A, 'c2', { r: 7 });
}
function upd() {
  const A = Z + N, b = BE(Z, N), sym = SYM[Z - 1];
  if (view === 'nuc') { P.set({ xmin: -6, xmax: 6, ymin: -6, ymax: 6, bare: true, equal: true }); P.draw = nuc; K.legend(P, [['c2', 'بروتون'], ['mute', 'نيوترون']]); }
  else { P.set({ xmin: 0, xmax: 250, ymin: 0, ymax: 10, bare: false, equal: false, xlab: 'A', ylab: 'E/A (MeV)', xstep: 50, ystep: 2 }); P.draw = curve; K.legend(P, [['c1', 'الأنوية الأكثر استقرارًا'], ['c2', 'نواتك']]); }
  let s = '<div class="big">\\({}^{' + A + '}_{' + Z + '}\\text{' + sym + '}\\)</div><div>\\(A = ' + Z + ' + ' + N + ' = ' + A + '\\)</div>';
  s += '<div>طاقة الربط التقديرية \\(\\approx ' + b.toFixed(1) + '\\ \\text{MeV}\\)، ولكل نيوكليون \\(\\approx ' + (A > 1 ? (b / A).toFixed(2) : '0') + '\\ \\text{MeV}\\)</div>';
  const ratio = N / Z, ideal = 1 + 0.0072 * A; // تقريب لخط الاستقرار
  const v = A === 1 ? 'نواة الهيدروجين بروتون واحد؛ لا طاقة ربط.' : b <= 0 ? 'هذه التركيبة لا تكوّن نواة مرتبطة.' : Math.abs(ratio - ideal) > 0.35 ? 'نسبة النيوترونات إلى البروتونات بعيدة عن خط الاستقرار؛ النواة غالبًا مشعّة.' : 'قريبة من خط الاستقرار. الأنوية الكبيرة تحتاج نيوترونات أكثر لتخفيف أثر التنافر الكهربائي.';
  s += '<div class="verdict">' + v + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
