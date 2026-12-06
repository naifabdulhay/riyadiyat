"""اختبار آلي: أخطاء الكونسول، تشغيل الأنشطة، صحة تقييم كل سؤال (صحيح/خطأ)، ولقطات شاشة."""
import os, sys, json, glob
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/opt/pw-browsers')
from playwright.sync_api import sync_playwright

DIST = os.path.abspath(os.path.join(os.path.dirname(__file__), 'dist'))
SHOTS = os.path.abspath(os.path.join(os.path.dirname(__file__), 'shots'))
os.makedirs(SHOTS, exist_ok=True)
only = sys.argv[1:]
pages = sorted(glob.glob(os.path.join(DIST, '*.html')) + glob.glob(os.path.join(DIST, '*', '*.html')) + glob.glob(os.path.join(DIST, '*', '*', '*.html')))
rel = lambda p: os.path.relpath(p, DIST)[:-5]
if only:
    pages = [p for p in pages if any(rel(p).startswith(o) for o in only)]

JS_TEST = r'''
async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const res = []; const Q = window.QUIZ || [];
  const boxes = Array.from(document.querySelectorAll('#quiz-root .q'));
  for (let i = 0; i < Q.length; i++) {
    const q = Q[i], b = boxes[i]; const r = { i, t: q.t };
    try {
      if (q.t === 'mcq' || q.t === 'tf') {
        const opts = b._optByK; const ans = q.t === 'tf' ? (q.a ? 0 : 1) : q.a;
        const wrong = (ans + 1) % opts.length; r.pos = Array.from(b.querySelectorAll('.opt')).indexOf(opts[ans]);
        opts[wrong].click(); b.querySelector('.area .btn.p').click(); await sleep(5);
        r.wrongFlag = b.querySelector('.fb').classList.contains('bad');
        r.hasHint = !!b.querySelector('.fb .btns button');
        b.querySelector('.fb .btns .btn.p').click();
        opts[ans].click(); b.querySelector('.area .btn.p').click(); await sleep(5);
        r.ok = b.querySelector('.fb').classList.contains('ok');
      } else if (q.t === 'order') {
        b.querySelector('.area .btn.p').click(); await sleep(5);
        r.wrongFlag = b.querySelector('.fb').classList.contains('bad');
        r.hasHint = !!b.querySelector('.fb .btns button');
        b._setOrder(q.items.map((_, k) => k)); b.querySelector('.area .btn.p').click(); await sleep(5);
        r.ok = b.querySelector('.fb').classList.contains('ok');
      } else if (['multi', 'match', 'fill', 'classify', 'point', 'error'].includes(q.t)) {
        const chk = () => b.querySelector('.area .btns .btn.p').click();
        const good = (bb) => { if (!bb.o) return bb.acc ? bb.acc[0] : bb.fx ? bb.fx : bb.set ? bb.set.join(', ') : String(bb.num); return String(bb.a); };
        if (q.t === 'multi') { const w = q.o.findIndex((_, k) => !q.a.includes(k)); b._optByK[w].click(); chk(); await sleep(5); r.wrongFlag = b.querySelector('.fb').classList.contains('bad'); r.hasHint = !!b.querySelector('.fb .btns button'); b.querySelector('.fb .btns .btn.p').click(); b._optByK[w].click(); q.a.forEach(k => b._optByK[k].click()); }
        if (q.t === 'match') { const ans = q.a || q.l.map((_, i) => i); b._match(ans.map(() => ans[0])); chk(); await sleep(5); r.wrongFlag = b.querySelector('.fb').classList.contains('bad'); r.hasHint = !!b.querySelector('.fb .btns button'); b.querySelector('.fb .btns .btn.p').click(); b._match(ans); }
        if (q.t === 'fill') { b._fill(q.b.map(bb => bb.o ? String((bb.a + 1) % bb.o.length) : '987654')); chk(); await sleep(5); r.wrongFlag = b.querySelector('.fb').classList.contains('bad'); r.hasHint = !!b.querySelector('.fb .btns button'); b.querySelector('.fb .btns .btn.p').click(); b._fill(q.b.map(good)); }
        if (q.t === 'classify') { b._classify(q.items.map(it => (it[1] + 1) % q.c.length)); chk(); await sleep(5); r.wrongFlag = b.querySelector('.fb').classList.contains('bad'); r.hasHint = !!b.querySelector('.fb .btns button'); b.querySelector('.fb .btns .btn.p').click(); b._classify(q.items.map(it => it[1])); }
        if (q.t === 'point') { b._place(q.target[0] + 2.5, q.target[1] - 2.5); chk(); await sleep(5); r.wrongFlag = b.querySelector('.fb').classList.contains('bad'); r.hasHint = !!b.querySelector('.fb .btns button'); b.querySelector('.fb .btns .btn.p').click(); b._place(q.target[0], q.target[1]); }
        if (q.t === 'error') { b._optByK[(q.bad + 1) % q.steps.length].click(); chk(); await sleep(5); r.wrongFlag = b.querySelector('.fb').classList.contains('bad'); r.hasHint = !!b.querySelector('.fb .btns button'); b.querySelector('.fb .btns .btn.p').click(); b._optByK[q.bad].click(); }
        chk(); await sleep(5); r.ok = b.querySelector('.fb').classList.contains('ok');
      } else {
        const inp = b.querySelector('input'); const btn = b.querySelector('.ain .btn');
        inp.value = '987654'; btn.click(); await sleep(5);
        r.wrongFlag = b.querySelector('.fb').classList.contains('bad');
        r.hasHint = !!b.querySelector('.fb .btns button');
        b.querySelector('.fb .btns .btn.p').click();
        let good = q.acc ? q.acc[0] : q.fx ? q.fx : q.set ? q.set.join(', ') : String(q.num);
        inp.value = good; btn.click(); await sleep(5);
        r.ok = b.querySelector('.fb').classList.contains('ok'); r.input = good;
      }
    } catch (e) { r.err = String(e); }
    res.push(r);
  }
  // الأسئلة داخل الشرح: الإجابة الصحيحة تُقبل
  const inlBoxes = Array.from(document.querySelectorAll('.q.inline'));
  const inl = inlBoxes.length; let inlOk = 0;
  for (const b of inlBoxes) { const q = b._q;
    if (q.t === 'mcq' || q.t === 'tf') { const ans = q.t === 'tf' ? (q.a ? 0 : 1) : q.a; b._optByK[ans].click(); b.querySelector('.area .btn.p').click(); }
    else if (q.t === 'multi') { q.a.forEach(k => b._optByK[k].click()); b.querySelector('.area .btns .btn.p').click(); }
    else if (q.t === 'match') { b._match(q.a || q.l.map((_, i) => i)); b.querySelector('.area .btns .btn.p').click(); }
    else if (q.t === 'fill') { b._fill(q.b.map(bb => bb.o ? String(bb.a) : bb.acc ? bb.acc[0] : bb.fx ? bb.fx : String(bb.num))); b.querySelector('.area .btns .btn.p').click(); }
    else if (q.t === 'classify') { b._classify(q.items.map(it => it[1])); b.querySelector('.area .btns .btn.p').click(); }
    else if (q.t === 'point') { b._place(q.target[0], q.target[1]); b.querySelector('.area .btns .btn.p').click(); }
    else if (q.t === 'error') { b._optByK[q.bad].click(); b.querySelector('.area .btns .btn.p').click(); }
    else if (q.t === 'order') { b._setOrder(q.items.map((_, k) => k)); b.querySelector('.area .btn.p').click(); }
    else { b.querySelector('input').value = q.acc ? q.acc[0] : q.fx ? q.fx : q.set ? q.set.join(', ') : String(q.num); b.querySelector('.ain .btn').click(); }
    await sleep(5); if (b.querySelector('.fb').classList.contains('ok')) inlOk++; }
  const C = window.CHECKS || {};
  const ex = document.querySelectorAll('.ex').length;
  const katexErr = document.querySelectorAll('.katex-error').length;
  const raw = (document.body.innerText.match(/\\\(|\\\[/g) || []).length;
  const types = {}; Q.forEach(q => { types[q.t] = (types[q.t] || 0) + 1; }); return { types, res, inline: inl, inlOk, checks: Object.keys(C).length, ex, katexErr, raw };
}
'''

