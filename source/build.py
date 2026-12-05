"""يبني موقع الرياضيات 3-1 التفاعلي في مجلد dist."""
import json, os, re, shutil, sys, html, math
sys.path.insert(0, os.path.dirname(__file__))
from content.kit import md, inline
import importlib, glob

def load(c):
    mods = sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'content', 'l%d_*.py' % c)), key=lambda p: int(p.rsplit('_', 1)[1][:-3]))
    return [importlib.import_module('content.' + os.path.basename(m)[:-3]).L for m in mods]

ROOT = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(ROOT, 'dist')
CHAPTERS = [
    (1, 1, 'تحليل الدوال', 'Analyzing Functions', load(1)),
    (1, 2, 'العلاقات والدوال الأسية واللوغاريتمية', 'Exponential and Logarithmic Functions', load(2)),
    (1, 3, 'المتطابقات والمعادلات المثلثية', 'Trigonometric Identities and Equations', load(3)),
    (1, 4, 'القطوع المخروطية', 'Conic Sections', load(4)),
    (2, 5, 'المتجهات', 'Vectors', load(5)),
    (2, 6, 'الإحداثيات القطبية والأعداد المركبة', 'Polar Coordinates and Complex Numbers', load(6)),
    (2, 7, 'الاحتمال والإحصاء', 'Probability and Statistics', load(7)),
    (2, 8, 'النهايات والاشتقاق', 'Limits and Derivatives', load(8)),
]
CHAPTERS = [c for c in CHAPTERS if c[4]]
# أسئلة إضافية بأنماط متنوعة لدروس الجزء الأول
from content.extra_p1 import EXTRA
for _pt, _c, _t, _e, _ls in CHAPTERS:
    for _L in _ls:
        if _L['id'] in EXTRA and not _L.get('_extra'):
            _old, _new = _L['quiz'][:-1], EXTRA[_L['id']]
            _mix = []; _step = len(_old) / (len(_new) + 1)
            for _i, _q in enumerate(_old):
                _mix.append(_q)
                for _j in range(len(_new)):
                    if int(round((_j + 1) * _step)) - 1 == _i: _mix.append(_new[_j])
            _L['quiz'] = _mix + [_L['quiz'][-1]]; _L['_extra'] = True
BOOK = {1: '3-1', 2: '3-2'}
ALL = [(c, ct, l, pt) for pt, c, ct, _, ls in CHAPTERS for l in ls]

LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8" fill="rgba(255,255,255,.14)"/><path d="M6 26h20M6 26V6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M7 24c5-1 7-15 12-15s5 6 7 6" stroke="#ff9f7f" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>'

HEAD = '''<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="stylesheet" href="assets/fonts.css">
<link rel="stylesheet" href="assets/katex/katex.min.css">
<link rel="stylesheet" href="assets/engine.css">
<script defer src="assets/katex/katex.min.js"></script>
<script defer src="assets/katex/auto-render.min.js"></script>
<script defer src="assets/engine.js"></script>
</head>
<body>
'''


_NUM = re.compile(r'(?<![\w.\-\u200e])(\d+-\d+)(?![\w])')
_MATH = re.compile(r'(\\\(.*?\\\)|\\\[.*?\\\])', re.S)


def _fix_text(t):
    parts = _MATH.split(t)
    return ''.join(p if i % 2 else _NUM.sub('\u200e\\1', p) for i, p in enumerate(parts))


def bidi_fix(html_s):
    """يضيف علامة LRM قبل أرقام الدروس مثل 2-3 حتى لا تنقلب إلى 3-2 داخل النص العربي."""
    out, pos = [], 0
    for m in re.finditer(r'<script\b.*?</script>|<[^>]+>', html_s, re.S):
        out.append(_fix_text(html_s[pos:m.start()]))
        out.append(m.group(0))
        pos = m.end()
    out.append(_fix_text(html_s[pos:]))
    return ''.join(out)


