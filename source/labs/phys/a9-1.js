const { ctl, out, fig } = K.layout(root);
const SETS = {
  one: [[0, 0, 1]],
  neg: [[0, 0, -1]],
  dip: [[-2.5, 0, 1], [2.5, 0, -1]],
  same: [[-2.5, 0, 1], [2.5, 0, 1]],
  plates: 'plates'
};
let key = 'dip', tx = 0, ty = 2;
const P = new K.Plot(fig, { xmin: -7, xmax: 7, ymin: -5, ymax: 5, bare: true, equal: true });
K.seg(ctl, { label: 'الشحنات', value: key, options: [['one', 'موجبة'], ['neg', 'سالبة'], ['dip', 'ثنائي القطب'], ['same', 'موجبتان'], ['plates', 'لوحان']] }, v => { key = v; upd(); });
const charges = () => { if (key !== 'plates') return SETS[key]; const c = []; for (let x = -5; x <= 5; x += 0.5) { c.push([x, 2.5, 0.25]); c.push([x, -2.5, -0.25]); } return c; };
function field(x, y) { let ex = 0, ey = 0; for (const [cx, cy, q] of charges()) { const dx = x - cx, dy = y - cy, r2 = dx * dx + dy * dy + 1e-6, r3 = r2 * Math.sqrt(r2); ex += q * dx / r3; ey += q * dy / r3; } return [ex, ey]; }
P.drags.push({ x: () => tx, y: () => ty, move: (x, y) => { tx = Math.max(-6.8, Math.min(6.8, x)); ty = Math.max(-4.8, Math.min(4.8, y)); upd(); } });
P.draw = p => {
  const cs = charges();
  const seeds = [];
  if (key === 'plates') { for (let x = -4.5; x <= 4.5; x += 0.75) seeds.push([x, 2.35, 1]); }
  else cs.forEach(([cx, cy, q]) => { const n = 16; for (let i = 0; i < n; i++) { const a = 2 * Math.PI * (i + 0.5) / n; seeds.push([cx + 0.25 * Math.cos(a), cy + 0.25 * Math.sin(a), q > 0 ? 1 : -1]); } });
  seeds.forEach(([x0, y0, dir]) => {
    let x = x0, y = y0; const pts = [[x, y]];
    for (let k = 0; k < 900; k++) { const [ex, ey] = field(x, y); const m = Math.hypot(ex, ey); if (m < 1e-9) break; x += dir * 0.035 * ex / m; y += dir * 0.035 * ey / m; pts.push([x, y]);
      if (Math.abs(x) > 7.5 || Math.abs(y) > 5.5) break; if (cs.some(([cx, cy]) => Math.hypot(x - cx, y - cy) < 0.18) && k > 5) break; }
    p.poly(pts, 'c1', { w: 1.3 });
    const mid = pts[Math.floor(pts.length / 2)], nxt = pts[Math.min(pts.length - 1, Math.floor(pts.length / 2) + 2)];
    if (mid && nxt && pts.length > 6) { const ddx = (nxt[0] - mid[0]) * dir, ddy = (nxt[1] - mid[1]) * dir; p.seg(mid[0] - ddx * 3, mid[1] - ddy * 3, mid[0], mid[1], 'c1', { w: 1.3, arrow: true }); }
  });
  if (key === 'plates') { p.seg(-5.2, 2.5, 5.2, 2.5, 'c2', { w: 6 }); p.seg(-5.2, -2.5, 5.2, -2.5, 'c3', { w: 6 }); }
  else cs.forEach(([cx, cy, q]) => { p.pt(cx, cy, q > 0 ? 'c2' : 'c3', { r: 13 }); p.text(cx, cy, q > 0 ? '+' : '−', 'paper', { align: 'center', bold: true, size: 18 }); });
  const [ex, ey] = field(tx, ty), m = Math.hypot(ex, ey), L = Math.min(2.2, 0.4 + 0.9 * Math.log10(1 + m * 10));
  if (m > 1e-6) p.seg(tx, ty, tx + L * ex / m, ty + L * ey / m, 'c5', { w: 3.5, arrow: true });
  p.pt(tx, ty, 'c5', { r: 7, ring: true });
};
function upd() {
  const [ex, ey] = field(tx, ty), m = Math.hypot(ex, ey);
  const ang = Math.atan2(ey, ex) * 180 / Math.PI;
  let s = '<div>موضع شحنة الاختبار: \\((' + K.fmt(tx, 2) + ', ' + K.fmt(ty, 2) + ')\\)</div><div class="big">\\(E \\approx ' + K.fmt(m * 9, 3) + '\\) <small>(وحدة نسبية)</small></div><div>اتجاه المجال: \\(' + K.fmt(ang, 3) + '^\\circ\\) من المحور الأفقي</div>';
  const v = { one: 'الخطوط تخرج من الشحنة الموجبة في كل الاتجاهات، والمجال يضعف كلما ابتعدت.', neg: 'الخطوط تدخل الشحنة السالبة؛ المتجه الأصفر (القوة على شحنة اختبار موجبة) يشير نحوها.', dip: 'الخطوط تخرج من الموجبة وتنتهي في السالبة، وتكون متقاربة بينهما حيث المجال أقوى.', same: 'الخطوط تتنافر ولا تتقاطع؛ وفي منتصف المسافة يلغي المجالان أحدهما الآخر.', plates: 'بين اللوحين الخطوط متوازية ومتساوية التباعد: المجال منتظم تقريبًا، وخارجهما ضعيف.' }[key];
  s += '<div class="verdict">' + v + ' اسحب النقطة الصفراء.</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
