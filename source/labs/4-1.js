const { ctl, out, fig } = K.layout(root);
let ori = 'v', h = 1, k = 1, p = 1, t = 2.5;
const P = new K.Plot(fig, { xmin: -9, xmax: 9, ymin: -9, ymax: 9, equal: true });
K.seg(ctl, { label: 'اتجاه القطع', value: ori, options: [['v', 'رأسي \\((x - h)^2 = 4p(y - k)\\)'], ['h', 'أفقي \\((y - k)^2 = 4p(x - h)\\)']] }, v => { ori = v; upd(); });
K.slider(ctl, { label: 'الإحداثي \\(h\\) للرأس', min: -5, max: 5, step: 0.5, value: h }, v => { h = v; upd(); });
K.slider(ctl, { label: 'الإحداثي \\(k\\) للرأس', min: -5, max: 5, step: 0.5, value: k }, v => { k = v; upd(); });
K.slider(ctl, { label: 'العدد \\(p\\)', min: -3, max: 3, step: 0.25, value: p, fmt: v => v === 0 ? '0 (غير مسموح)' : K.fmt(v, 2) }, v => { p = v; upd(); });
const st = K.slider(ctl, { label: 'موضع النقطة \\(P\\) على القطع', min: -6, max: 6, step: 0.1, value: t }, v => { t = v; upd(); });
// المعامل t هو الإحداثي الحر (x للرأسي، y للأفقي) مُزاحًا عن الرأس
function pt() { if (ori === 'v') { const x = h + t; return [x, k + t * t / (4 * p)]; } const y = k + t; return [h + t * t / (4 * p), y]; }
function focus() { return ori === 'v' ? [h, k + p] : [h + p, k]; }
P.drags = [{ x: () => pt()[0], y: () => pt()[1], move: (x, y) => { t = Math.max(-6, Math.min(6, Math.round(((ori === 'v' ? x - h : y - k)) * 10) / 10)); st.v = t; upd(); } }];
P.draw = pl => {
  if (p === 0) return;
  const [fx, fy] = focus();
  if (ori === 'v') { pl.fn(x => k + (x - h) ** 2 / (4 * p), 'c1', { w: 3 }); pl.hline(k - p, 'c2', { w: 2.2 }); pl.vline(h, 'mute', { dash: [5, 5], w: 1.2 }); pl.seg(h - 2 * p, k + p, h + 2 * p, k + p, 'c3', { w: 2 }); }
  else { pl.param(y => h + (y - k) ** 2 / (4 * p), y => y, k - 12, k + 12, 'c1', { w: 3 }); pl.vline(h - p, 'c2', { w: 2.2 }); pl.hline(k, 'mute', { dash: [5, 5], w: 1.2 }); pl.seg(h + p, k - 2 * p, h + p, k + 2 * p, 'c3', { w: 2 }); }
  const [px, py] = pt(); const d = ori === 'v' ? [px, k - p] : [h - p, py];
  pl.seg(px, py, fx, fy, 'c4', { w: 2, dash: [5, 4] }); pl.seg(px, py, d[0], d[1], 'c5', { w: 2, dash: [5, 4] });
  pl.pt(h, k, 'c1', { r: 5.5, label: 'V', dy: 14 }); pl.pt(fx, fy, 'c2', { r: 6.5, label: 'F', lc: 'c2' }); pl.pt(d[0], d[1], 'c5', { r: 4.5 });
  pl.pt(px, py, 'ink', { r: 7, ring: true, label: 'P' });
};
function upd() {
  let html;
  if (p === 0) { html = '<div class="verdict">عندما \\(p = 0\\) تنطبق البؤرة على الرأس ولا يوجد قطع مكافئ. اختر \\(p \\ne 0\\).</div>'; }
  else {
    const [fx, fy] = focus(), [px, py] = pt(); const f = v => K.fmt(v, 2);
    const PF = Math.hypot(px - fx, py - fy), PD = ori === 'v' ? Math.abs(py - (k - p)) : Math.abs(px - (h - p));
    const sh = (s, v) => v === 0 ? s : '(' + s + (v > 0 ? ' - ' + f(v) : ' + ' + f(-v)) + ')';
    const eq = ori === 'v' ? sh('x', h) + '^2 = ' + f(4 * p) + sh('y', k) : sh('y', k) + '^2 = ' + f(4 * p) + sh('x', h);
    K.legend(P, [['c1', eq], ['c2', ori === 'v' ? 'y = ' + f(k - p) : 'x = ' + f(h - p)], ['c3', '\\text{latus rectum}']]);
    const dir = ori === 'v' ? (p > 0 ? 'للأعلى' : 'للأسفل') : (p > 0 ? 'لليمين' : 'لليسار');
    html = '<h4>\\(' + eq + '\\)</h4><div class="tbl-out"><table class="t"><tbody>' +
      '<tr><td>الرأس</td><td>\\((' + f(h) + ', ' + f(k) + ')\\)</td><td>البؤرة</td><td>\\((' + f(fx) + ', ' + f(fy) + ')\\)</td></tr>' +
      '<tr><td>الدليل</td><td>\\(' + (ori === 'v' ? 'y = ' + f(k - p) : 'x = ' + f(h - p)) + '\\)</td><td>محور التماثل</td><td>\\(' + (ori === 'v' ? 'x = ' + f(h) : 'y = ' + f(k)) + '\\)</td></tr>' +
      '<tr><td>الاتجاه</td><td>' + dir + '</td><td>الوتر البؤري</td><td>\\(|4p| = ' + f(Math.abs(4 * p)) + '\\)</td></tr></tbody></table></div>';
    html += '<div class="big" style="font-size:18px">\\(PF = ' + f(PF) + '\\)، \\(PD = ' + f(PD) + '\\)</div><div class="verdict">بُعد \\(P\\) عن البؤرة (البنفسجي) يساوي بُعده عن الدليل (الذهبي) أينما كانت \\(P\\) على القطع: هذا هو تعريف القطع المكافئ.</div>';
  }
  out.innerHTML = html; K.math(out); P.render();
}
upd();
