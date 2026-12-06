const { ctl, out, fig } = K.layout(root);
const Q = { u: [2, 'u'], d: [-1, 'd'], s: [-1, 's'], ub: [-2, 'ū'], db: [1, 'd̄'], sb: [1, 's̄'] }; // الشحنة بوحدة e/3
const BAR = { uud: 'البروتون p', udd: 'النيوترون n', uuu: 'باريون دلتا Δ⁺⁺', ddd: 'باريون دلتا Δ⁻', uds: 'لامدا Λ⁰ (أو سيجما Σ⁰)', uus: 'سيجما Σ⁺', dds: 'سيجما Σ⁻', uss: 'كسي Ξ⁰', dss: 'كسي Ξ⁻', sss: 'أوميجا Ω⁻' };
const MES = { 'u|db': 'البيون الموجب π⁺', 'd|ub': 'البيون السالب π⁻', 'u|ub': 'البيون المتعادل π⁰', 'd|db': 'البيون المتعادل π⁰', 'u|sb': 'الكاون الموجب K⁺', 's|ub': 'الكاون السالب K⁻', 'd|sb': 'الكاون المتعادل K⁰', 's|db': 'الكاون المضاد K̄⁰', 's|sb': 'ميزون فاي φ' };
let kind = 'bar', q = ['u', 'u', 'd'], m = ['u', 'db'];
const P = new K.Plot(fig, { xmin: -5, xmax: 5, ymin: -4.2, ymax: 4.2, bare: true, equal: true });
const gb = K.el('div', 'grp'), gm = K.el('div', 'grp');
K.seg(ctl, { label: 'النوع', value: kind, options: [['bar', 'باريون (3 كواركات)'], ['mes', 'ميزون (كوارك + مضاد)']] }, a => { kind = a; gb.hidden = a !== 'bar'; gm.hidden = a !== 'mes'; upd(); });
ctl.appendChild(gb); ctl.appendChild(gm); gm.hidden = true;
const qo = [['u', 'u — علوي (+2/3)'], ['d', 'd — سفلي (−1/3)'], ['s', 's — غريب (−1/3)']];
const ao = [['ub', 'ū — علوي مضاد (−2/3)'], ['db', 'd̄ — سفلي مضاد (+1/3)'], ['sb', 's̄ — غريب مضاد (+1/3)']];
[0, 1, 2].forEach(i => K.select(gb, { label: 'الكوارك ' + (i + 1), value: q[i], options: qo }, a => { q[i] = a; upd(); }));
K.select(gm, { label: 'الكوارك', value: m[0], options: qo }, a => { m[0] = a; upd(); });
K.select(gm, { label: 'الكوارك المضاد', value: m[1], options: ao }, a => { m[1] = a; upd(); });
const COLS = ['c2', 'c4', 'c3'];
P.draw = p => {
  const list = kind === 'bar' ? q : m, n = list.length;
  p.param(t => 3.4 * Math.cos(t), t => 3.4 * Math.sin(t), 0, 2 * Math.PI, 'mute', { w: 2, fill: 'mute', alpha: 0.12 });
  const pos = n === 3 ? [[0, 1.6], [-1.5, -1], [1.5, -1]] : [[-1.4, 0], [1.4, 0]];
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const g = p.g; g.save(); g.strokeStyle = K.color('c5'); g.lineWidth = 2; g.setLineDash([2, 5]); g.beginPath(); g.moveTo(p.X(pos[i][0]), p.Y(pos[i][1])); g.lineTo(p.X(pos[j][0]), p.Y(pos[j][1])); g.stroke(); g.restore(); }
  list.forEach((k, i) => { p.pt(pos[i][0], pos[i][1], n === 3 ? COLS[i] : (i ? 'c1' : 'c2'), { r: 26 }); p.text(pos[i][0], pos[i][1], Q[k][1], 'paper', { align: 'center', size: 20, bold: true }); });
  p.text(0, -3.9, 'الخطوط المنقطة: غلوونات تربط الكواركات', 'c5', { align: 'center', size: 11 });
};
function upd() {
  const list = kind === 'bar' ? q : m, ch = list.reduce((a, k) => a + Q[k][0], 0);
  const key = kind === 'bar' ? list.slice().sort((a, b) => 'uds'.indexOf(a) - 'uds'.indexOf(b)).join('') : list.join('|');
  const name = (kind === 'bar' ? BAR : MES)[key];
  const frac = list.map(k => (Q[k][0] > 0 ? '+' : '-') + '\\tfrac{' + Math.abs(Q[k][0]) + '}{3}').join(' ');
  let s = '<div>\\(Q = ' + frac.replace(/^\+/, '') + ' = ' + (ch / 3 > 0 ? '+' : '') + (ch / 3) + 'e\\)</div>';
  s += '<div class="big">' + (name || 'تركيب غير مدرج هنا') + '</div>';
  s += '<div class="verdict">' + (kind === 'bar' ? 'الباريونات ثلاثة كواركات شحنتها الكلية عدد صحيح دائمًا. البروتون uud والنيوترون udd؛ وتحول d إلى u هو ما يحدث في تحلل بيتا.' : 'الميزون كوارك وكوارك مضاد، وشحنته الكلية عدد صحيح أيضًا. البيونات تنقل جزءًا من القوة النووية بين النيوكليونات.') + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