def deep_fix(o):
    if isinstance(o, str):
        return bidi_fix(o)
    if isinstance(o, list):
        return [deep_fix(x) for x in o]
    if isinstance(o, dict):
        return {k: deep_fix(v) for k, v in o.items()}
    return o


def jsdump(o):
    return json.dumps(o, ensure_ascii=False).replace('</', '<\\/')


def bar(sections, book='3-1'):
    links = ''.join('<a href="#%s">%s</a>' % (i, t) for i, t in sections)
    return '<header class="bar"><div class="wrap"><a class="home" href="index.html" aria-label="الصفحة الرئيسة">%s<span>رياضيات %s</span></a><nav class="sec" aria-label="أقسام الدرس">%s</nav></div></header>' % (LOGO, book, links)


def lesson_page(idx):
    c, ctitle, L, part = ALL[idx]
    lid = L['id']
    book = BOOK[part]
    out = [HEAD.format(title='%s %s | رياضيات %s' % (lid, L['title'], book), desc=html.escape('درس %s %s للصف الثالث الثانوي - شرح متدرج ونشاط تفاعلي واختبار فهم' % (lid, L['title'])))]
    out.append(bar([('goals', 'الأهداف'), ('vocab', 'المفردات'), ('learn', 'الشرح'), ('life', 'من حياتنا'), ('lab', 'النشاط'), ('quiz', 'اختبر فهمك'), ('sum', 'الملخص')], book))
    out.append('''<div class="hero"><div class="grid-bg"></div><div class="wrap">
<div><div class="chap">الفصل %d · %s</div><div class="num">%s</div><h1>%s</h1><div class="en">%s</div><div style="height:24px"></div></div>
<div class="why"><h2>لماذا؟</h2>%s</div></div></div>
<main>''' % (c, ctitle, lid, L['title'], L['en'], md(L['why'])))
    # الأهداف
    now = ''.join('<li>%s</li>' % inline(x) for x in L['now'])
    out.append('''<section class="band" id="goals"><div class="wrap"><div class="sh"><h2>أهداف الدرس وفكرته الأساسية</h2></div>
<div class="goals"><div class="card"><h3>فيما سبق</h3>%s</div><div class="card"><h3>والآن</h3><ul>%s</ul></div></div>
<div class="idea"><h3>الفكرة الأساسية</h3>%s</div></div></section>''' % (md(L['prev']), now, md(L['idea'])))
    # المفردات
    terms = ''.join('<button type="button" class="term" aria-expanded="false"><b>%s</b><i>%s</i><span class="tap">اضغط لعرض المعنى</span><span class="def">%s</span></button>' % (a, e, inline(d)) for a, e, d in L['vocab'])
    out.append('<section class="band" id="vocab"><div class="wrap"><div class="sh"><h2>المفردات</h2><p>اضغط على أي مصطلح لعرض معناه.</p></div><div class="vocab">%s</div></div></section>' % terms)
    # الشرح
    steps = []
    for i, s in enumerate(L['steps'], 1):
        body = md(s['body'])
        exh = ''
        if s.get('ex'):
            e = s['ex']
            sol = ''.join('<li hidden>%s</li>' % inline(x) for x in e['sol'])
            ans = '<div class="ans" hidden>%s</div>' % inline(e['ans']) if e.get('ans') else ''
            exh = '<div class="ex"><div class="exq"><b>مثال</b>%s</div><ol class="sol">%s</ol>%s<div class="btns"><button type="button" class="btn p next">ابدأ الحل خطوة بخطوة</button><button type="button" class="btn all">اعرض الحل كاملًا</button></div></div>' % (inline(e['q']), sol, ans)
        chk = '<div data-check="%s-%d"></div>' % (lid, i) if s.get('check') else ''
        steps.append('<article class="step" id="s%d"><header><span class="n">%d</span><h3>%s</h3></header><div class="body">%s</div>%s%s</article>' % (i, i, s['title'], body, exh, chk))
    out.append('<section class="band" id="learn"><div class="wrap"><div class="sh"><h2>الشرح خطوة بخطوة</h2><p>اقرأ كل خطوة، ثم حلّ المثال تدريجيًّا قبل أن تنتقل إلى التالية.</p></div><div class="steps">%s</div></div></section>' % ''.join(steps))
    # من الحياة
    life = ''.join('<div class="card"><h3>%s</h3>%s</div>' % (t, md(b)) for t, b in L['life'])
    out.append('<section class="band" id="life"><div class="wrap"><div class="sh"><h2>أمثلة من حياتنا اليومية</h2></div><div class="life">%s</div></div></section>' % life)
    # النشاط
    lab = L['lab']
    tasks = ''.join('<li>%s</li>' % inline(t) for t in lab.get('tasks', []))
    out.append('<section class="band" id="lab"><div class="wrap"><div class="sh"><h2>النشاط التفاعلي: %s</h2><p>%s</p></div><div id="lab-root"></div>%s</div></section>' % (lab['title'], inline(lab['goal']), ('<div class="card" style="margin-top:14px"><h3 style="font-size:17px">جرّب بنفسك</h3><ol class="lab-tasks">%s</ol></div>' % tasks) if tasks else ''))
    # الاختبار
    out.append('<section class="band" id="quiz"><div class="wrap"><div class="sh"><h2>اختبر فهمك</h2><p>بعد كل إجابة ستعرف إن كانت صحيحة ولماذا، ومع الإجابة الخاطئة تلميح يساعدك على المحاولة من جديد.</p></div><div id="quiz-root"></div><noscript><p>فعّل JavaScript في المتصفح لتظهر الأسئلة والأنشطة.</p></noscript></div></section>')
    # الملخص والتنقل
    sm = ''.join('<li>%s</li>' % inline(x) for x in L['summary'])
    prev_l = ALL[idx - 1][2] if idx > 0 else None
    next_l = ALL[idx + 1][2] if idx + 1 < len(ALL) else None
    pa = '<a href="%s.html"><small>الدرس السابق</small><b>%s %s</b></a>' % (prev_l['id'], prev_l['id'], prev_l['title']) if prev_l else '<a href="index.html"><small>العودة</small><b>فهرس الدروس</b></a>'
    na = '<a class="nx" href="%s.html"><small>الدرس التالي</small><b>%s %s</b></a>' % (next_l['id'], next_l['id'], next_l['title']) if next_l else '<a class="nx" href="index.html"><small>انتهت الدروس</small><b>فهرس الدروس</b></a>'
    out.append('<section class="band" id="sum"><div class="wrap"><div class="sh"><h2>ملخص الدرس</h2></div><div class="card sum"><ul>%s</ul></div><nav class="pn" aria-label="التنقل بين الدروس">%s%s</nav><footer class="ft">صفحة تعليمية تفاعلية مبنية على أهداف ومفردات كتاب الرياضيات %s، المرحلة الثانوية (نظام المسارات) – السنة الثالثة.</footer></div></section></main>' % (sm, pa, na, book))
    checks = {}
    for i, s in enumerate(L['steps'], 1):
        if s.get('check'):
            checks['%s-%d' % (lid, i)] = s['check']
    out.append('<script>window.LESSON=%s;window.QUIZ=%s;window.CHECKS=%s;</script>' % (jsdump({'id': lid, 'title': L['title']}), jsdump(deep_fix(L['quiz'])), jsdump(deep_fix(checks))))
    labjs = open(os.path.join(ROOT, 'labs', lid + '.js'), encoding='utf-8').read()
    out.append('<script>window.LAB=function(root,K){"use strict";\n%s\n};</script>' % labjs)
    out.append('</body></html>\n')
    return bidi_fix(''.join(out))


