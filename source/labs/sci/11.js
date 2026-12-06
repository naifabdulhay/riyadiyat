// مختبر: معركة المناعة (اللقاح والذاكرة والمناعة السلبية) وغسل اليدين
const { ctl, out, fig, side } = K.layout(root);
out.setAttribute('aria-live', 'off');
const S = K.svgIn(fig, 480, 400, 'رسم بياني للأجسام المضادة وكمية الفيروس عبر الأيام، ويدان عليهما جراثيم');
const sv = (t, a, p) => K.sv(t, a, p || S);
const DAYS = 60;
let mode = 'imm', day = 0, play = false, ev = [], seen = { sick: 0, protect: 0, passive: 0, wash: 0, compare: 0 }, wash = 0;
sv('rect', { x: 0, y: 0, width: 480, height: 400, fill: '#f6fffb' });
// ---- الرسم البياني
const G1 = sv('g', {});
const GX = 50, GY = 300, GW = 410, GH = 240, gx = d => GX + d / DAYS * GW, gy = v => GY - Math.min(3.6, v) / 3.6 * GH;
sv('rect', { x: 10, y: 20, width: 460, height: 320, rx: 16, fill: '#fff', stroke: '#e7e1f6', 'stroke-width': 1.5 }, G1);
sv('line', { x1: GX, y1: GY, x2: GX + GW, y2: GY, stroke: '#5b5475', 'stroke-width': 1.6 }, G1); sv('line', { x1: GX, y1: GY, x2: GX, y2: GY - GH, stroke: '#5b5475', 'stroke-width': 1.6 }, G1);
for (let d = 0; d <= 60; d += 10) K.stext(G1, gx(d), GY + 16, String(d), { size: 10.5 });
K.stext(G1, GX + GW / 2, GY + 34, 'الأيام', { size: 12 });
const sickLine = sv('line', { x1: GX, x2: GX + GW, y1: gy(1), y2: gy(1), stroke: '#f2716b', 'stroke-dasharray': '5 5', 'stroke-width': 1.4 }, G1);
K.stext(G1, GX + GW - 4, gy(1) - 6, 'حد ظهور الأعراض', { size: 10.5, fill: '#f2716b', anchor: 'end' });
const aLine = sv('polyline', { fill: 'none', stroke: '#8b6ee8', 'stroke-width': 3.5 }, G1), pLine = sv('polyline', { fill: 'none', stroke: '#e5484d', 'stroke-width': 3 }, G1);
const marks = sv('g', {}, G1), nowL = sv('line', { y1: GY - GH, y2: GY, stroke: '#21a383', 'stroke-width': 2 }, G1);
sv('rect', { x: 60, y: 32, width: 14, height: 5, fill: '#8b6ee8' }, G1); K.stext(G1, 80, 38, 'الأجسام المضادة', { size: 11, anchor: 'start' });
sv('rect', { x: 200, y: 32, width: 14, height: 5, fill: '#e5484d' }, G1); K.stext(G1, 220, 38, 'كمية الفيروس', { size: 11, anchor: 'start' });
const face = K.stext(G1, 420, 380, '🙂', { size: 30 }), memL = K.stext(G1, 200, 372, '', { size: 13, bold: true });
// ---- اليدان
const G2 = sv('g', {});
sv('path', { d: 'M150 340 C120 300 110 220 130 160 C140 130 160 130 165 160 L170 100 C172 80 195 80 196 102 L198 90 C200 70 224 70 225 92 L226 100 C228 82 250 82 250 104 L252 130 C256 110 278 112 276 140 L270 230 C266 290 240 330 220 340 Z', fill: '#ffd9c2', stroke: '#2d2552', 'stroke-width': 2.4 }, G2);
const germsG = sv('g', {}, G2); const GP = []; for (let i = 0; i < 40; i++) { const k = (i * 7919) % 997; GP.push(sv('circle', { cx: 140 + (k % 120), cy: 120 + ((k * 31) % 200), r: 5, fill: ['#2fb490', '#f7b538', '#8b6ee8'][i % 3], stroke: '#2d2552', 'stroke-width': 1 }, germsG)); }
const bub = sv('g', {}, G2); for (let i = 0; i < 12; i++) sv('circle', { cx: 120 + (i * 37) % 180, cy: 130 + (i * 53) % 190, r: 6 + (i % 3) * 3, fill: '#ffffff', 'fill-opacity': 0.7, stroke: '#4aa8f0', 'stroke-width': 1.2 }, bub);
const wL = K.stext(G2, 360, 160, '', { size: 34, bold: true }), wL2 = K.stext(G2, 360, 190, 'من الجراثيم باقية', { size: 13 });
// التحكم
K.seg(ctl, { label: 'النشاط', options: [['imm', '🛡️ معركة المناعة'], ['wash', '🧼 غسل اليدين']], value: mode }, v => { mode = v; upd(); });
const row = K.el('div'); row.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap'; ctl.appendChild(row);
const B = (t, f, cls) => { const b = K.el('button', 'btn' + (cls ? ' ' + cls : ''), t); b.type = 'button'; b.addEventListener('click', f); row.appendChild(b); return b; };
B('💉 لقاح', () => addEv('vac'), ''); B('🦠 تعرّضي للفيروس', () => addEv('virus'), 'p'); B('🧴 أجسام مضادة جاهزة', () => addEv('passive'), '');
const row2 = K.el('div'); row2.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap'; ctl.appendChild(row2);
const pb = K.el('button', 'btn', '▶ شغّلي الأيام'), rb = K.el('button', 'btn', '↺ من اليوم الأول'); [pb, rb].forEach(b => { b.type = 'button'; row2.appendChild(b); });
pb.addEventListener('click', () => { play = !play; pb.textContent = play ? '⏸ أوقفي' : '▶ شغّلي الأيام'; });
rb.addEventListener('click', () => { ev = []; day = 0; play = false; pb.textContent = '▶ شغّلي الأيام'; upd(); });
const ws = K.slider(ctl, { label: 'مدة الغسل بالماء والصابون', min: 0, max: 30, step: 1, value: 0, fmt: v => v + ' ثانية' }, v => { wash = v; if (v >= 20) seen.wash = 1; upd(); });
function addEv(type) { if (day >= DAYS - 1) return; ev.push({ t: day, type }); play = true; pb.textContent = '⏸ أوقفي'; upd(); }
// المحاكاة: تُحسب من البداية في كل مرة
function sim() {
  const A = [], P = [], dt = 0.1; let p = 0, mem = false, memAt = Infinity, sick = false, peakP = 0, virusWithMem = false, passiveOnly = false;
  const resp = []; // استجابات
  ev.forEach(e => { if (e.type === 'passive') resp.push({ s: e.t, peak: 2.2, w: 0, decay: true }); });
  let vi = 0; const sorted = ev.slice().sort((a, b) => a.t - b.t);
  for (let t = 0; t <= DAYS + 1e-6; t += dt) {
    sorted.forEach(e => { if (!e.done && t >= e.t) { e.done = true; if (e.type !== 'passive') { const m = t >= memAt; resp.push({ s: t + (m ? 2 : 7), peak: e.type === 'vac' ? (m ? 2.5 : 0.9) : (m ? 3.2 : 1.6), w: m ? 3 : 5 }); if (!m) memAt = Math.min(memAt, t + 9); if (e.type === 'virus') { p = Math.max(p, 0.05); if (m) virusWithMem = true; } } } });
    let a = 0; resp.forEach(r => { if (r.decay) { if (t >= r.s) a += r.peak * Math.exp(-(t - r.s) / 6); } else { const up = r.peak / (1 + Math.exp(-(t - (r.s + r.w / 2)) * 4 / r.w)); a += t < r.s + 2 * r.w ? up : up * Math.exp(-(t - r.s - 2 * r.w) / 12); } });
    if (p > 0) { p += (0.55 * p - 1.6 * a * p) * dt; if (p < 0.002) p = 0; p = Math.min(p, 3.5); }
    A.push(a); P.push(p);
    if (t <= day) { peakP = Math.max(peakP, p); if (p > 1) sick = true; }
  }
  sorted.forEach(e => delete e.done);
  return { A, P, sick, peakP, mem: day >= memAt, virusWithMem, dt };
}
const M = K.mission(side, [
  { t: 'تعرّضي للفيروس دون لقاح، وراقبي ظهور الأعراض', ok: s => s.sick },
  { t: 'خذي اللقاح، ثم تعرّضي للفيروس بعد أسبوعين أو أكثر', ok: s => s.protect },
  { t: 'جرّبي الأجسام المضادة الجاهزة ولاحظي أنها مؤقتة', ok: s => s.passive },
  { t: 'اغسلي يديكِ 20 ثانية على الأقل', ok: s => s.wash }
]);
K.loop(fig, (dt) => { if (mode !== 'imm' || !play) return; day = Math.min(DAYS, day + dt * 4); if (day >= DAYS) { play = false; pb.textContent = '▶ شغّلي الأيام'; } upd(); });
let lastOut = 0;
function upd() {
  const I = mode === 'imm';
  G1.style.display = I ? '' : 'none'; G2.style.display = I ? 'none' : '';
  [row, row2].forEach(e => e.style.display = I ? 'flex' : 'none'); ws.el.style.display = I ? 'none' : '';
  if (I) {
    const r = sim(), n = Math.floor(day / r.dt) + 1;
    aLine.setAttribute('points', r.A.slice(0, n).map((v, i) => gx(i * r.dt).toFixed(1) + ',' + gy(v).toFixed(1)).join(' '));
    pLine.setAttribute('points', r.P.slice(0, n).map((v, i) => gx(i * r.dt).toFixed(1) + ',' + gy(v).toFixed(1)).join(' '));
    nowL.setAttribute('x1', gx(day)); nowL.setAttribute('x2', gx(day));
    marks.innerHTML = ''; ev.forEach(e => K.stext(marks, gx(e.t), GY - GH - 4, e.type === 'vac' ? '💉' : e.type === 'virus' ? '🦠' : '🧴', { size: 18 }));
    const pNow = r.P[Math.min(r.P.length - 1, n - 1)] || 0, aNow = r.A[Math.min(r.A.length - 1, n - 1)] || 0;
    face.set(pNow > 1 ? '🤒' : pNow > 0.3 ? '😐' : '🙂'); memL.set(r.mem ? '🧠 خلايا ذاكرة جاهزة' : '');
    if (r.sick && !ev.some(e => e.type === 'vac' && e.t < (ev.find(x => x.type === 'virus') || {}).t)) seen.sick = 1;
    const vac = ev.find(e => e.type === 'vac'), vir = ev.find(e => e.type === 'virus' && vac && e.t >= vac.t + 14);
    if (vir && day > vir.t + 12 && !r.sick) seen.protect = 1;
    const pas = ev.find(e => e.type === 'passive'); if (pas && day > pas.t + 20 && aNow < 0.2 && !ev.some(e => e.type !== 'passive')) seen.passive = 1;
    const now = performance.now(); if (now - lastOut > 150 || !play) { lastOut = now;
      out.innerHTML = '<div class="big">اليوم ' + Math.floor(day) + '</div><div>الأجسام المضادة: ' + K.fmt(aNow, 2) + ' · الفيروس: ' + K.fmt(pNow, 2) + '</div><div class="verdict">' +
        (pNow > 1 ? 'تكاثر الفيروس فظهرت الأعراض، والجسم يصنع أجسامًا مضادة لأول مرة ببطء.' : r.virusWithMem && pNow > 0 ? 'خلايا الذاكرة تعرّفت إلى الفيروس، فجاءت الاستجابة سريعة وقوية قبل ظهور الأعراض.' : pas && !ev.some(e => e.type !== 'passive') ? 'الأجسام الجاهزة تحمي فورًا لكنها تتناقص، ولا تترك ذاكرة.' : ev.length ? 'راقبي المنحنيين، ثم جرّبي حدثًا آخر.' : 'اختاري حدثًا: لقاح، أو تعرّض للفيروس، أو أجسام جاهزة.') + '</div>'; }
  } else {
    const left = Math.round(100 * Math.exp(-wash / 6));
    GP.forEach((c, i) => c.style.display = i < Math.round(left * 0.4) ? '' : 'none'); bub.style.display = wash > 0 ? '' : 'none';
    wL.set(left + '٪');
    out.innerHTML = '<div class="big">بعد ' + wash + ' ثانية من الغسل</div><div class="verdict">' + (wash >= 20 ? 'ممتاز! الغسل 20 ثانية بالصابون يزيل معظم الجراثيم من اليدين.' : wash > 0 ? 'استمري؛ الغسل السريع لا يكفي، فالصابون يحتاج إلى وقت وفرك بين الأصابع.' : 'يدان بعد اللعب في الخارج: حرّكي الشريط لتغسليهما.') + '</div>';
  }
  M.check(seen);
}
upd();