with sync_playwright() as p:
    br = p.chromium.launch()
    bad = 0
    for path in pages:
        name = rel(path).replace('/', '_')
        for vp, tag in [({'width': 1280, 'height': 900}, 'd'), ({'width': 390, 'height': 844}, 'm')]:
            ctx = br.new_context(viewport=vp, device_scale_factor=1 if tag == 'd' else 2)
            pg = ctx.new_page()
            errs = []
            pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto('file://' + path)
            pg.wait_for_timeout(700)
            wide = pg.evaluate('document.documentElement.scrollWidth > window.innerWidth + 1')
            if tag == 'd':
                pg.screenshot(path=os.path.join(SHOTS, name + '-top.png'))
                if not name.endswith('index'):
                    lab = pg.query_selector('#lab')
                    if lab:
                        lab.scroll_into_view_if_needed(); pg.wait_for_timeout(200)
                        lab.screenshot(path=os.path.join(SHOTS, name + '-lab.png'))
                    # تحريك كل أشرطة النشاط للتأكد من عدم وجود أخطاء
                    pg.evaluate('''() => { document.querySelectorAll('#lab-root input[type=range]').forEach(r => { for (const f of [0, 0.25, 0.5, 0.8, 1]) { r.value = +r.min + (r.max - r.min) * f; r.dispatchEvent(new Event('input')); } }); document.querySelectorAll('#lab-root .segc button').forEach(b => b.click()); document.querySelectorAll('#lab-root .chk input').forEach(c => { c.click(); c.click(); }); }''')
                    pg.wait_for_timeout(200)
                    out = pg.evaluate(JS_TEST)
                    fails = [r for r in out['res'] if not r.get('ok') or not r.get('wrongFlag') or not r.get('hasHint') or r.get('err')]
                    print('%-6s questions=%d inlineChecks=%d/%d ok=%d examples=%d katexErr=%d rawTeX=%d' % (name, len(out['res']), out['inline'], out['checks'], out['inlOk'], out['ex'], out['katexErr'], out['raw']))
                    pos = [r.get('pos') for r in out['res'] if 'pos' in r]
                    print('       types:', out['types'], 'positions:', pos)
                    for f in fails:
                        bad += 1
                        print('   FAIL', json.dumps(f, ensure_ascii=False))
                    if out['katexErr'] or out['raw'] or out['inline'] != out['checks'] or out['inlOk'] != out['inline']:
                        bad += 1
            else:
                pg.screenshot(path=os.path.join(SHOTS, name + '-mob.png'))
                if not name.endswith('index'):
                    lab = pg.query_selector('#lab')
                    if lab:
                        lab.scroll_into_view_if_needed(); pg.wait_for_timeout(200)
                        pg.screenshot(path=os.path.join(SHOTS, name + '-mlab.png'))
            if errs or wide:
                bad += 1
                print('  ', name, tag, 'ERRORS:', errs[:5], 'overflow' if wide else '')
            ctx.close()
    br.close()
    print('DONE, problems:', bad)
