const { ctl, out, fig } = K.layout(root);
const PF = {
  id: { tex: 'x', f: x => x, name: 'المحايدة' },
  sq: { tex: 'x^2', f: x => x * x, name: 'التربيعية' },
  cu: { tex: 'x^3', f: x => x * x * x, name: 'التكعيبية' },
  rt: { tex: '\\sqrt{x}', f: x => x >= 0 ? Math.sqrt(x) : NaN, name: 'الجذر التربيعي' },
  rc: { tex: '\\tfrac{1}{x}', f: x => Math.abs(x) < 1e-9 ? NaN : 1 / x, name: 'المقلوب' },
  ab: { tex: '|x|', f: x => Math.abs(x), name: 'القيمة المطلقة' },
  gi: { tex: '[\\![x]\\!]', f: x => Math.floor(x + 1e-12), name: 'أكبر عدد صحيح', step: true }
};
let key = 'sq', a = 1, b = 1, h = 0, k = 0, absOut = false, absIn = false;
const P = new K.Plot(fig, { xmin: -8, xmax: 8, ymin: -8, ymax: 8, equal: true });
K.seg(ctl, { label: 'الدالة الأم \\(f(x)\\)', value: key, options: Object.keys(PF).map(q => [q, '\\(' + PF[q].tex + '\\)']) }, v => { key = v; upd(); });
K.slider(ctl, { label: 'التمدد الرأسي والانعكاس \\(a\\)', min: -3, max: 3, step: 0.5, value: a }, v => { a = v; upd(); });
K.seg(ctl, { label: 'التمدد الأفقي والانعكاس \\(b\\)', value: '1', options: [['-2', '-2'], ['-1', '-1'], ['-0.5', '-0.5'], ['0.5', '0.5'], ['1', '1'], ['2', '2'], ['3', '3']] }, v => { b = +v; upd(); });
K.slider(ctl, { label: 'الانسحاب الأفقي \\(h\\)', min: -5, max: 5, step: 0.5, value: h }, v => { h = v; upd(); });
K.slider(ctl, { label: 'الانسحاب الرأسي \\(k\\)', min: -5, max: 5, step: 0.5, value: k }, v => { k = v; upd(); });
K.check(ctl, 'طبّق \\(|g(x)|\\)', false, v => { absOut = v; upd(); });
K.check(ctl, 'طبّق \\(g(|x|)\\)', false, v => { absIn = v; upd(); });
const base = () => PF[key].f;
function g(x) { if (absIn) x = Math.abs(x); let y = a * base()(b * (x - h)) + k; if (absOut) y = Math.abs(y); return y; }
const n = v => K.fmt(v, 2);
function gTex() {
  const f = PF[key].tex; let inner = (b === 1 ? '' : b === -1 ? '-' : n(b)) + (h === 0 ? 'x' : '(x ' + (h > 0 ? '- ' + n(h) : '+ ' + n(-h)) + ')');
  if (absIn) inner = inner.replace(/x/, '|x|');
  let core;
  const wrap = (inner === 'x' || inner === '|x|') ? inner : '\\left(' + inner + '\\right)';
  if (key === 'id') core = inner; else if (key === 'sq') core = wrap + '^2'; else if (key === 'cu') core = wrap + '^3';
  else if (key === 'rt') core = '\\sqrt{' + inner + '}'; else if (key === 'rc') core = '\\dfrac{1}{' + inner + '}'; else if (key === 'ab') core = '\\left|' + inner + '\\right|'; else core = '[\\![' + inner + ']\\!]';
  let s = (a === 1 ? '' : a === -1 ? '-' : n(a)) + core + (k === 0 ? '' : k > 0 ? ' + ' + n(k) : ' - ' + n(-k));
  if (a === 0) s = n(k);
  void f; return 'g(x) = ' + (absOut ? '\\left|' + s + '\\right|' : s);
}
P.draw = p => {
  const jm = PF[key].step ? 0.2 : null;
  p.fn(base(), 'mute', { w: 2, dash: [6, 6], jump: jm });
  p.fn(g, 'c2', { w: 3.2, jump: PF[key].step ? Math.max(0.2, Math.abs(a) * 0.5) : null });
  if (key === 'rc' && !absIn) { const xa = h; p.vline(xa, 'c2', { dash: [3, 5], w: 1.2 }); p.hline(absOut ? Math.abs(k) : k, 'c2', { dash: [3, 5], w: 1.2 }); }
  if ((key === 'sq' || key === 'ab') && !absIn && !absOut) p.pt(h, k, 'c2', { r: 6, label: '(' + n(h) + ', ' + n(k) + ')' });
};
function upd() {
  K.legend(P, [['mute', 'f(x) = ' + PF[key].tex], ['c2', 'g(x)']]);
  const L = [];
  if (b < 0) L.push('انعكاس حول المحور \\(y\\) (لأن \\(b < 0\\)).');
  if (Math.abs(b) > 1) L.push('تضييق أفقي بمعامل \\(\\tfrac{1}{' + n(Math.abs(b)) + '}\\).'); else if (Math.abs(b) < 1) L.push('توسيع أفقي بمعامل \\(' + n(1 / Math.abs(b)) + '\\).');
  if (a === 0) L.push('\\(a = 0\\): تختفي الدالة الأم ويبقى مستقيم أفقي!');
  else { if (a < 0) L.push('انعكاس حول المحور \\(x\\) (لأن \\(a < 0\\)).'); if (Math.abs(a) > 1) L.push('توسيع رأسي بمعامل \\(' + n(Math.abs(a)) + '\\).'); else if (Math.abs(a) < 1) L.push('تضييق رأسي بمعامل \\(' + n(Math.abs(a)) + '\\).'); }
  if (h > 0) L.push('انسحاب ' + n(h) + ' وحدة لليمين.'); if (h < 0) L.push('انسحاب ' + n(-h) + ' وحدة لليسار.');
  if (k > 0) L.push('انسحاب ' + n(k) + ' وحدة للأعلى.'); if (k < 0) L.push('انسحاب ' + n(-k) + ' وحدة للأسفل.');
  if (absOut) L.push('\\(|g(x)|\\): الأجزاء تحت المحور \\(x\\) تنعكس إلى أعلاه.');
  if (absIn) L.push('\\(g(|x|)\\): الجزء الأيمن ينعكس ليحلّ محلّ الجزء الأيسر.');
  let hh = '<h4>الدالة الأم: ' + PF[key].name + '</h4><div class="big" style="font-size:19px">\\(' + gTex() + '\\)</div>';
  hh += '<h4 style="margin-top:8px">التحويلات بالترتيب</h4>' + (L.length ? '<ol style="margin:0;padding-inline-start:1.2em">' + L.map(x => '<li>' + x + '</li>').join('') + '</ol>' : '<div>لا تحويلات: \\(g = f\\).</div>');
  out.innerHTML = hh; K.math(out); P.render();
}
upd();
