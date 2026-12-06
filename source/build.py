"""يبني موقع «دروسي» (الرياضيات والفيزياء) في مجلد dist."""
import json, os, re, shutil, sys, html, math
sys.path.insert(0, os.path.dirname(__file__))
from content.kit import md, inline
import importlib, glob

def load(c):
    mods = sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'content', 'l%d_*.py' % c)), key=lambda p: int(p.rsplit('_', 1)[1][:-3]))
    return [importlib.import_module('content.' + os.path.basename(m)[:-3]).L for m in mods]


def load_phys(pre, c):
    mods = sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'content', 'phys', '%s%d_*.py' % (pre, c))), key=lambda p: int(p.rsplit('_', 1)[1][:-3]))
    return [importlib.import_module('content.phys.' + os.path.basename(m)[:-3]).L for m in mods]


ROOT = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(ROOT, 'dist')
MATH_CH = [
    (1, 1, 'تحليل الدوال', 'Analyzing Functions', load(1)),
    (1, 2, 'العلاقات والدوال الأسية واللوغاريتمية', 'Exponential and Logarithmic Functions', load(2)),
    (1, 3, 'المتطابقات والمعادلات المثلثية', 'Trigonometric Identities and Equations', load(3)),
    (1, 4, 'القطوع المخروطية', 'Conic Sections', load(4)),
    (2, 5, 'المتجهات', 'Vectors', load(5)),
    (2, 6, 'الإحداثيات القطبية والأعداد المركبة', 'Polar Coordinates and Complex Numbers', load(6)),
    (2, 7, 'الاحتمال والإحصاء', 'Probability and Statistics', load(7)),
    (2, 8, 'النهايات والاشتقاق', 'Limits and Derivatives', load(8)),
]
MATH_CH = [c for c in MATH_CH if c[4]]
# أسئلة إضافية بأنماط متنوعة لدروس الجزء الأول
from content.extra_p1 import EXTRA
for _pt, _c, _t, _e, _ls in MATH_CH:
    for _L in _ls:
        if _L['id'] in EXTRA and not _L.get('_extra'):
            _old, _new = _L['quiz'][:-1], EXTRA[_L['id']]
            _mix = []; _step = len(_old) / (len(_new) + 1)
            for _i, _q in enumerate(_old):
                _mix.append(_q)
                for _j in range(len(_new)):
                    if int(round((_j + 1) * _step)) - 1 == _i: _mix.append(_new[_j])
            _L['quiz'] = _mix + [_L['quiz'][-1]]; _L['_extra'] = True

PHYS_CH = [
    (1, 1, 'حالات المادة', 'States of Matter', load_phys('a', 1)),
    (1, 2, 'الاهتزازات والموجات', 'Vibrations and Waves', load_phys('a', 2)),
    (1, 3, 'الصوت', 'Sound', load_phys('a', 3)),
    (1, 4, 'أساسيات الضوء', 'Fundamentals of Light', load_phys('a', 4)),
    (1, 5, 'الانعكاس والمرايا', 'Reflection and Mirrors', load_phys('a', 5)),
    (1, 6, 'الانكسار والعدسات', 'Refraction and Lenses', load_phys('a', 6)),
    (1, 7, 'التداخل والحيود', 'Interference and Diffraction', load_phys('a', 7)),
    (1, 8, 'الكهرباء الساكنة', 'Static Electricity', load_phys('a', 8)),
    (1, 9, 'المجالات الكهربائية', 'Electric Fields', load_phys('a', 9)),
    (2, 10, 'الكهرباء التيارية', 'Current Electricity', load_phys('b', 1)),
    (2, 11, 'دوائر التوالي والتوازي الكهربائية', 'Series and Parallel Circuits', load_phys('b', 2)),
    (2, 12, 'المجالات المغناطيسية', 'Magnetic Fields', load_phys('b', 3)),
    (2, 13, 'الحث الكهرومغناطيسي', 'Electromagnetic Induction', load_phys('b', 4)),
    (2, 14, 'الكهرومغناطيسية', 'Electromagnetism', load_phys('b', 5)),
    (2, 15, 'نظرية الكم', 'Quantum Theory', load_phys('b', 6)),
    (2, 16, 'الذرة', 'The Atom', load_phys('b', 7)),
    (2, 17, 'إلكترونيات الحالة الصلبة', 'Solid-State Electronics', load_phys('b', 8)),
    (2, 18, 'الفيزياء النووية', 'Nuclear Physics', load_phys('b', 9)),
]
PHYS_CH = [c for c in PHYS_CH if c[4]]
# كتاب واحد: فصول الجزء الثاني تُكمل الترقيم (10–18)، ويبقى رقمها في الكتاب المطبوع 3-2 للإشارة
for _pt, _c, _t, _e, _ls in PHYS_CH:
    if _pt == 2:
        for _L in _ls:
            if 'src' not in _L:
                _L['src'] = _L['id']; _L['id'] = '%d-%s' % (_c, _L['id'].split('-', 1)[1])