def hero_art():
    W, H = 640, 400
    g = []
    for x in range(0, W + 1, 32):
        g.append('<line x1="%d" y1="0" x2="%d" y2="%d"/>' % (x, x, H))
    for y in range(0, H + 1, 32):
        g.append('<line x1="0" y1="%d" x2="%d" y2="%d"/>' % (y, W, y))
    ox, oy, u = 320, 240, 32

    def path(f, a, b, n=200):
        pts = []
        for i in range(n + 1):
            x = a + (b - a) * i / n
            y = f(x)
            pts.append('%.1f,%.1f' % (ox + x * u, oy - y * u))
        return 'M' + ' L'.join(pts)
    par = path(lambda x: 0.5 * (x + 5) ** 2 - 4.2, -8.4, -1.6)
    exp = path(lambda x: 2 ** (x - 1.4) - 1.2, -2, 4.2)
    sin = path(lambda x: 1.3 * math.sin(1.4 * x) - 4.6, -9.5, 9.5)
    ell = 'M %.1f %.1f a %d %d 0 1 0 %d 0 a %d %d 0 1 0 %d 0' % (ox + 7.2 * u - 2.2 * u, oy - 3.4 * u, 2.2 * u, 1.3 * u, 4.4 * u, 2.2 * u, 1.3 * u, -4.4 * u)
    labels = [
        (ox - 5 * u, oy - (-4.2) * u + 24, 'الدوال'),
        (ox + 2.6 * u, oy - 3.4 * u - 10, 'الأسية'),
        (ox - 2.2 * u, oy + 4.6 * u + 34, 'المثلثية'),
        (ox + 7.2 * u, oy - 3.4 * u + 5, 'القطوع'),
    ]
    lab = ''.join('<text x="%.0f" y="%.0f" text-anchor="middle">%s</text>' % (x, y, t) for x, y, t in labels)
    return '''<svg viewBox="0 0 %d %d" role="img" aria-label="منحنيات فصول الكتاب الأربعة على ورق رسم بياني">
<g stroke="rgba(255,255,255,.16)" stroke-width="1">%s</g>
<g stroke="rgba(255,255,255,.55)" stroke-width="1.6"><line x1="0" y1="%d" x2="%d" y2="%d"/><line x1="%d" y1="0" x2="%d" y2="%d"/></g>
<g fill="none" stroke-width="4" stroke-linecap="round">
<path d="%s" stroke="#ffb199"/><path d="%s" stroke="#ffffff"/><path d="%s" stroke="#ffd36e"/><path d="%s" stroke="#9fd8ff"/></g>
<g fill="#ffffff" font-family="Readex, sans-serif" font-size="18" font-weight="500">%s</g>
</svg>''' % (W, H, ''.join(g), oy, W, oy, ox, ox, H, par, exp, sin, ell, lab)


