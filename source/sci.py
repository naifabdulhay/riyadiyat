"""صفحات مادة العلوم (الصف الثاني المتوسط - الفصل الدراسي الأول): ثيم حيّ مصوّر بصيغة المؤنث."""
import glob, html, importlib, os
from content.kit import md, inline
from content.sci import art as A

ROOT = os.path.dirname(os.path.abspath(__file__))
CTX = {}

UNITS = [
    (1, 'طبيعة العلم', 'The Nature of Science', '🔍', '#8b6ee8', '#f1ecff'),
    (2, 'المحاليل', 'Solutions', '🧪', '#2c95d6', '#e3f2ff'),
    (3, 'المادة وتحولاتها', 'Matter and Its Changes', '🧊', '#21a383', '#e2f7ef'),
    (4, 'الطاقة وتحولاتها', 'Energy and Its Transformations', '⚡', '#e09400', '#fff4d6'),
    (5, 'أجهزة جسمي', 'My Body Systems', '❤️', '#e8604f', '#ffece7'),
]


def load():
    mods = sorted(glob.glob(os.path.join(ROOT, 'content', 'sci', 'l[0-9][0-9].py')))
    return [importlib.import_module('content.sci.' + os.path.basename(m)[:-3]).L for m in mods]


FLASK = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="9" fill="rgba(255,255,255,.16)"/><path d="M13 6h6M14 6v7l-6 10a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V6" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M10.5 20h11l2 3.4a1 1 0 0 1-.9 1.6H9.4a1 1 0 0 1-.9-1.6z" fill="#ff8fb8"/><circle cx="15" cy="17" r="1.3" fill="#ffd36e"/><circle cx="18" cy="14.5" r="1" fill="#ffd36e"/></svg>'


def make_subject():
    ls = load()
    chapters = []
    for u, ut, ue, ic, col, soft in UNITS:
        mine = [L for L in ls if L['unit'] == u]
        if mine:
            chapters.append((1, u, ut, ue, mine))
    S = dict(key='sci', dir='sci', name='العلوم', short='علوم', store='s2', chapters=chapters, sci=True,
             slug=lambda pt, L: '%02d' % int(L['id']), lab=lambda pt, L: os.path.join(ROOT, 'labs', 'sci', '%02d.js' % int(L['id'])),
             covers={1: 'sci-2m-1.jpg'}, booklbl={1: 'ثاني متوسط'},
             blurb='أسلوب العلم وحل المشكلات، والمحاليل والأحماض والقواعد، وحالات المادة وتحولاتها والموائع، والطاقة وتحولاتها، وأجهزة الدوران والمناعة والهضم والتنفس والإخراج.')
    S['all'] = [(c, ct, l, pt) for pt, c, ct, _, ls_ in chapters for l in ls_]
    return S


def head(base, title, desc):
    h = CTX['HEAD'].format(base=base, title=title, desc=desc)
    h = h.replace('<html lang="ar" dir="rtl">', '<html lang="ar" dir="rtl" class="fem lively t-sci">', 1)
    return h.replace('<meta name="theme-color" content="#0b5d57">', '<meta name="theme-color" content="#4b3c9b">', 1)


def bar(S, sections, title):
    G = S['grade']
    links = ''.join('<a href="#%s">%s</a>' % (i, t) for i, t in sections)
    return '<header class="bar"><div class="wrap"><a class="root" href="../../index.html" aria-label="دروسي: الصفحة الرئيسة">دروسي</a><a class="root" href="../index.html" aria-label="كتب %s">%s</a><a class="home" href="index.html" aria-label="فهرس العلوم">%s<span>%s</span></a><nav class="sec" aria-label="%s">%s</nav></div></header>' % (G['name'], G['name'], FLASK, title, 'أقسام الصفحة', links)


def unit_of(u):
    return [x for x in UNITS if x[0] == u][0]


def sh(ic, title, sub=None):
    return '<div class="sh"><h2 data-ic="%s">%s</h2>%s</div>' % (ic, title, '<p>%s</p>' % sub if sub else '')


