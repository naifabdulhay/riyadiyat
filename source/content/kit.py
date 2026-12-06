"""أدوات كتابة محتوى الدروس: نصوص عربية مع رياضيات KaTeX بين \\( \\) أو \\[ \\]."""
import re


def md(s):
    """تحويل نص بسيط إلى HTML: فقرات مفصولة بسطر فارغ، وقوائم تبدأ بـ '- '، و**غامق**."""
    if s is None:
        return ''
    s = s.strip('\n')
    blocks = re.split(r'\n\s*\n', s)
    out = []
    for b in blocks:
        b = b.strip()
        if not b:
            continue
        b = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', b)
        if b.startswith('<'):
            out.append(b)
        elif all(l.strip().startswith('- ') for l in b.split('\n')):
            items = ''.join('<li>%s</li>' % l.strip()[2:] for l in b.split('\n'))
            out.append('<ul>%s</ul>' % items)
        else:
            out.append('<p>%s</p>' % b.replace('\n', ' '))
    return '\n'.join(out)


def inline(s):
    return re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s or '')


def concept(title, body):
    return '<div class="concept"><b>مفهوم أساسي: %s</b><div>%s</div></div>' % (title, md(body))


def tbl(head, rows, cls='t'):
    h = ''.join('<th>%s</th>' % x for x in head)
    r = ''.join('<tr>%s</tr>' % ''.join('<td>%s</td>' % c for c in row) for row in rows)
    return '<div class="tw"><table class="%s"><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>' % (cls, h, r)


def step(title, body, ex=None, check=None):
    return dict(title=title, body=body, ex=ex, check=check)


def ex(q, sol, ans=None):
    return dict(q=q, sol=sol, ans=ans)


def mcq(q, o, a, why, hint, fb=None):
    d = dict(t='mcq', q=inline(q), o=[inline(x) for x in o], a=a, why=inline(why), hint=inline(hint))
    if fb:
        d['fb'] = [inline(x) if x else None for x in fb]
    return d


def tf(q, a, why, hint):
    return dict(t='tf', q=inline(q), a=bool(a), why=inline(why), hint=inline(hint))


def short(q, why, hint, t='short', **kw):
    d = dict(t=t, q=inline(q), why=inline(why), hint=inline(hint))
    for k, v in kw.items():
        if v is not None:
            d[k] = v
    if 'mis' in d:
        d['mis'] = [dict((kk, (inline(vv) if kk == 'msg' else vv)) for kk, vv in m.items()) for m in d['mis']]
    return d


def app(q, why, hint, **kw):
    return short(q, why, hint, t='app', **kw)


def order(q, items, why, hint):
    return dict(t='order', q=inline(q), items=[inline(x) for x in items], why=inline(why), hint=inline(hint))


import math as _m

_C = {'c1': 'var(--teal-mid)', 'c2': 'var(--coral)', 'c3': 'var(--blue)', 'c4': 'var(--violet)', 'c5': 'var(--gold)', 'mute': 'var(--mute)', 'bad': 'var(--bad)', 'ok': 'var(--ok)'}