def index_page():
    n_lessons = len(ALL)
    n_q = sum(len(x[2]['quiz']) for x in ALL)
    n_types = len({q['t'] for x in ALL for q in x[2]['quiz']})
    parts = sorted({x[0] for x in CHAPTERS})
    out = [HEAD.format(title='رياضيات 3-1 و 3-2 تفاعلية | الصف الثالث الثانوي', desc='جميع دروس الرياضيات 3-1 و 3-2 للصف الثالث الثانوي في صفحات تفاعلية')]
    nav = ''.join('<a href="#ch%d">الفصل %d</a>' % (c[1], c[1]) for c in CHAPTERS)
    out.append('<header class="bar"><div class="wrap"><a class="home" href="index.html">%s<span>رياضيات 3-1 و 3-2</span></a><nav class="sec" aria-label="الفصول">%s<a href="#how">طريقة الاستخدام</a></nav></div></header>' % (LOGO, nav))
    out.append("""<div class="ihero"><div class="wrap"><div>
<h1>الرياضيات 3-1 و 3-2 كما تُفهَم: اشرح، جرّب، ثم اختبر نفسك</h1>
<p>دروس جزأي الكتاب للصف الثالث الثانوي (نظام المسارات) في صفحات تفاعلية: أهداف كل درس ومفرداته، وشرح متدرج بأمثلة محلولة، ونشاط تغيّر فيه القيم وترى أثرها فورًا، وأسئلة متنوعة تصحّح إجابتك وتلمّح لك.</p>
<div class="stats"><div><b>%d</b><span>فصول</span></div><div><b>%d</b><span>درسًا تفاعليًّا</span></div><div><b>%d</b><span>سؤالًا مع تغذية راجعة</span></div><div><b>%d</b><span>نوعًا من الأسئلة</span></div></div>
</div><div class="art">%s</div></div></div><main>""" % (len(CHAPTERS), n_lessons, n_q, n_types, hero_art()))
    for pt in parts:
        out.append('<div class="part"><div class="wrap"><h2>الجزء %s <span dir="ltr">%s</span></h2></div></div>' % ('الأول' if pt == 1 else 'الثاني', BOOK[pt]))
        for p_, c, ct, en, ls in CHAPTERS:
            if p_ != pt:
                continue
            cards = ''.join('<a class="lc" href="%s.html"><span class="ln">%s</span><span><b>%s</b><small>%s</small><span class="pg" data-prog="%s" data-n="%d"><i></i></span></span></a>' % (l['id'], l['id'], l['title'], html.escape(l['lab']['title']), l['id'], len(l['quiz'])) for l in ls)
            out.append('<section class="band" id="ch%d"><div class="wrap"><div class="chap-h"><span class="cn">%d</span><div><h2>%s</h2><p dir="ltr" style="text-align:right">%s</p></div></div><div class="lessons">%s</div></div></section>' % (c, c, ct, en, cards))
    out.append("""<section class="band how" id="how"><div class="wrap"><div class="sh"><h2>طريقة الاستخدام</h2></div><div class="life">
<div class="card"><h3>للطالب</h3><ol><li>افتح الدرس، واقرأ الأهداف والمفردات.</li><li>تابع الشرح، واضغط «ابدأ الحل خطوة بخطوة» في كل مثال.</li><li>حرّك أشرطة النشاط التفاعلي وراقب النتيجة وتفسيرها.</li><li>أجب عن أسئلة «اختبر فهمك»، واستعن بالتلميح عند الخطأ.</li></ol></div>
<div class="card"><h3>للمعلم</h3><ol><li>اعرض النشاط التفاعلي على السبورة الذكية لتقديم الفكرة.</li><li>استعمل أسئلة «تحقق من فهمك» داخل الشرح أثناء الحصة.</li><li>كلّف الطلاب بالاختبار في نهاية الدرس، والشريط تحت كل درس يُظهر أفضل نتيجة على جهاز الطالب.</li></ol></div>
<div class="card"><h3>أنواع الأسئلة</h3><p>اختيار من متعدد، واختيار كل الإجابات الصحيحة، وصواب أم خطأ، وإجابة قصيرة، وتطبيق عملي، وأكمل الفراغات، ومطابقة، وتصنيف، وترتيب خطوات، واكتشف الخطأ، وتحديد نقطة على الرسم.</p></div>
<div class="card"><h3>كتابة الإجابات</h3><p>اكتب الأعداد بالأرقام العربية أو الهندية، والكسور هكذا: 3/4، والجذر: √5 أو sqrt(5)، والقوة: 2^3، وافصل بين أكثر من حل بفاصلة.</p></div>
</div><footer class="ft" style="padding-top:22px">مبنية على أهداف ومفردات كتابي الرياضيات 3-1 و 3-2، المرحلة الثانوية – نظام المسارات – السنة الثالثة. تعمل دون اتصال بالإنترنت بعد تنزيلها.</footer></div></section></main>
</body></html>
""")
    return bidi_fix(''.join(out))


def main():
    if os.path.exists(DIST):
        shutil.rmtree(DIST)
    os.makedirs(DIST)
    shutil.copytree(os.path.join(ROOT, 'assets'), os.path.join(DIST, 'assets'))
    for i in range(len(ALL)):
        lid = ALL[i][2]['id']
        open(os.path.join(DIST, lid + '.html'), 'w', encoding='utf-8').write(lesson_page(i))
    open(os.path.join(DIST, 'index.html'), 'w', encoding='utf-8').write(index_page())
    print('built', len(ALL), 'lessons,', sum(len(x[2]['quiz']) for x in ALL), 'questions')


if __name__ == '__main__':
    main()