def lesson_page(S, idx):
    ALL = S['all']
    c, ctitle, L, part = ALL[idx]
    lid = L['id']
    slug = S['slug'](part, L)
    u = unit_of(L['unit'])
    out = [head('../../', 'الدرس %s: %s | العلوم ثاني متوسط | دروسي' % (lid, L['title']), html.escape('درس %s من العلوم للصف الثاني المتوسط: شرح مصوّر ونشاط تفاعلي وأسئلة بتصحيح فوري' % L['title']))]
    out.append(bar(S, [('goals', 'أهدافي'), ('vocab', 'مفرداتي'), ('learn', 'أتعلّم'), ('life', 'من حولي'), ('lab', 'أجرّب'), ('myth', 'حقيقة أم خرافة'), ('quiz', 'أختبر نفسي'), ('sum', 'خريطتي')], 'علوم ثاني متوسط'))
    out.append("""<div class="shero"><div class="wrap">
<div><span class="chap">%s الوحدة %d · %s</span><div class="num"><small style="font-size:.35em;opacity:.85">الدرس</small> %s</div><h1>%s</h1><div class="en">%s</div>
<div class="why"><h2>✨ لماذا ندرسه؟</h2>%s</div></div>
<div class="art">%s</div></div></div>
<main>""" % (u[3], u[0], u[1], lid, L['title'], L['en'], md(L['why']), L['hero']))
    now = ''.join('<li>%s</li>' % inline(x) for x in L['now'])
    out.append("""<section class="band" id="goals"><div class="wrap">%s
<div class="goals"><div class="card"><h3>ما أعرفه من قبل</h3>%s</div><div class="card"><h3>في نهاية الدرس سأستطيع أن:</h3><ul>%s</ul></div></div>
<div class="idea"><h3>🌱 الفكرة الأساسية</h3>%s</div></div></section>""" % (sh('🎯', 'أهدافي في هذا الدرس'), md(L['prev']), now, md(L['idea'])))
    terms = ''.join('<button type="button" class="term" aria-expanded="false"><b>%s</b><i>%s</i><span class="tap">اضغطي لعرض المعنى</span><span class="def">%s</span></button>' % (a, e, inline(d)) for a, e, d in L['vocab'])
    out.append('<section class="band" id="vocab"><div class="wrap">%s<div class="vocab">%s</div></div></section>' % (sh('📖', 'مفرداتي', 'اضغطي على كل بطاقة، وحاولي أن تتذكري المعنى قبل أن يظهر.'), terms))
    steps = []
    for i, st in enumerate(L['steps'], 1):
        body = md(st['body'])
        exh = ''
        if st.get('ex'):
            e = st['ex']
            sol = ''.join('<li hidden>%s</li>' % inline(x) for x in e['sol'])
            ans = '<div class="ans" hidden>%s</div>' % inline(e['ans']) if e.get('ans') else ''
            exh = '<div class="ex"><div class="exq"><b>مثال</b>%s</div><ol class="sol">%s</ol>%s<div class="btns"><button type="button" class="btn p next">ابدئي الحل خطوة بخطوة</button><button type="button" class="btn all">اعرضي الحل كاملًا</button></div></div>' % (inline(e['q']), sol, ans)
        chk = '<div data-check="%s-%d"></div>' % (lid, i) if st.get('check') else ''
        steps.append('<article class="step" id="s%d"><header><span class="n">%d</span><h3>%s</h3></header><div class="body">%s</div>%s%s</article>' % (i, i, st['title'], body, exh, chk))
    out.append('<section class="band" id="learn"><div class="wrap">%s<div class="steps">%s</div></div></section>' % (sh('💡', 'أتعلّم خطوة بخطوة', 'اقرئي كل خطوة وتأملي رسمها، ثم أجيبي عن «تحققي من فهمك» قبل أن تنتقلي.'), ''.join(steps)))
    life = ''.join('<div class="card"><h3>%s %s</h3>%s</div>' % (ic, t, md(b)) for ic, t, b in L['life'])
    out.append('<section class="band" id="life"><div class="wrap">%s<div class="life">%s</div></div></section>' % (sh('🌍', 'العلم من حولي'), life))
    lab = L['lab']
    out.append('<section class="band" id="lab"><div class="wrap">%s<div id="lab-root"></div></div></section>' % sh('🔬', 'مختبري التفاعلي: %s' % lab['title'], inline(lab['goal'])))
    myths = ''.join('<button type="button" class="flip" aria-pressed="false"><span class="fc fr"><span class="kk">هل هذا صحيح؟</span><span class="tt">«%s»</span><span class="tp">اضغطي البطاقة لتعرفي الحقيقة ↺</span></span><span class="fc bk"><span class="kk">✓ الحقيقة العلمية</span><span class="tt">%s</span></span></button>' % (inline(a), inline(b)) for a, b in L['myths'])
    out.append('<section class="band" id="myth"><div class="wrap">%s<div class="flips">%s</div></div></section>' % (sh('🤔', 'حقيقة أم خرافة؟', 'فكّري: هل العبارة صحيحة؟ ثم اقلبي البطاقة.'), myths))
    out.append('<section class="band" id="quiz"><div class="wrap">%s<div id="quiz-root"></div><noscript><p>فعّلي JavaScript في المتصفح لتظهر الأسئلة والأنشطة.</p></noscript></div></section>' % sh('⭐', 'أختبر نفسي', 'اكسبي النجوم الثلاث ووسام الدرس: كل إجابة صحيحة من أول محاولة تقرّبك منه، ومع الخطأ تلميح يساعدك.'))
    core_sub, nodes = L['map']
    mm = '<div class="mmap"><div class="core">%s<small>%s</small></div><div class="br">%s</div></div>' % (L['title'], core_sub, ''.join('<div class="nd" style="--c:%s"><b>%s</b><span>%s</span></div>' % (A.c(col), a, inline(b)) for a, b, col in nodes))
    sm = ''.join('<li>%s</li>' % inline(x) for x in L['summary'])
    prev_t = ALL[idx - 1] if idx > 0 else None
    next_t = ALL[idx + 1] if idx + 1 < len(ALL) else None
    lnk = lambda t_: S['slug'](t_[3], t_[2])
    pa = '<a href="%s.html"><small>الدرس السابق</small><b>%s %s</b></a>' % (lnk(prev_t), prev_t[2]['id'], prev_t[2]['title']) if prev_t else '<a href="index.html"><small>العودة</small><b>رحلتي في العلوم</b></a>'
    na = '<a class="nx" href="%s.html"><small>الدرس التالي</small><b>%s %s</b></a>' % (lnk(next_t), next_t[2]['id'], next_t[2]['title']) if next_t else '<a class="nx" href="index.html"><small>أنهيتِ الدروس 🎉</small><b>رحلتي في العلوم</b></a>'
    out.append('<section class="band" id="sum"><div class="wrap">%s%s<div class="card sum" style="margin-top:16px"><h3 style="margin-bottom:6px">📝 أهم ما في الدرس</h3><ul>%s</ul></div>%s<nav class="pn" aria-label="التنقل بين الدروس">%s%s</nav><footer class="ft">صفحة تعليمية تفاعلية لدرس «%s» من مقرر العلوم للصف الثاني المتوسط (الفصل الدراسي الأول)، بشرح ورسوم وأسئلة أصلية. <a href="index.html">رحلتي في العلوم</a> · <a href="../../index.html">دروسي</a></footer></div></section></main>' % (
        sh('🗺️', 'خريطة الدرس'), mm, sm, A_tip_end(L), pa, na, L['title']))
    checks = {}
    for i, st in enumerate(L['steps'], 1):
        if st.get('check'):
            checks['%s-%d' % (lid, i)] = st['check']
    store = '%s:%s' % (S['store'], slug)
    J, F = CTX['jsdump'], CTX['deep_fix']
    out.append('<script>window.LESSON=%s;window.QUIZ=%s;window.CHECKS=%s;</script>' % (J({'id': lid, 'title': L['title'], 'store': store, 'badge': L['badge']}), J(F(L['quiz'])), J(F(checks))))
    labjs = open(S['lab'](part, L), encoding='utf-8').read()
    out.append('<script>window.LAB=function(root,K){"use strict";\n%s\n};</script>' % labjs)
    out.append('</body></html>\n')
    return CTX['bidi_fix'](''.join(out))


