const { ctl, out, fig } = K.layout(root);
const r = d => d * Math.PI / 180, s = d => Math.sin(r(d)), c = d => Math.cos(r(d)), t = d => Math.tan(r(d));
const E = [
  { L: '\\tan^2\\theta - \\sin^2\\theta', R: '\\tan^2\\theta\\sin^2\\theta', l: d => t(d) ** 2 - s(d) ** 2, r: d => t(d) ** 2 * s(d) ** 2 },
  { L: '\\dfrac{\\cos\\theta}{1 - \\sin\\theta}', R: '\\dfrac{1 + \\sin\\theta}{\\cos\\theta}', l: d => c(d) / (1 - s(d)), r: d => (1 + s(d)) / c(d) },
  { L: '\\csc\\theta - \\sin\\theta', R: '\\cot\\theta\\cos\\theta', l: d => 1 / s(d) - s(d), r: d => c(d) / s(d) * c(d) },
  { L: '\\sin\\theta + \\cos\\theta', R: '1', l: d => s(d) + c(d), r: () => 1 },
  { L: '\\sec\\theta - \\cos\\theta', R: '\\tan\\theta\\sin\\theta', l: d => 1 / c(d) - c(d), r: d => t(d) * s(d) },
  { L: '(\\sin\\theta + \\cos\\theta)^2', R: '1', l: d => (s(d) + c(d)) ** 2, r: () => 1 },
  { L: '1 - 2\\sin^2\\theta', R: '2\\cos^2\\theta - 1', l: d => 1 - 2 * s(d) ** 2, r: d => 2 * c(d) ** 2 - 1 },
  { L: '\\tan\\theta + \\cot\\theta', R: '\\sec\\theta\\csc\\theta', l: d => t(d) + 1 / t(d), r: d => 1 / (c(d) * s(d)) },
  { L: '\\sin^2\\theta - \\cos^2\\theta', R: '1', l: d => s(d) ** 2 - c(d) ** 2, r: () => 1 }
];
let k = 0;
const P = new K.Plot(fig, { xmin: -20, xmax: 380, ymin: -4, ymax: 4, ticks: 'deg', xstep: 90, xlab: 'θ' });
K.select(ctl, { label: 'المعادلة المقترحة', options: E.map((e, i) => [String(i), (i + 1) + ') ' + e.L.replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)').replace(/\\(sin|cos|tan|cot|sec|csc)/g, '$1').replace(/\\theta/g, 'θ').replace(/\^2/g, '²') + ' = ' + e.R.replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)').replace(/\\(sin|cos|tan|cot|sec|csc)/g, '$1').replace(/\\theta/g, 'θ').replace(/\^2/g, '²')]), value: '0' }, v => { k = +v; upd(); });
const box = K.el('div'); ctl.appendChild(box);
const ok = v => Number.isFinite(v) && Math.abs(v) < 1e6;
function check() {
  const e = E[k]; let worst = null, wd = 0;
  for (let d = 0; d <= 360; d += 0.5) { const a = e.l(d), b = e.r(d); if (!ok(a) || !ok(b)) continue; const df = Math.abs(a - b) / (1 + Math.abs(b)); if (df > wd + 1e-9) { wd = df; worst = d; } }
  let nice = null, nd = 0; for (let d = 0; d <= 360; d += 15) { const a = e.l(d), b = e.r(d); if (!ok(a) || !ok(b)) continue; const df = Math.abs(a - b) / (1 + Math.abs(b)); if (df > nd + 1e-9) { nd = df; nice = d; } }
  return { same: wd < 1e-7, at: nice != null && nd > 1e-7 ? nice : worst };
}
P.draw = p => { const e = E[k]; p.fn(e.r, 'c2', { w: 6 }); p.fn(e.l, 'c1', { w: 2.4 }); const ch = check(); if (!ch.same && ch.at != null) { p.vline(ch.at, 'bad', { dash: [4, 4], w: 1.4 }); p.pt(ch.at, e.l(ch.at), 'c1', { r: 6 }); p.pt(ch.at, e.r(ch.at), 'c2', { r: 6 }); } };
function upd() {
  const e = E[k], ch = check();
  box.innerHTML = '<div style="font-size:17px">\\(' + e.L + ' \\overset{?}{=} ' + e.R + '\\)</div>'; K.math(box);
  K.legend(P, [['c1', '\\text{left: }' + e.L], ['c2', '\\text{right: }' + e.R]]);
  let h;
  if (ch.same) h = '<h4>المنحنيان متطابقان تمامًا</h4><div>عند كل الزوايا المرسومة (حيث الطرفان معرّفان) يتساوى الطرفان. هذا يرجّح أنها <b>متطابقة</b>.</div><div class="verdict">الخطوة التالية: أثبتها جبريًّا بتحويل أحد الطرفين إلى الآخر؛ فالرسم وحده ليس برهانًا.</div>';
  else { const d = ch.at; h = '<h4>المنحنيان مختلفان</h4><div>عند \\(\\theta = ' + K.fmt(d, 1) + '^\\circ\\): الطرف الأيسر \\(= ' + K.fmt(e.l(d), 4) + '\\)، والطرف الأيمن \\(= ' + K.fmt(e.r(d), 4) + '\\).</div><div class="verdict">✗ وجدنا <b>مثالًا مضادًّا</b>؛ إذن المعادلة <b>ليست متطابقة</b>. قد تكون صحيحة عند بعض الزوايا فقط، وهذا يجعلها معادلة مثلثية (الدرس \u200e3-5).</div>'; }
  out.innerHTML = h; K.math(out); P.render();
}
upd();
