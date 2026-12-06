// مختبر: تجربة النبتة العادلة (متغير مستقل واحد، وثوابت، وضابط، وتكرار)
const { ctl, out, fig, side } = K.layout(root);
const S = K.svgIn(fig, 480, 400, 'أربعة أصص في تجربة على النبات');
const sv = (t, a, p) => K.sv(t, a, p || S);
const VAR = {
  w: { name: 'الماء اليومي', vals: ['0 مل', '50 مل', '100 مل', '250 مل'], f: [0.05, 0.6, 1, 0.55], std: 2 },
  l: { name: 'الضوء', vals: ['شمس', 'ظل'], f: [1, 0.45], std: 0 },
  s: { name: 'التربة', vals: ['خصبة', 'طينية', 'رملية'], f: [1, 0.7, 0.55], std: 0 }
};
const KEYS = ['w', 'l', 's'];
const pots = [0, 1, 2, 3].map(() => ({ w: 2, l: 0, s: 0 }));
let runs = [], day = 0, growing = false, concl = -1, lastSig = '';
// الرف والخلفية
sv('rect', { x: 0, y: 0, width: 480, height: 400, fill: '#f3fbff' });
sv('rect', { x: 20, y: 318, width: 440, height: 14, rx: 7, fill: '#e2b98f', stroke: '#2d2552', 'stroke-width': 2 });
const P = [0, 1, 2, 3].map(i => {
  const x = 80 + (3 - i) * 107, g = sv('g', {});
  const shade = sv('rect', { x: x - 50, y: 20, width: 100, height: 298, rx: 14, fill: '#5b5bd6', opacity: 0 }, g);
  const sunI = sv('g', { class: 'a-spin' }, g); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; sv('line', { x1: x + 28 * Math.cos(a), y1: 44 + 28 * Math.sin(a), x2: x + 36 * Math.cos(a), y2: 44 + 36 * Math.sin(a), stroke: '#f7b538', 'stroke-width': 4, 'stroke-linecap': 'round' }, sunI); }
  const sunC = sv('circle', { cx: x, cy: 44, r: 20, fill: '#f7b538', stroke: '#2d2552', 'stroke-width': 2 }, g);
  const stem = sv('path', { d: '', stroke: '#58bd6a', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, g);
  const leaves = sv('g', {}, g);
  sv('path', { d: `M${x - 30} 262 L${x + 30} 262 L${x + 22} 318 L${x - 22} 318 Z`, fill: '#f2716b', stroke: '#2d2552', 'stroke-width': 2 }, g);
  const soil = sv('rect', { x: x - 34, y: 254, width: 68, height: 12, rx: 4, fill: '#7a4a2a', stroke: '#2d2552', 'stroke-width': 2 }, g);
  const hl = K.stext(g, x, 150, '', { size: 14, bold: true });
  K.stext(g, x, 354, ['أ', 'ب', 'ج', 'د'][i], { size: 16, bold: true });
  const lab = K.stext(g, x, 372, '', { size: 12, bold: true }), lab2 = K.stext(g, x, 388, '', { size: 10.5, fill: '#5d5675' });
  const ctag = K.stext(g, x, 296, '', { size: 12.5, bold: true, fill: '#ffffff' });
  return { x, shade, sunI, sunC, stem, leaves, soil, hl, lab, lab2, ctag, h: 2 };
});
// لوحة الإعداد: جدول أزرار
const grid = K.el('div', 'pgrid');
grid.innerHTML = '<div class="pg-h"></div>' + ['أ', 'ب', 'ج', 'د'].map(n => '<div class="pg-h">' + n + '</div>').join('');
KEYS.forEach(k => {
  grid.insertAdjacentHTML('beforeend', '<div class="pg-r">' + VAR[k].name + '</div>');
  pots.forEach((p, i) => { const b = K.el('button', 'pg-b'); b.type = 'button'; b.dataset.k = k; b.dataset.i = i; b.addEventListener('click', () => { if (growing) return; p[k] = (p[k] + 1) % VAR[k].vals.length; runs = []; day = 0; concl = -1; upd(); }); grid.appendChild(b); });
});
const note = K.el('p', null, 'اضغطي على أي خانة لتغيير قيمتها.'); note.style.cssText = 'margin:0;font-size:13.5px;color:var(--mute)';
ctl.appendChild(note); ctl.appendChild(grid);
const runB = K.el('button', 'btn p', '▶ شغّلي التجربة 14 يومًا'); runB.type = 'button'; ctl.appendChild(runB);
const cbox = K.el('div', 'concl'); ctl.appendChild(cbox);
const st = document.createElement('style'); st.textContent = '.pgrid{display:grid;grid-template-columns:auto repeat(4,1fr);gap:5px;align-items:center}.pg-h{text-align:center;font-weight:700;font-family:Readex,sans-serif}.pg-r{font-size:13px;color:var(--mute)}.pg-b{border:1.5px solid var(--line);background:var(--paper);border-radius:10px;padding:6px 2px;font-size:13px;min-height:40px;color:var(--ink)}.pg-b.diff{border-color:var(--coral);background:var(--coral-soft)}.concl{display:grid;gap:6px}.concl button{text-align:start;border:1.5px solid var(--line);background:var(--paper);border-radius:12px;padding:8px 10px;font-size:14px;color:var(--ink)}.concl button.ok{border-color:var(--mint);background:var(--mint-soft)}.concl button.no{border-color:var(--coral);background:var(--coral-soft)}';
root.appendChild(st);
function diffKeys() { return KEYS.filter(k => new Set(pots.map(p => p[k])).size > 1); }
function isStd(p) { return KEYS.every(k => p[k] === VAR[k].std); }
function sig() { return JSON.stringify(pots); }
function target(p, noise) { return 3 + 15 * VAR.w.f[p.w] * VAR.l.f[p.l] * VAR.s.f[p.s] + noise; }
function draw() {
  P.forEach((q, i) => {
    const p = pots[i], h = q.h, x = q.x, top = 254 - h * 7.5;
    q.shade.setAttribute('opacity', p.l ? 0.16 : 0); q.sunI.style.display = p.l ? 'none' : ''; q.sunC.setAttribute('fill', p.l ? '#c9c4e6' : '#f7b538');
    q.soil.setAttribute('fill', ['#6b4226', '#b5734a', '#e2c18f'][p.s]);
    q.stem.setAttribute('d', `M${x} 254 Q${x - 6} ${(254 + top) / 2} ${x} ${top}`);
    q.stem.setAttribute('stroke', p.w === 0 && day > 5 ? '#c9b458' : '#58bd6a');
    q.leaves.innerHTML = '';
    const n = Math.max(1, Math.floor(h / 3)), col = p.w === 0 && day > 5 ? '#d8c36a' : '#58bd6a';
    for (let k = 0; k < n; k++) { const yy = 254 - (k + 1) * (254 - top) / (n + 0.5), sd = k % 2 ? 1 : -1, lw = 13; sv('path', { d: `M${x} ${yy} q${sd * lw * .5} ${-lw * .9} ${sd * lw * 1.3} ${-lw * .4} q${-sd * lw * .7} ${lw * .6} ${-sd * lw * 1.3} ${lw * .4}Z`, fill: col, stroke: '#2d2552', 'stroke-width': 1.5 }, q.leaves); }
    if (h > 2.2) sv('circle', { cx: x, cy: top - 4, r: 6, fill: '#ff8fb8', stroke: '#2d2552', 'stroke-width': 1.5 }, q.leaves);
    q.hl.set(day ? K.fmt(h, 2) + ' سم' : ''); q.hl.setAttribute('y', Math.max(92, top - 16));
    q.lab.set('💧 ' + VAR.w.vals[p.w]); q.lab2.set(VAR.l.vals[p.l] + ' · ' + VAR.s.vals[p.s]);
    q.ctag.set(isStd(p) && diffKeys().length === 1 ? 'الضابط' : '');
  });
  $$('.pg-b', grid).forEach(b => { const k = b.dataset.k, i = +b.dataset.i; b.textContent = VAR[k].vals[pots[i][k]]; b.classList.toggle('diff', diffKeys().indexOf(k) >= 0); });
}
const $$ = (s, r) => Array.from(r.querySelectorAll(s));
function run() {
  const dk = diffKeys(); if (growing) return;
  if (dk.length !== 1) { upd(dk.length ? 'التجربة غير عادلة: غيّرتِ ' + dk.map(k => VAR[k].name).join(' و') + ' معًا، فلن تعرفي أيهما سبّب الفرق.' : 'كل الأصص متماثلة! غيّري عاملًا واحدًا لتختبري أثره.'); return; }
  const noise = pots.map(() => (Math.random() - 0.5) * 1.4), tg = pots.map((p, i) => target(p, noise[i]));
  growing = true; day = 0; P.forEach(q => q.h = 2); const t0 = performance.now();
  (function fr(t) { const k = Math.min(1, (t - t0) / 2600); day = Math.round(14 * k); P.forEach((q, i) => q.h = 2 + (tg[i] - 2) * k); draw(); upd(); if (k < 1) requestAnimationFrame(fr); else { growing = false; if (sig() !== lastSig) runs = []; lastSig = sig(); runs.push({ key: dk[0], h: tg.slice() }); upd(); } })(t0);
}
runB.addEventListener('click', run);
const CON = {
  w: ['النبتة تحتاج إلى كمية معتدلة من الماء؛ فقلة الماء الشديدة وكثرته الزائدة تضعفان نموها في ظروف التجربة.', 'كلما زاد الماء زاد نمو النبتة دائمًا.', 'كمية الماء لا تؤثر في نمو النبتة.'],
  l: ['النبتة التي في الشمس نمت أكثر من التي في الظل؛ فالضوء يساعد على نموها في ظروف التجربة.', 'الظل أفضل للنبتة من الشمس.', 'الضوء لا يؤثر في النمو.'],
  s: ['نوع التربة يؤثر في النمو، والتربة الخصبة أعطت أفضل نمو في ظروف التجربة.', 'كل أنواع التربة متساوية في أثرها.', 'التربة الرملية أفضل الأنواع للنمو.']
};
const M = K.mission(side, [
  { t: 'غيّري عاملًا واحدًا فقط بين الأصص (تجربة عادلة)', ok: s => s.fair },
  { t: 'اجعلي أحد الأصص ضابطًا برعاية معتادة (100 مل، شمس، تربة خصبة)', ok: s => s.fair && s.ctrl },
  { t: 'شغّلي التجربة وسجّلي أطوال النبتات', ok: s => s.runs >= 1 },
  { t: 'كرّري التجربة نفسها مرة ثانية للتأكد', ok: s => s.runs >= 2 },
  { t: 'اختاري الاستنتاج الذي تدعمه بياناتكِ', ok: s => s.concl }
]);
function upd(msg) {
  draw();
  const dk = diffKeys(), fair = dk.length === 1, ctrl = pots.some(isStd);
  let s = '<div class="big">' + (growing ? 'اليوم ' + day + ' من 14' : fair ? 'المتغير المستقل: ' + VAR[dk[0]].name : dk.length ? '⚠️ أكثر من متغير يتغير' : 'لم تغيّري شيئًا بعد') + '</div>';
  if (fair) s += '<div>المتغير التابع: طول النبتة · الثوابت: ' + KEYS.filter(k => k !== dk[0]).map(k => VAR[k].name).join(' و') + '</div>';
  if (runs.length) s += '<table class="t" style="margin-top:8px;font-size:13.5px"><tr><th>المحاولة</th><th>أ</th><th>ب</th><th>ج</th><th>د</th></tr>' + runs.map((r, j) => '<tr><td>' + (j + 1) + '</td>' + r.h.map(v => '<td>' + K.fmt(v, 2) + '</td>').join('') + '</tr>').join('') + '</table>';
  s += '<div class="verdict">' + (msg || (fair ? (runs.length ? (runs.length > 1 ? 'تقاربت نتائج المحاولتين، فزادت ثقتكِ بالنتيجة. اختاري الاستنتاج المناسب.' : 'لاحظي الفروق في الأطوال. كرّري التجربة لتتأكدي.') : 'تصميم عادل! ' + (ctrl ? 'ومعكِ أصيص ضابط للمقارنة.' : 'أضيفي أصيصًا ضابطًا للمقارنة.')) : 'في التجربة العادلة يتغير عامل واحد فقط، والخانات الحمراء هي العوامل المتغيرة.')) + '</div>';
  out.innerHTML = s;
  if (runs.length && fair && !growing) {
    if (!cbox.dataset.k || cbox.dataset.k !== dk[0]) {
      cbox.dataset.k = dk[0]; cbox.innerHTML = '<b style="font-size:14.5px">ما استنتاجكِ؟</b>';
      const ord = [2, 0, 1]; ord.forEach(j => { const b = K.el('button', null, CON[dk[0]][j]); b.type = 'button'; b.addEventListener('click', () => { $$('button', cbox).forEach(x => x.className = ''); b.className = j === 0 ? 'ok' : 'no'; concl = j; upd(j === 0 ? 'استنتاج تدعمه البيانات، ولم تعمّميه على غير ظروف التجربة. أحسنتِ!' : 'راجعي جدول البيانات: هل تدعم الأرقام هذه العبارة؟'); }); cbox.appendChild(b); });
    }
  } else if (!growing) { cbox.innerHTML = ''; cbox.dataset.k = ''; }
  M.check({ fair, ctrl, runs: fair ? runs.length : 0, concl: concl === 0 });
}
upd();