def A_tip_end(L):
    from content.sci.sk import tip
    return tip(L.get('cheer', 'راجعي الخريطة مرة، ثم أغمضي عينيكِ واشرحيها بصوتكِ لنفسكِ. إن استطعتِ، فقد فهمتِ الدرس فعلًا!'), 'smile', 'كلمة من قطرة')


def index_art():
    s = A.blob(210, 160, 150, '#ffffff', 2, .12)
    s += A.flask(120, 250, 1.0, 'pink', .5) + A.bubbles(120, 190, 4, 'white', 4, 10)
    s += A.heart(300, 92, .9) + A.sun(330, 210, 20) + A.drop_mascot(212, 190, 1.25, glasses=True)
    s += A.sparkle(60, 70, 9) + A.sparkle(380, 40, 7, 'pink', .8) + A.sparkle(250, 40, 6, 'white', 1.5)
    s += A.germ(70, 150, 12, 'mint')
    return A.svg(s, 420, 300, 'قطرة رفيقة المختبر مع دورق وقلب وشمس')


def index_page(S):
    ALL, CH = S['all'], S['chapters']
    G = S['grade']
    n_q = sum(len(x[2]['quiz']) for x in ALL)
    out = [head('../../', 'العلوم ثاني متوسط تفاعلية | دروسي', 'دروس العلوم للصف الثاني المتوسط - الفصل الدراسي الأول في صفحات مصوّرة تفاعلية')]
    out.append(bar(S, [('journey', 'رحلتي')] + [('u%d' % c, ct) for _, c, ct, _, _ in CH] + [('study', 'كيف أذاكر؟')], 'العلوم'))
    out.append("""<div class="shero"><div class="wrap"><div style="padding-bottom:26px">
<span class="chap">🔬 %s · الفصل الدراسي الأول</span>
<h1 style="margin-top:10px">العلوم كما تُحَبّ: ألاحظ، أجرّب، ثم أكتشف</h1>
<p style="font-size:17px;opacity:.93;max-width:34em">ثلاثة عشر درسًا مصوّرًا لطالبات الصف الثاني المتوسط: في كل درس رسوم حيّة، ومختبر تفاعلي بمهمّات، وبطاقات «حقيقة أم خرافة»، وأسئلة تكسبين بها النجوم والأوسمة.</p>
<div class="stats"><div><b>%d</b><span>درسًا</span></div><div><b>%d</b><span>مختبرًا تفاعليًّا</span></div><div><b>%d</b><span>سؤالًا</span></div><div><b>%d</b><span>وسامًا تنتظركِ</span></div></div>
</div><div class="art">%s</div></div></div><main>""" % (G['full'], len(ALL), len(ALL), n_q, len(ALL), index_art()))
    st = ''.join('<li data-st="%s:%s" data-n="%d"><a href="%s.html"><span class="dot">%s</span><small>%s</small><span class="js"></span></a></li>' % (S['store'], S['slug'](pt, l), len(l['quiz']), S['slug'](pt, l), l['icon'], l['title']) for c, ct, l, pt in ALL)
    out.append("""<section class="band" id="journey"><div class="wrap">%s<div class="jr"><div class="top"><div><small style="color:var(--mute)">مستواكِ الآن</small><div class="lv" data-level>ابدئي رحلتك من الدرس الأول 🌱</div></div>
<div style="text-align:center"><small style="color:var(--mute)">نجومكِ</small><div class="tot" data-total>0 / %d</div></div><div style="text-align:center"><small style="color:var(--mute)">أوسمتكِ</small><div class="tot" data-ndone>0</div></div></div>
<div class="jb"><i data-jbar></i></div><ol class="journey" data-journey>%s</ol>
<p style="margin:6px 0 0;font-size:14px;color:var(--mute)">مستكشفة ← باحثة ← مخترعة ← عالِمة ← عالِمة متألقة: كل درس تنهين اختباره يمنحكِ وسامه ونجمة إلى ثلاث، وتُحفظ نتائجكِ على جهازكِ.</p></div></div></section>""" % (sh('🧭', 'رحلتي العلمية'), len(ALL) * 3, st))
    for pt_, c, ct, en, ls in CH:
        u = unit_of(c)
        cards = ''.join('<a class="lc" href="%s.html" style="--c:%s"><span class="ln">%s</span><span><b>%s</b><small>🔬 %s</small><span class="stars" data-stars="%s:%s" data-n="%d">☆☆☆</span></span><span class="ic" aria-hidden="true">%s</span></a>' % (
            S['slug'](pt_, l), u[4], l['id'], l['title'], html.escape(l['lab']['title']), S['store'], S['slug'](pt_, l), len(l['quiz']), l['icon']) for l in ls)
        out.append('<section class="band" id="u%d"><div class="wrap"><div class="unit-h"><span class="ui" style="--uc:%s">%s</span><div><h2>الوحدة %d: %s</h2><p dir="ltr" style="text-align:right">%s</p></div></div><div class="lessons">%s</div></div></section>' % (c, u[5], u[3], c, ct, en, cards))
    out.append("""<section class="band" id="study"><div class="wrap">%s<div class="motiv">
<div class="card" style="--c:#8b6ee8"><h3>⏱️ جلسة قصيرة مركّزة</h3><p>ذاكري ٢٥ دقيقة بتركيز كامل، ثم خذي استراحة ٥ دقائق. الجلسات القصيرة المتكررة أبقى في الذاكرة من سهرة طويلة.</p></div>
<div class="card" style="--c:#21a383"><h3>🌿 استراحة نفَس</h3><p>في كل درس زر «استراحة دقيقة» أسفل الشاشة: دقيقة تنفّس هادئ تعيد إليكِ الصفاء والنشاط.</p></div>
<div class="card" style="--c:#e8604f"><h3>🗣️ اشرحيه بصوتكِ</h3><p>بعد كل درس اشرحي خريطته لنفسكِ أو لأختكِ أو صديقتكِ. من تشرح الفكرة تفهمها مرتين.</p></div>
<div class="card" style="--c:#e09400"><h3>⭐ اختبري ثم راجعي</h3><p>أجيبي عن الأسئلة قبل أن تعيدي القراءة؛ الخطأ هنا مفيد لأنه يدلّكِ على ما تحتاجين إليه، والتلميح يساعدكِ.</p></div>
<div class="card" style="--c:#2c95d6"><h3>🔬 جرّبي بيديكِ</h3><p>نفّذي مهمّات المختبر التفاعلي كلها، وغيّري القيم وتوقّعي النتيجة قبل أن تظهر.</p></div>
<div class="card" style="--c:#e86a9a"><h3>💧 ماء ونوم وحركة</h3><p>كوب ماء بجانبكِ، ونوم كافٍ، ومشي خفيف بين الجلسات: كلها تجعل الدماغ أنشط في الفهم والحفظ.</p></div>
</div><footer class="ft" style="padding-top:22px">صفحات تعليمية تفاعلية بشرح ورسوم وأسئلة أصلية، مبنية على موضوعات مقرر العلوم للصف الثاني المتوسط (الفصل الدراسي الأول). <a href="../index.html">%s</a> · <a href="../../index.html">دروسي</a></footer></div></section></main>
</body></html>
""" % (sh('💪', 'كيف أذاكر بنشاط وراحة؟'), G['name']))
    return CTX['bidi_fix'](''.join(out))


