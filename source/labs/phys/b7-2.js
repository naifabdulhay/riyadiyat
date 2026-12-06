const { ctl, out, fig } = K.layout(root);
let mode = 'cloud', N = 800;
const P = new K.Plot(fig, { xmin: -5, xmax: 5, ymin: -5, ymax: 5, bare: true, equal: true });
K.seg(ctl, { label: 'العرض', value: mode, options: [['cloud', 'السحابة'], ['graph', 'المنحنى P(r)']] }, a => { mode = a; upd(); });
K.slider(ctl, { label: 'عدد القياسات', min: 50, max: 4000, step: 50, value: N }, a => { N = a; upd(); });
// مولّد أرقام شبه عشوائية ثابت حتى لا ترتجف الصورة
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
// r من توزيع جاما (k = 3, θ = 1/2): مجموع ثلاثة أُسّيّات
function sample(R) { const r = -0.5 * (Math.log(1 - R()) + Math.log(1 - R()) + Math.log(1 - R())); const ct = 2 * R() - 1, ph = 2 * Math.PI * R(); const st = Math.sqrt(1 - ct * ct); return [r * st * Math.cos(ph), r * st * Math.sin(ph), r]; }
let pts = []; (function () { const R = rng(7); for (let i = 0; i < 4000; i++) pts.push(sample(R)); })();
function cloud(p) {
  const g = p.g; g.save(); g.fillStyle = K.color('c1'); g.globalAlpha = 0.55;
  for (let i = 0; i < N; i++) { const [x, y] = pts[i]; g.beginPath(); g.arc(p.X(x), p.Y(y), 1.6, 0, 2 * Math.PI); g.fill(); }
  g.restore();
  p.param(t => Math.cos(t), t => Math.sin(t), 0, 2 * Math.PI, 'c2', { w: 2, dash: [5, 4] }); p.text(0.8, 1.05, 'a₀', 'c2', { bold: true });
  p.pt(0, 0, 'c2', { r: 5 }); p.text(3.2, -4.4, 'نصف قطر بور a₀', 'c2', { size: 11 });
}
function graph(p) {
  p.fn(r => 4 * r * r * Math.exp(-2 * r), 'c1', { w: 3, from: 0 });
  const bins = 25, w = 5 / bins, c = new Array(bins).fill(0); for (let i = 0; i < N; i++) { const k = Math.floor(pts[i][2] / w); if (k < bins) c[k]++; }
  c.forEach((n, k) => { const hgt = n / N / w; p.poly([[k * w, 0], [(k + 1) * w, 0], [(k + 1) * w, hgt], [k * w, hgt]], 'c4', { close: true, fill: 'c4', alpha: 0.25, w: 0.6 }); });
  p.seg(1, 0, 1, 0.541, 'c2', { w: 1.5, dash: [4, 4] });
}
function upd() {
  if (mode === 'cloud') { P.set({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, bare: true, equal: true }); P.draw = cloud; }
  else { P.set({ xmin: 0, xmax: 5, ymin: 0, ymax: 0.7, bare: false, equal: false, xlab: 'r/a₀', ylab: 'P', xstep: 1, ystep: 0.1 }); P.draw = graph; K.legend(P, [['c1', 'المنحنى النظري'], ['c4', 'توزيع القياسات']]); }
  let inside = 0; for (let i = 0; i < N; i++) if (pts[i][2] < 1) inside++;
  let s = '<div>عدد القياسات \\(' + N + '\\)</div><div class="big">داخل \\(a_0\\): \\(' + Math.round(100 * inside / N) + '\\%\\)</div>';
  s += '<div class="verdict">كل نقطة قياس لموقع الإلكترون. لا مدار محدد، لكن النقاط تتكاثف قرب النواة، وأكثر بعد احتمالًا هو نصف قطر بور. ومع زيادة القياسات يقترب التوزيع من المنحنى النظري.</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