BOOK_NO = '3'  # الجزءان 3-1 و 3-2 كتاب واحد
SUBJECTS = [
    dict(key='math', dir='math', name='الرياضيات', short='رياضيات', store='m31', chapters=MATH_CH,
         slug=lambda pt, L: L['id'], lab=lambda pt, L: os.path.join(ROOT, 'labs', L['id'] + '.js'),
         cover='math-3.jpg', printed=lambda pt, c: None,
         blurb='الدوال، والأسية واللوغاريتمية، والمثلثات، والقطوع، والمتجهات، والأعداد المركبة، والإحصاء، والنهايات والاشتقاق.'),
    dict(key='phys', dir='phys', name='الفيزياء', short='فيزياء', store='p31', chapters=PHYS_CH,
         slug=lambda pt, L: ('a' if pt == 1 else 'b') + L.get('src', L['id']), lab=lambda pt, L: os.path.join(ROOT, 'labs', 'phys', ('a' if pt == 1 else 'b') + L.get('src', L['id']) + '.js'),
         cover='phys-3.jpg', printed=lambda pt, c: (c - 9) if pt == 2 else None,
         blurb='الموائع، والموجات والصوت، والضوء والمرايا والعدسات، والكهرباء الساكنة والتيارية، والمغناطيسية، والكم والذرة والنواة.'),
]
SUBJECTS = [S for S in SUBJECTS if S['chapters']]
GRADE = dict(dir='sec3', name='ثالث ثانوي', full='الصف الثالث الثانوي – نظام المسارات')
GRADES = [dict(GRADE, subjects=SUBJECTS)]
for S in SUBJECTS:
    S['all'] = [(c, ct, l, pt) for pt, c, ct, _, ls in S['chapters'] for l in ls]

LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="8" fill="rgba(255,255,255,.14)"/><path d="M6 26h20M6 26V6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M7 24c5-1 7-15 12-15s5 6 7 6" stroke="#ff9f7f" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>'