def cover_svg():
    """غلاف أصلي لكتاب العلوم (يُحوَّل إلى صورة JPG)."""
    W, H = 420, 547
    s = '<defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#46378f"/><stop offset=".55" stop-color="#6a4fcf"/><stop offset="1" stop-color="#2f9c96"/></linearGradient></defs>'
    s += '<rect width="%d" height="%d" fill="url(#cg)"/>' % (W, H)
    s += A.blob(360, 60, 110, '#ff8fb8', 1, .3) + A.blob(60, 500, 120, '#ffd36e', 3, .25) + A.blob(210, 330, 170, '#ffffff', 5, .12)
    s += A.flask(110, 420, 1.15, 'pink', .5) + A.heart(305, 270, 1.0, cls='') + A.sun(330, 400, 22) + A.drop_mascot(205, 360, 1.35, glasses=True)
    s += A.germ(80, 290, 13, 'mint', cls='') + A.sparkle(60, 230, 10, 'sun') + A.sparkle(370, 180, 8, 'white') + A.sparkle(250, 470, 7, 'sun')
    s += A.tube(345, 440, 70, 22, 'mint', .55)
    s += '<text x="%d" y="92" fill="#fff" font-size="64" text-anchor="middle" class="lbt" font-family="Readex">العلوم</text>' % (W // 2)
    s += '<rect x="96" y="112" width="228" height="38" rx="19" fill="#fff" fill-opacity=".18"/><text x="210" y="138" fill="#fff" font-size="21" text-anchor="middle" font-family="Readex" font-weight="700">الصف الثاني المتوسط</text>'
    s += '<text x="210" y="178" fill="#ffe7a8" font-size="18" text-anchor="middle" font-family="Plex Arabic" font-weight="600">الفصل الدراسي الأول</text>'
    s += '<rect x="0" y="507" width="%d" height="40" fill="#000" fill-opacity=".18"/><text x="210" y="533" fill="#fff" font-size="16" text-anchor="middle" font-family="Plex Arabic" font-weight="600">دروسي · دروس مصوّرة تفاعلية</text>' % W
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d">%s</svg>' % (W, H, W, H, s)
