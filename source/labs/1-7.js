const { ctl, out, fig } = K.layout(root);
const FS = {
  lin: { tex: 'f(x) = 2x - 3', f: x => 2 * x - 3, inv: x => (x + 3) / 2, invTex: 'f^{-1}(x) = \\dfrac{x + 3}{2}', dom: [-Infinity, Infinity], one: true },
  sq: { tex: 'f(x) = x^2', f: x => x * x, one: false, dom: [-Infinity, Infinity] },
  sqr: { tex: 'f(x) = x^2,\\ x \\ge 0', f: x => x >= 0 ? x * x : NaN, inv: x => x >= 0 ? Math.sqrt(x) : NaN, invTex: 'f^{-1}(x) = \\sqrt{x}', dom: [0, Infinity], one: true },
  cu: { tex: 'f(x) = \\tfrac{1}{4}x^3', f: x => x * x * x / 4, inv: x => Math.cbrt(4 * x), invTex: 'f^{-1}(x) = \\sqrt[3]{4x}', dom: [-Infinity, Infinity], one: true },
  rt: { tex: 'f(x) = \\sqrt{x + 2}', f: x => x >= -2 ? Math.sqrt(x + 2) : NaN, inv: x => x >= 0 ? x * x - 2 : NaN, invTex: 'f^{-1}(x) = x^2 - 2,\\ x \\ge 0', dom: [-2, Infinity], one: true },
  ab: { tex: 'f(x) = |x| - 1', f: x => Math.abs(x) - 1, one: false, dom: [-Infinity, Infinity] }
};
let key = 'sqr', k = 2, px = 1.5, showInv = true;
const P = new K.Plot(fig, { xmin: -6, xmax: 6, ymin: -6, ymax: 6, equal: true });
K.seg(ctl, { label: 'اختر الدالة', value: key, options: Object.keys(FS).map(q => [q, '\\(' + FS[q].tex.replace('f(x) = ', '') + '\\)']) }, v => { key = v; px = Math.max(px, FS[v].dom[0] + 0.5); upd(); });
const sk = K.slider(ctl, { label: 'الخط الأفقي \\(y = k\\)', min: -5, max: 5, step: 0.1, value: k }, v => { k = v; upd(); });
K.check(ctl, 'أظهر منحنى العكس والمستقيم \\(y = x\\)', true, v => { showInv = v; upd(); });
const F = () => FS[key];
P.drags = [
  { x: () => px, y: () => F().f(px), move: x => { const d = F().dom; px = Math.max(Math.max(d[0], -5.8), Math.min(5.8, Math.round(x * 10) / 10)); upd(); } },
  { x: () => 0, y: () => k, move: (x, y) => { k = Math.max(-5, Math.min(5, Math.round(y * 10) / 10)); sk.v = k; upd(); } }
];
function hits() { // حلول f(x) = k
  const f = F().f, r = []; let pxx = -6, pv = f(-6) - k;
  for (let i = 1; i <= 3000; i++) { const x = -6 + 12 * i / 3000, v = f(x) - k; if (Number.isFinite(v) && Number.isFinite(pv) && (pv * v < 0 || v === 0)) { let lo = pxx, hi = x; for (let j = 0; j < 50; j++) { const m = (lo + hi) / 2; if ((f(lo) - k) * (f(m) - k) <= 0) hi = m; else lo = m; } const c = (lo + hi) / 2; if (!r.some(q => Math.abs(q - c) < 1e-3)) r.push(c); } pxx = x; pv = v; }
  return r;
}
P.draw = p => {
  const S = F();
  if (showInv) p.line(-6, -6, 6, 6, 'mute', { dash: [5, 5], w: 1.4 });
  p.fn(S.f, 'c1', { w: 3 });
  if (showInv) { if (S.one) p.fn(S.inv, 'c2', { w: 3 }); else p.param(t => S.f(t), t => t, -6, 6, 'c2', { w: 2.4, dash: [8, 6] }); }
  const hs = hits(); p.hline(k, hs.length > 1 ? 'bad' : 'c3', { w: 2, dash: [7, 5] }); hs.forEach(x => p.pt(x, k, hs.length > 1 ? 'bad' : 'c3', { r: 6 }));
  p.pt(0, k, 'c3', { r: 6.5, hollow: true });
  const py = S.f(px);
  if (Number.isFinite(py)) { p.pt(px, py, 'c1', { r: 7, ring: true, label: 'P(' + K.fmt(px, 1) + ', ' + K.fmt(py, 2) + ')' });
    if (showInv) { p.seg(px, py, py, px, 'mute', { dash: [2, 4], w: 1.3 }); p.pt(py, px, 'c2', { r: 7, ring: true, label: "P'(" + K.fmt(py, 2) + ', ' + K.fmt(px, 1) + ')', lc: 'c2', dy: 16 }); } }
};
function upd() {
  const S = F(), hs = hits();
  K.legend(P, showInv ? [['c1', 'f'], ['c2', S.one ? 'f^{-1}' : '\\text{inverse relation}'], ['mute', 'y = x']] : [['c1', 'f']]);
  let h = '<h4>\\(' + S.tex + '\\)</h4><div>الخط \\(y = ' + K.fmt(k, 1) + '\\) يقطع المنحنى في <b>' + hs.length + '</b> ' + (hs.length === 1 ? 'نقطة' : 'نقاط') + '.</div>';
  h += '<div class="verdict">' + (S.one ? '✓ لا يقطع أي خط أفقي المنحنى أكثر من مرة: الدالة <b>متباينة</b> ولها دالة عكسية<br>\\(' + S.invTex + '\\)' : '✗ يوجد خط أفقي يقطع المنحنى في نقطتين: الدالة <b>ليست متباينة</b>؛ عكسها علاقة وليس دالة (لاحظ المنحنى المتقطع يفشل في اختبار الخط الرأسي). جرّب تقييد المجال.') + '</div>';
  const py = S.f(px); if (Number.isFinite(py)) h += '<div style="margin-top:8px">\\(P(' + K.fmt(px, 1) + ',\\ ' + K.fmt(py, 2) + ')\\) على \\(f\\) ⟵ تبديل الإحداثيين ⟶ \\(P^{\\prime}(' + K.fmt(py, 2) + ',\\ ' + K.fmt(px, 1) + ')\\) على العكس.</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