def graph(items, view=(-6, 6, -6, 6), w=280, h=230, cap=None, grid=1):
    """رسم بياني ثابت صغير (SVG) داخل الشرح.
    items: dict مع أحد المفاتيح: f (دالة)، p (fx, fy, t0, t1)، pt (x, y)، v (خط رأسي)، h (خط أفقي)، t (x, y, نص)، seg (x1,y1,x2,y2)."""
    x0, x1, y0, y1 = view
    X = lambda x: (x - x0) / (x1 - x0) * w
    Y = lambda y: h - (y - y0) / (y1 - y0) * h
    out = []
    g = []
    k = _m.ceil(x0 / grid) * grid
    while k <= x1 + 1e-9:
        g.append('M%.1f 0V%d' % (X(k), h)); k += grid
    k = _m.ceil(y0 / grid) * grid
    while k <= y1 + 1e-9:
        g.append('M0 %.1fH%d' % (Y(k), w)); k += grid
    out.append('<path d="%s" stroke="var(--grid)" stroke-width="1" fill="none"/>' % ''.join(g))
    out.append('<path d="M0 %.1fH%d M%.1f 0V%d" stroke="var(--axis)" stroke-width="1.3" fill="none"/>' % (Y(0), w, X(0), h))
    out.append('<text x="%d" y="%.1f" class="ax">x</text><text x="%.1f" y="12" class="ax">y</text>' % (w - 10, Y(0) - 5, X(0) + 5))
    for it in items:
        c = _C.get(it.get('c', 'c1'), it.get('c', 'c1'))
        dash = ' stroke-dasharray="6 5"' if it.get('dash') else ''
        sw = it.get('w', 2.6)
        if 'f' in it or 'p' in it:
            pts = []
            segs = []
            if 'f' in it:
                a, b = it.get('from', x0), it.get('to', x1)
                n = 400
                samples = []
                for i in range(n + 1):
                    x = a + (b - a) * i / n
                    try:
                        y = it['f'](x)
                    except (ValueError, ZeroDivisionError, OverflowError):
                        y = None
                    samples.append((x, y))
            else:
                fx, fy, t0, t1 = it['p']
                samples = [(fx(t0 + (t1 - t0) * i / 400), fy(t0 + (t1 - t0) * i / 400)) for i in range(401)]
            prev = None
            for x, y in samples:
                if y is None or isinstance(y, complex) or not _m.isfinite(y):
                    if pts: segs.append(pts); pts = []
                    prev = None; continue
                if prev is not None and abs(y - prev) > (y1 - y0) * 0.8 or (prev is not None and it.get('jump') and abs(y - prev) > it['jump']):
                    if pts: segs.append(pts); pts = []
                yy = max(-h, min(2 * h, Y(y)))
                pts.append('%.1f,%.1f' % (X(x), yy)); prev = y
            if pts: segs.append(pts)
            d = ''.join('M' + ' L'.join(s) for s in segs if len(s) > 1)
            out.append('<path d="%s" stroke="%s" stroke-width="%s" fill="none" stroke-linecap="round" stroke-linejoin="round"%s/>' % (d, c, sw, dash))
        elif 'pt' in it:
            x, y = it['pt']
            fill = 'var(--paper)' if it.get('hollow') else c
            out.append('<circle cx="%.1f" cy="%.1f" r="4.5" fill="%s" stroke="%s" stroke-width="2"/>' % (X(x), Y(y), fill, c))
        elif 'v' in it:
            out.append('<path d="M%.1f 0V%d" stroke="%s" stroke-width="1.6" stroke-dasharray="6 5" fill="none"/>' % (X(it['v']), h, c))
        elif 'h' in it:
            out.append('<path d="M0 %.1fH%d" stroke="%s" stroke-width="1.6" stroke-dasharray="6 5" fill="none"/>' % (Y(it['h']), w, c))
        elif 'seg' in it:
            a1, b1, a2, b2 = it['seg']
            out.append('<path d="M%.1f %.1fL%.1f %.1f" stroke="%s" stroke-width="%s" fill="none"%s/>' % (X(a1), Y(b1), X(a2), Y(b2), c, sw, dash))
        elif 't' in it:
            x, y, s = it['t']
            out.append('<text x="%.1f" y="%.1f" fill="%s" class="lb" text-anchor="%s">%s</text>' % (X(x), Y(y), c, it.get('anchor', 'middle'), s))
    if cap:
        cap_html = re.sub(r'[A-Za-z0-9(\[⟦√−\-][A-Za-z0-9()\[\]=+−\-.,²³ˣ√/|⟦⟧₁₂½· ]*[A-Za-z0-9)\]²³ˣ⟧|]|[A-Za-z0-9]', lambda m: '<span class="ltr">%s</span>' % m.group(0), cap)
    svg = '<svg viewBox="0 0 %d %d" width="%d" height="%d" class="mini" dir="ltr" role="img" aria-label="%s">%s</svg>' % (w, h, w, h, cap or 'تمثيل بياني', ''.join(out))
    return '<figure class="mg">%s%s</figure>' % (svg, '<figcaption>%s</figcaption>' % cap_html if cap else '')


def graphs(*figs):
    return '<div class="minis">%s</div>' % ''.join(figs)


# ---------- أنواع أسئلة إضافية ----------
def multi(q, o, a, why, hint):
    """اختيار أكثر من إجابة؛ a قائمة أرقام الخيارات الصحيحة."""
    return dict(t='multi', q=inline(q), o=[inline(x) for x in o], a=list(a), why=inline(why), hint=inline(hint))


def match(q, l, r, why, hint):
    """مطابقة: العنصر l[i] يطابق r[i]."""
    return dict(t='match', q=inline(q), l=[inline(x) for x in l], r=[inline(x) for x in r], why=inline(why), hint=inline(hint))


def B(**kw):
    """فراغ: num/tol أو acc أو fx (إدخال)، أو o مع a (قائمة منسدلة نصية)."""
    return kw


def fill(q, text, blanks, why, hint):
    """نص فيه فراغات [[0]] و [[1]] ...؛ لا تضع الفراغ داخل رموز الرياضيات."""
    return dict(t='fill', q=inline(q), text=inline(text), b=blanks, why=inline(why), hint=inline(hint))


def classify(q, cats, items, why, hint):
    """تصنيف: items قائمة (نص، رقم الفئة)."""
    return dict(t='classify', q=inline(q), c=[inline(x) for x in cats], items=[[inline(a), b] for a, b in items], why=inline(why), hint=inline(hint))


def point(q, target, why, hint, view=(-6, 6, -6, 6), curves=None, params=None, pts=None, segs=None, tol=0.3, snap=0.5, equal=True, holes=None, **kw):
    """حدّد نقطة على الرسم. المنحنيات بصيغة المقيّم: مثل 'x^2-2' أو params [('3cos(t)','3sin(t)',0,360)] (الزوايا بالدرجات)."""
    d = dict(t='point', q=inline(q), target=list(target), why=inline(why), hint=inline(hint), view=list(view), tol=tol, snap=snap, equal=equal)
    if curves: d['curves'] = curves
    if params: d['params'] = [list(p) for p in params]
    if pts: d['pts'] = [list(p) for p in pts]
    if segs: d['segs'] = [list(p) for p in segs]
    if holes: d['holes'] = [list(p) for p in holes]
    for k2, v2 in kw.items():
        if v2 is not None: d[k2] = v2
    return d


def error(q, steps, bad, why, hint, fb=None):
    """اكتشف الخطأ: steps خطوات حل، bad رقم الخطوة الخاطئة (من صفر)."""
    d = dict(t='error', q=inline(q), steps=[inline(x) for x in steps], bad=bad, why=inline(why), hint=inline(hint))
    if fb: d['fb'] = [inline(x) if x else None for x in fb]
    return d
