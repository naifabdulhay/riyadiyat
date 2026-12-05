const { ctl, out, fig } = K.layout(root);
let fn = 's', k = 0.5, wide = false;
const P = new K.Plot(fig, { xmin: -15, xmax: 375, ymin: -2.2, ymax: 2.2, ticks: 'deg', xstep: 90, xlab: 'θ' });
K.seg(ctl, { label: 'الدالة \\(f(\\theta)\\)', value: fn, options: [['s', '\\(\\sin\\theta\\)'], ['c', '\\(\\cos\\theta\\)'], ['t', '\\(\\tan\\theta\\)']] }, v => { fn = v; upd(); });
const sk = K.slider(ctl, { label: 'الطرف الأيمن \\(k\\) في \\(f(\\theta) = k\\)', min: -2, max: 2, step: 0.05, value: k }, v => { k = v; upd(); });
K.check(ctl, 'وسّع النافذة إلى \\([-360^\\circ, 720^\\circ]\\) لرؤية الحل العام', false, v => { wide = v; upd(); });
const R = d => d * Math.PI / 180, D = r => r * 180 / Math.PI;
const F = d => fn === 's' ? Math.sin(R(d)) : fn === 'c' ? Math.cos(R(d)) : Math.tan(R(d));
const norm = d => ((d % 360) + 360) % 360, r1 = v => Math.round(v * 100) / 100;
function base() { // حلول في [0, 360)
  if (fn === 't') { const a = norm(D(Math.atan(k))); return [a % 180, a % 180 + 180].map(r1).sort((x, y) => x - y); }
  if (Math.abs(k) > 1 + 1e-12) return [];
  if (fn === 's') { const a = D(Math.asin(k)); return Array.from(new Set([norm(a), norm(180 - a)].map(r1))).sort((x, y) => x - y); }
  const a = D(Math.acos(k)); return Array.from(new Set([norm(a), norm(-a)].map(r1))).sort((x, y) => x - y);
}
P.drags = [{ x: () => wide ? -340 : 0, y: () => k, move: (x, y) => { k = Math.max(-2, Math.min(2, Math.round(y * 20) / 20)); sk.v = k; upd(); } }];
P.draw = p => {
  if (!wide) p.band(0, 360, 'c1', 0.05);
  p.fn(F, 'c1', { w: 3 }); p.hline(k, 'c2', { w: 2.2 });
  p.pt(wide ? -340 : 0, k, 'c2', { r: 6.5, hollow: true });
  const per = fn === 't' ? 180 : 360; const b = base(); const lo = p.v.xmin, hi = p.v.xmax;
  b.forEach(s => { for (let m = -3; m <= 3; m++) { const x = s + m * 360; if (x < lo || x > hi) continue; const main = x >= 0 && x < 360; p.pt(x, k, main ? 'c2' : 'c4', { r: main ? 6.5 : 5, ring: main }); if (main) p.seg(x, 0, x, k, 'c2', { dash: [3, 4], w: 1.2 }); } });
  void per;
};
function upd() {
  P.set(wide ? { xmin: -375, xmax: 735, xstep: 180 } : { xmin: -15, xmax: 375, xstep: 90 });
  const nm = fn === 's' ? '\\sin' : fn === 'c' ? '\\cos' : '\\tan'; const b = base();
  K.legend(P, [['c1', 'y = ' + nm + '\\theta'], ['c2', 'y = ' + K.fmt(k, 2)]]);
  let h = '<h4>\\(' + nm + '\\theta = ' + K.fmt(k, 2) + '\\)</h4>';
  if (!b.length) h += '<div class="verdict">لا توجد حلول: قيم \\(' + nm + '\\theta\\) دائمًا بين \\(-1\\) و \\(1\\)، والمستقيم \\(y = ' + K.fmt(k, 2) + '\\) لا يقطع المنحنى.</div>';
  else {
    h += '<div>الحلول في \\([0^\\circ, 360^\\circ)\\):</div><div class="big">\\(\\theta = ' + b.map(v => K.fmt(v, 2) + '^\\circ').join(',\\ ') + '\\)</div>';
    const per = fn === 't' ? '180' : '360';
    const gen = (fn === 't' ? [b[0]] : b).map(v => '\\(\\theta = ' + K.fmt(v, 2) + '^\\circ + k \\cdot ' + per + '^\\circ\\)').join(' أو ');
    h += '<div>الحل العام: ' + gen + '، حيث \\(k\\) عدد صحيح.</div>';
    const why = fn === 's' ? 'الجيب يأخذ القيمة نفسها عند \\(\\theta\\) و \\(180^\\circ - \\theta\\).' : fn === 'c' ? 'جيب التمام يأخذ القيمة نفسها عند \\(\\theta\\) و \\(360^\\circ - \\theta\\) (لأنه دالة زوجية).' : 'دورة الظل \\(180^\\circ\\)؛ لذلك يتكرر الحل كل \\(180^\\circ\\).';
    h += '<div class="verdict">' + why + (wide ? ' النقاط البنفسجية حلول في دورات أخرى.' : '') + '</div>';
  }
  out.innerHTML = h; K.math(out); P.render();
}
upd();