HEAD = '''<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="stylesheet" href="{base}assets/fonts.css">
<link rel="stylesheet" href="{base}assets/katex/katex.min.css">
<link rel="stylesheet" href="{base}assets/engine.css">
<script defer src="{base}assets/katex/katex.min.js"></script>
<script defer src="{base}assets/katex/auto-render.min.js"></script>
<script defer src="{base}assets/engine.js"></script>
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


def bar(S, sections, book=BOOK_NO):
    links = ''.join('<a href="#%s">%s</a>' % (i, t) for i, t in sections)
    return '<header class="bar"><div class="wrap"><a class="root" href="../../index.html" aria-label="دروسي: الصفحة الرئيسة">دروسي</a><a class="root" href="../index.html" aria-label="كتب %s">%s</a><a class="home" href="index.html" aria-label="فهرس %s">%s<span>%s %s</span></a><nav class="sec" aria-label="أقسام الدرس">%s</nav></div></header>' % (GRADE['name'], GRADE['name'], S['name'], LOGO, S['short'], book, links)


def lesson_page(S, idx):
    ALL = S['all']
    c, ctitle, L, part = ALL[idx]
    lid = L['id']
    slug = S['slug'](part, L)
    book = BOOK_NO
    out = [HEAD.format(base='../../', title='%s %s | %s %s | دروسي' % (lid, L['title'], S['short'], book), desc=html.escape('درس %s %s من كتاب %s %s للصف الثالث الثانوي - شرح متدرج ونشاط تفاعلي واختبار فهم' % (lid, L['title'], S['name'], book)))]
    out.append(bar(S, [('goals', 'الأهداف'), ('vocab', 'المفردات'), ('learn', 'الشرح'), ('life', 'من حياتنا'), ('lab', 'النشاط'), ('quiz', 'اختبر فهمك'), ('sum', 'الملخص')], book))
    out.append("""<div class="hero"><div class="grid-bg"></div><div class="wrap">
<div><div class="chap">%s %s · الفصل %d · %s%s</div><div class="num">%s</div><h1>%s</h1><div class="en">%s</div><div style="height:24px"></div></div>
<div class="why"><h2>لماذا؟</h2>%s</div></div></div>
<main>""" % (S['name'], book, c, ctitle, (' · الفصل %d في الطبعة الورقية <span dir="ltr">3-2</span>' % S['printed'](part, c)) if S['printed'](part, c) else '', lid, L['title'], L['en'], md(L['why'])))
    now = ''.join('<li>%s</li>' % inline(x) for x in L['now'])
    out.append("""<section class="band" id="goals"><div class="wrap"><div class="sh"><h2>أهداف الدرس وفكرته الأساسية</h2></div>
<div class="goals"><div class="card"><h3>فيما سبق</h3>%s</div><div class="card"><h3>والآن</h3><ul>%s</ul></div></div>
<div class="idea"><h3>الفكرة الأساسية</h3>%s</div></div></section>""" % (md(L['prev']), now, md(L['idea'])))
    terms = ''.join('<button type="button" class="term" aria-expanded="false"><b>%s</b><i>%s</i><span class="tap">اضغط لعرض المعنى</span><span class="def">%s</span></button>' % (a, e, inline(d)) for a, e, d in L['vocab'])
    out.append('<section class="band" id="vocab"><div class="wrap"><div class="sh"><h2>المفردات</h2><p>اضغط على أي مصطلح لعرض معناه.</p></div><div class="vocab">%s</div></div></section>' % terms)
    steps = []
    for i, st in enumerate(L['steps'], 1):
        body = md(st['body'])
        exh = ''
        if st.get('ex'):
            e = st['ex']
            sol = ''.join('<li hidden>%s</li>' % inline(x) for x in e['sol'])
            ans = '<div class="ans" hidden>%s</div>' % inline(e['ans']) if e.get('ans') else ''
            exh = '<div class="ex"><div class="exq"><b>مثال</b>%s</div><ol class="sol">%s</ol>%s<div class="btns"><button type="button" class="btn p next">ابدأ الحل خطوة بخطوة</button><button type="button" class="btn all">اعرض الحل كاملًا</button></div></div>' % (inline(e['q']), sol, ans)
        chk = '<div data-check="%s-%d"></div>' % (lid, i) if st.get('check') else ''
        steps.append('<article class="step" id="s%d"><header><span class="n">%d</span><h3>%s</h3></header><div class="body">%s</div>%s%s</article>' % (i, i, st['title'], body, exh, chk))
    out.append('<section class="band" id="learn"><div class="wrap"><div class="sh"><h2>الشرح خطوة بخطوة</h2><p>اقرأ كل خطوة، ثم حلّ المثال تدريجيًّا قبل أن تنتقل إلى التالية.</p></div><div class="steps">%s</div></div></section>' % ''.join(steps))
    life = ''.join('<div class="card"><h3>%s</h3>%s</div>' % (t, md(b)) for t, b in L['life'])
    out.append('<section class="band" id="life"><div class="wrap"><div class="sh"><h2>أمثلة من حياتنا اليومية</h2></div><div class="life">%s</div></div></section>' % life)
    lab = L['lab']
    tasks = ''.join('<li>%s</li>' % inline(t) for t in lab.get('tasks', []))
    out.append('<section class="band" id="lab"><div class="wrap"><div class="sh"><h2>النشاط التفاعلي: %s</h2><p>%s</p></div><div id="lab-root"></div>%s</div></section>' % (lab['title'], inline(lab['goal']), ('<div class="card" style="margin-top:14px"><h3 style="font-size:17px">جرّب بنفسك</h3><ol class="lab-tasks">%s</ol></div>' % tasks) if tasks else ''))
    out.append('<section class="band" id="quiz"><div class="wrap"><div class="sh"><h2>اختبر فهمك</h2><p>بعد كل إجابة ستعرف إن كانت صحيحة ولماذا، ومع الإجابة الخاطئة تلميح يساعدك على المحاولة من جديد.</p></div><div id="quiz-root"></div><noscript><p>فعّل JavaScript في المتصفح لتظهر الأسئلة والأنشطة.</p></noscript></div></section>')
    sm = ''.join('<li>%s</li>' % inline(x) for x in L['summary'])
    prev_t = ALL[idx - 1] if idx > 0 else None
    next_t = ALL[idx + 1] if idx + 1 < len(ALL) else None
    def lnk(t):
        return S['slug'](t[3], t[2])
    pa = '<a href="%s.html"><small>الدرس السابق</small><b>%s %s</b></a>' % (lnk(prev_t), prev_t[2]['id'], prev_t[2]['title']) if prev_t else '<a href="index.html"><small>العودة</small><b>فهرس الدروس</b></a>'
    na = '<a class="nx" href="%s.html"><small>الدرس التالي</small><b>%s %s</b></a>' % (lnk(next_t), next_t[2]['id'], next_t[2]['title']) if next_t else '<a class="nx" href="index.html"><small>انتهت الدروس</small><b>فهرس الدروس</b></a>'
    out.append('<section class="band" id="sum"><div class="wrap"><div class="sh"><h2>ملخص الدرس</h2></div><div class="card sum"><ul>%s</ul></div><nav class="pn" aria-label="التنقل بين الدروس">%s%s</nav><footer class="ft">صفحة تعليمية تفاعلية مبنية على أهداف ومفردات كتاب %s %s، المرحلة الثانوية (نظام المسارات) – السنة الثالثة. <a href="../index.html">كتب %s</a> · <a href="../../index.html">دروسي</a></footer></div></section></main>' % (sm, pa, na, S['name'], book, GRADE['name']))
    checks = {}
    for i, st in enumerate(L['steps'], 1):
        if st.get('check'):
            checks['%s-%d' % (lid, i)] = st['check']
    store = '%s:%s' % (S['store'], slug)
    out.append('<script>window.LESSON=%s;window.QUIZ=%s;window.CHECKS=%s;</script>' % (jsdump({'id': lid, 'title': L['title'], 'store': store}), jsdump(deep_fix(L['quiz'])), jsdump(deep_fix(checks))))
    labjs = open(S['lab'](part, L), encoding='utf-8').read()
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


def phys_art():
    W, H = 640, 400
    g = []
    for x in range(0, W + 1, 32):
        g.append('<line x1="%d" y1="0" x2="%d" y2="%d"/>' % (x, x, H))
    for y in range(0, H + 1, 32):
        g.append('<line x1="0" y1="%d" x2="%d" y2="%d"/>' % (y, W, y))
    wave = 'M' + ' L'.join('%.1f,%.1f' % (x, 300 + 34 * math.sin(x / 34.0)) for x in range(0, 331, 4))
    rays = ''.join('<path d="M380 %d L470 %d L620 %d" />' % (y0, y1, 2 * 150 - y1 if False else y2) for y0, y1, y2 in [(60, 96, 150), (150, 150, 150), (240, 204, 150)])
    lens = '<ellipse cx="470" cy="150" rx="14" ry="74" fill="rgba(159,216,255,.28)" stroke="#9fd8ff" stroke-width="3"/>'
    atom = ''.join('<ellipse cx="160" cy="130" rx="92" ry="30" transform="rotate(%d 160 130)" />' % a for a in (0, 60, 120))
    labels = [(160, 205, 'الذرة'), (165, 380, 'الموجات'), (500, 260, 'الضوء والعدسات')]
    lab = ''.join('<text x="%.0f" y="%.0f" text-anchor="middle">%s</text>' % (x, y, t) for x, y, t in labels)
    return """<svg viewBox="0 0 %d %d" role="img" aria-label="رسوم من فصول الفيزياء: ذرة وموجة وعدسة">
<g stroke="rgba(255,255,255,.16)" stroke-width="1">%s</g>
<g fill="none" stroke="#ffd36e" stroke-width="3">%s</g><circle cx="160" cy="130" r="11" fill="#ffb199"/>
<path d="%s" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
<g fill="none" stroke="#ffb199" stroke-width="3" stroke-linecap="round">%s</g>%s<circle cx="620" cy="150" r="6" fill="#ffd36e"/>
<g fill="#ffffff" font-family="Readex, sans-serif" font-size="18" font-weight="500">%s</g>
</svg>""" % (W, H, ''.join(g), atom, wave, rays, lens, lab)


def subject_index(S):
    ALL, CH = S['all'], S['chapters']
    n_lessons = len(ALL)
    n_q = sum(len(x[2]['quiz']) for x in ALL)
    n_types = len({q['t'] for x in ALL for q in x[2]['quiz']})
    books = BOOK_NO
    out = [HEAD.format(base='../../', title='%s %s تفاعلية | دروسي' % (S['name'], books), desc='جميع دروس كتاب %s %s للصف الثالث الثانوي في صفحات تفاعلية' % (S['name'], books))]
    out.append('<header class="bar"><div class="wrap"><a class="root" href="../../index.html" aria-label="دروسي: الصفحة الرئيسة">دروسي</a><a class="root" href="../index.html" aria-label="كتب %s">%s</a><a class="home" href="index.html">%s<span>%s %s</span></a><nav class="sec" aria-label="أقسام الصفحة"><a href="#book">الفصول</a><a href="#how">طريقة الاستخدام</a></nav></div></header>' % (GRADE['name'], GRADE['name'], LOGO, S['short'], books))
    art = hero_art() if S['key'] == 'math' else phys_art()
    out.append("""<div class="ihero"><div class="wrap"><div>
<h1>%s %s كما تُفهَم: اشرح، جرّب، ثم اختبر نفسك</h1>
<p>دروس الكتاب للصف الثالث الثانوي (نظام المسارات) في صفحات تفاعلية: أهداف كل درس ومفرداته، وشرح متدرج بأمثلة محلولة، ونشاط تغيّر فيه القيم وترى أثرها فورًا، وأسئلة متنوعة تصحّح إجابتك وتلمّح لك.</p>
<div class="stats"><div><b>%d</b><span>فصلًا</span></div><div><b>%d</b><span>درسًا تفاعليًّا</span></div><div><b>%d</b><span>سؤالًا مع تغذية راجعة</span></div><div><b>%d</b><span>نوعًا من الأسئلة</span></div></div>
</div><div class="art">%s</div></div></div><main>""" % (S['name'], books, len(CH), n_lessons, n_q, n_types, art))
    out.append('<div class="part" id="book"><div class="wrap"><img class="pcov" src="../../assets/covers/%s" alt="غلاف كتاب %s %s" loading="lazy"><h2>كتاب %s <span dir="ltr">%s</span> · الفصول من %d إلى %d</h2></div></div>' % (S['cover'], S['name'], books, S['name'], books, CH[0][1], CH[-1][1]))
    for pt, c, ct, en, ls in CH:
        cards = ''.join('<a class="lc" href="%s.html"><span class="ln">%s</span><span><b>%s</b><small>%s</small><span class="pg" data-prog="%s:%s" data-n="%d"><i></i></span></span></a>' % (S['slug'](pt, l), l['id'], l['title'], html.escape(l['lab']['title']), S['store'], S['slug'](pt, l), len(l['quiz'])) for l in ls)
        pr = S['printed'](pt, c)
        note = ' <small class="pn-note">(الفصل %d في الطبعة الورقية <span dir="ltr">3-2</span>)</small>' % pr if pr else ''
        out.append('<section class="band" id="c%d"><div class="wrap"><div class="chap-h"><span class="cn">%d</span><div><h2>%s%s</h2><p dir="ltr" style="text-align:right">%s</p></div></div><div class="lessons">%s</div></div></section>' % (c, c, ct, note, en, cards))
    out.append("""<section class="band how" id="how"><div class="wrap"><div class="sh"><h2>طريقة الاستخدام</h2></div><div class="life">
<div class="card"><h3>للطالب</h3><ol><li>افتح الدرس، واقرأ الأهداف والمفردات.</li><li>تابع الشرح، واضغط «ابدأ الحل خطوة بخطوة» في كل مثال.</li><li>حرّك أشرطة النشاط التفاعلي وراقب النتيجة وتفسيرها.</li><li>أجب عن أسئلة «اختبر فهمك»، واستعن بالتلميح عند الخطأ.</li></ol></div>
<div class="card"><h3>للمعلم</h3><ol><li>اعرض النشاط التفاعلي على السبورة الذكية لتقديم الفكرة.</li><li>استعمل أسئلة «تحقق من فهمك» داخل الشرح أثناء الحصة.</li><li>كلّف الطلاب بالاختبار في نهاية الدرس، والشريط تحت كل درس يُظهر أفضل نتيجة على جهاز الطالب.</li></ol></div>
<div class="card"><h3>أنواع الأسئلة</h3><p>اختيار من متعدد، واختيار كل الإجابات الصحيحة، وصواب أم خطأ، وإجابة قصيرة، وتطبيق عملي، وأكمل الفراغات، ومطابقة، وتصنيف، وترتيب خطوات، واكتشف الخطأ، وتحديد نقطة على الرسم.</p></div>
<div class="card"><h3>كتابة الإجابات</h3><p>اكتب الأعداد بالأرقام العربية أو الهندية، والكسور هكذا: 3/4، والجذر: √5 أو sqrt(5)، والقوة: 2^3، والعدد العلمي: 3.2e-19 أو 3.2×10^-19، وافصل بين أكثر من حل بفاصلة.</p></div>
</div><footer class="ft" style="padding-top:22px">مبنية على أهداف ومفردات كتاب %s %s (بجزأيه)، المرحلة الثانوية – نظام المسارات – السنة الثالثة. <a href="../index.html">كتب %s</a> · <a href="../../index.html">دروسي</a></footer></div></section></main>
</body></html>
""" % (S['name'], books, GRADE['name']))
    return bidi_fix(''.join(out))


def grade_page(G):
    SUBJECTS = G['subjects']
    n_lessons = sum(len(S['all']) for S in SUBJECTS)
    n_q = sum(len(x[2]['quiz']) for S in SUBJECTS for x in S['all'])
    out = [HEAD.format(base='../', title='%s | دروسي' % G['name'], desc='دروس تفاعلية لمواد %s: شرح متدرج وأنشطة وأسئلة بتصحيح فوري' % G['full'])]
    nav = ''.join('<a href="#%s">%s</a>' % (S['key'], S['name']) for S in SUBJECTS)
    out.append('<header class="bar"><div class="wrap"><a class="root" href="../index.html" aria-label="دروسي: الصفحة الرئيسة">دروسي</a><a class="home" href="index.html">%s<span>%s</span></a><nav class="sec" aria-label="المواد">%s</nav></div></header>' % (LOGO, G['name'], nav))
    out.append("""<div class="ihero landing"><div class="wrap"><div>
<h1>%s</h1>
<p>%s. اختر الكتاب من غلافه لتبدأ: لكل درس أهداف ومفردات، وشرح متدرج بأمثلة محلولة، ونشاط تفاعلي، وأسئلة متنوعة تصحّح إجابتك فورًا.</p>
<div class="stats"><div><b>%d</b><span>%s</span></div><div><b>%d</b><span>درسًا تفاعليًّا</span></div><div><b>%d</b><span>سؤالًا</span></div></div>
</div></div></div><main>""" % (G['name'], G['full'], len(SUBJECTS), 'مادتان' if len(SUBJECTS) == 2 else 'مواد', n_lessons, n_q))
    for S in SUBJECTS:
        chs = [x[1] for x in S['chapters']]
        books = ['<a class="book" href="%s/index.html"><img src="../assets/covers/%s" alt="غلاف كتاب %s %s" loading="lazy"><span class="bt"><b>%s <span dir="ltr">%s</span></b><small>الفصول من %d إلى %d · %d درسًا</small></span></a>' % (S['dir'], S['cover'], S['name'], BOOK_NO, S['name'], BOOK_NO, chs[0], chs[-1], len(S['all']))]
        out.append('<section class="band subj" id="%s"><div class="wrap"><div class="sh"><h2><a href="%s/index.html">%s</a></h2><p>%s</p></div><div class="books">%s</div></div></section>' % (S['key'], S['dir'], S['name'], S['blurb'], ''.join(books)))
    out.append("""<section class="band how"><div class="wrap"><div class="life">
<div class="card"><h3>كيف أبدأ؟</h3><ol><li>اضغط غلاف الكتاب لتفتح فهرس دروسه.</li><li>اختر الدرس، وتابع الشرح والنشاط والأسئلة.</li><li>يحفظ جهازك أفضل نتيجة لكل درس، فترى تقدمك في الفهرس.</li></ol></div>
<div class="card"><h3>للمعلم</h3><p>اعرض الأنشطة التفاعلية على السبورة الذكية، واستعمل أسئلة «تحقق من فهمك» داخل الشرح أثناء الحصة، وكلّف الطلاب باختبار نهاية الدرس.</p></div>
</div><footer class="ft" style="padding-top:22px">صفحات تعليمية مبنية على أهداف ومفردات كتب وزارة التعليم لـ%s. تعمل دون اتصال بالإنترنت بعد تنزيلها. <a href="../index.html">دروسي</a></footer></div></section></main>
</body></html>
""" % G['full'])
    return bidi_fix(''.join(out))


def home_page():
    out = [HEAD.format(base='', title='دروسي | دروس تفاعلية', desc='دروسي: دروس تفاعلية مبنية على كتب وزارة التعليم: شرح متدرج وأنشطة وأسئلة بتصحيح فوري')]
    out.append('<header class="bar"><div class="wrap"><a class="home" href="index.html">%s<span>دروسي</span></a><nav class="sec" aria-label="الصفوف">%s</nav></div></header>' % (LOGO, ''.join('<a href="%s/index.html">%s</a>' % (G['dir'], G['name']) for G in GRADES)))
    n_lessons = sum(len(S['all']) for G in GRADES for S in G['subjects'])
    out.append("""<div class="ihero landing"><div class="wrap"><div>
<h1>دروسي</h1>
<p>دروس تفاعلية مبنية على كتب وزارة التعليم: لكل درس أهداف ومفردات، وشرح متدرج بأمثلة محلولة، ونشاط تفاعلي، وأسئلة متنوعة تصحّح إجابتك فورًا. اختر صفك لتبدأ.</p>
<div class="stats"><div><b>%d</b><span>%s</span></div><div><b>%d</b><span>درسًا تفاعليًّا</span></div></div>
</div></div></div><main><section class="band"><div class="wrap"><div class="sh"><h2>الصفوف</h2></div><div class="grades">""" % (len(GRADES), 'صف' if len(GRADES) == 1 else 'صفوف', n_lessons))
    for G in GRADES:
        covers = ''.join('<img src="assets/covers/%s" alt="" loading="lazy">' % S['cover'] for S in G['subjects'])
        subj = '، '.join(S['name'] for S in G['subjects'])
        nl = sum(len(S['all']) for S in G['subjects'])
        out.append('<a class="grade" href="%s/index.html"><span class="gcov">%s</span><span class="gt"><b>%s</b><small>%s · %d درسًا</small><span class="go">ادخل ←</span></span></a>' % (G['dir'], covers, G['name'], subj, nl))
    out.append("""</div></div></section></main>
<footer class="ft wrap" style="padding:22px 0 40px">دروسي: صفحات تعليمية تفاعلية تعمل دون اتصال بالإنترنت بعد تنزيلها، وستُضاف صفوف ومواد أخرى لاحقًا.</footer>
</body></html>
""")
    return bidi_fix(''.join(out))


def main():
    if os.path.exists(DIST):
        shutil.rmtree(DIST)
    os.makedirs(DIST)
    shutil.copytree(os.path.join(ROOT, 'assets'), os.path.join(DIST, 'assets'))
    tot_l = tot_q = 0
    gd = os.path.join(DIST, GRADE['dir'])
    os.makedirs(gd)
    for S in SUBJECTS:
        d = os.path.join(gd, S['dir'])
        os.makedirs(d)
        for i in range(len(S['all'])):
            c, ct, L, pt = S['all'][i]
            open(os.path.join(d, S['slug'](pt, L) + '.html'), 'w', encoding='utf-8').write(lesson_page(S, i))
        open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(subject_index(S))
        nq = sum(len(x[2]['quiz']) for x in S['all'])
        print('built', S['key'], len(S['all']), 'lessons,', nq, 'questions')
        tot_l += len(S['all']); tot_q += nq
    open(os.path.join(gd, 'index.html'), 'w', encoding='utf-8').write(grade_page(GRADES[0]))
    open(os.path.join(DIST, 'index.html'), 'w', encoding='utf-8').write(home_page())
    # النطاق الخاص على GitHub Pages
    open(os.path.join(DIST, 'CNAME'), 'w').write('durusi.naifabdulhay.com\n')
    print('total', tot_l, 'lessons,', tot_q, 'questions')


if __name__ == '__main__':
    main()
