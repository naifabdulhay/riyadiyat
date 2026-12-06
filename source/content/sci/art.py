"""رسوم SVG مصوّرة لدروس العلوم: ألوان هادئة منشّطة، وحركة خفيفة."""
import math as _m
import re

C = dict(ink='#2d2552', lav='#8b6ee8', lav2='#d9ccff', mint='#2fb490', mint2='#c4f0df', sun='#f7b538', sun2='#ffe7a8',
         coral='#f2716b', coral2='#ffd3cc', sky='#4aa8f0', sky2='#d3ebff', pink='#ff8fb8', pink2='#ffdbe9', water='#86cdf5',
         leaf='#58bd6a', leaf2='#bfe9c4', soil='#b07b4f', soil2='#e2b98f', red='#e5484d', red2='#ffc9cb', blue='#4b7fe8',
         blue2='#cddcff', glass='#eef8ff', white='#ffffff', grey='#b8b3cc', choc='#7a4a2a')
OL = 'stroke="%s" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"' % C['ink']
OLt = 'stroke="%s" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"' % C['ink']


def c(k):
    return C.get(k, k)


def svg(inner, w=420, h=300, label='رسم توضيحي', cls=''):
    return '<svg viewBox="0 0 %d %d" role="img" aria-label="%s" class="%s" xmlns="http://www.w3.org/2000/svg">%s</svg>' % (w, h, label, cls, inner)


def fig(inner, w=420, h=260, cap=None, bg='lav'):
    """رسم داخل الشرح بخلفية فاتحة مستديرة (يعمل في الوضعين الفاتح والداكن)."""
    back = '<rect x="0" y="0" width="%d" height="%d" rx="22" fill="%s"/>' % (w, h, {'lav': '#f4f0ff', 'mint': '#e9faf3', 'sun': '#fff7e2', 'sky': '#eaf5ff', 'pink': '#fff0f6', 'coral': '#fff1ee'}.get(bg, bg))
    s = svg(back + inner, w, h, cap or 'رسم توضيحي')
    return '<figure class="sfig">%s%s</figure>' % (s, '<figcaption>%s</figcaption>' % cap if cap else '')


def figrow(*f):
    return '<div class="sfigs">%s</div>' % ''.join(f)


def g(inner, tr='', cls=''):
    return '<g%s%s>%s</g>' % (' transform="%s"' % tr if tr else '', ' class="%s"' % cls if cls else '', inner)


def iso(s):
    """يعزل النص العربي داخل SVG ذي الاتجاه من اليسار (حتى تبقى مواضع المحاذاة فيزيائية)."""
    return '\u2067%s\u2069' % s if re.search('[\u0600-\u06ff]', s) else s


def t(x, y, s, col='ink', size=15, anchor='middle', bold=False, cls='lb'):
    s = iso(s)
    return '<text x="%.1f" y="%.1f" fill="%s" font-size="%d" text-anchor="%s" class="%s"%s>%s</text>' % (x, y, c(col), size, anchor, 'lbt' if bold else cls, '', s)


def tag(x, y, s, col='lav', size=14, w=None):
    """لافتة نصية بخلفية ملونة."""
    w = w or (len(s) * size * 0.56 + 20)
    return '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="%s"/>' % (x - w / 2, y - size * 0.95, w, size * 1.6, size * 0.8, c(col)) + t(x, y + size * 0.28, s, 'white', size)


def circ(x, y, r, fill, extra='', ol=True, cls=''):
    return '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s" %s%s%s/>' % (x, y, r, c(fill), OL if ol else '', (' ' + extra) if extra else '', ' class="%s"' % cls if cls else '')


def rect(x, y, w, h, fill, rx=8, ol=True, extra=''):
    return '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="%s" %s %s/>' % (x, y, w, h, rx, c(fill), OL if ol else '', extra)


def path(d, fill='none', ol=True, extra='', cls=''):
    return '<path d="%s" fill="%s" %s %s%s/>' % (d, c(fill), OL if ol else '', extra, ' class="%s"' % cls if cls else '')


def line(x1, y1, x2, y2, col='ink', w=2.2, dash=False, cls=''):
    return '<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="%s" stroke-linecap="round"%s%s/>' % (x1, y1, x2, y2, c(col), w, ' stroke-dasharray="6 6"' if dash else '', ' class="%s"' % cls if cls else '')


def arrow(x1, y1, x2, y2, col='coral', w=3, head=10, cls=''):
    a = _m.atan2(y2 - y1, x2 - x1)
    p = [(x2, y2), (x2 - head * _m.cos(a - .45), y2 - head * _m.sin(a - .45)), (x2 - head * _m.cos(a + .45), y2 - head * _m.sin(a + .45))]
    return '<g%s>%s<polygon points="%s" fill="%s"/></g>' % (' class="%s"' % cls if cls else '', line(x1, y1, x2 - (head * .6) * _m.cos(a), y2 - (head * .6) * _m.sin(a), col, w), ' '.join('%.1f,%.1f' % q for q in p), c(col))


def curve_arrow(d, col='coral', w=3, cls=''):
    return '<path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" marker-end="url(#ah-%s)"%s/>' % (d, c(col), w, col, ' class="%s"' % cls if cls else '')


def defs_arrows(*cols):
    m = ''.join('<marker id="ah-%s" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="%s"/></marker>' % (k, c(k)) for k in cols)
    return '<defs>%s</defs>' % m


def blob(cx, cy, r, fill, seed=1, op=1):
    pts = []
    for i in range(8):
        a = i * _m.pi / 4
        rr = r * (1 + 0.13 * _m.sin(seed * 2.1 + i * 1.7))
        pts.append((cx + rr * _m.cos(a), cy + rr * 0.82 * _m.sin(a)))
    d = 'M%.1f,%.1f ' % pts[0]
    for i in range(8):
        p0, p1 = pts[i], pts[(i + 1) % 8]
        mx, my = (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2
        d += 'Q%.1f,%.1f %.1f,%.1f ' % (p0[0], p0[1], mx, my)
    d += 'Q%.1f,%.1f %.1f,%.1f Z' % (pts[0][0], pts[0][1], (pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2)
    return '<path d="%s" fill="%s" opacity="%s"/>' % (d, c(fill), op)


def sparkle(x, y, s=8, col='sun', delay=0):
    d = 'M%.1f %.1fQ%.1f %.1f %.1f %.1fQ%.1f %.1f %.1f %.1fQ%.1f %.1f %.1f %.1fQ%.1f %.1f %.1f %.1fZ' % (
        x, y - s, x, y, x + s, y, x, y, x, y + s, x, y, x - s, y, x, y, x, y - s)
    return '<path d="%s" fill="%s" class="a-twk" style="animation-delay:%.1fs"/>' % (d, c(col), delay)


def bubbles(x, y, n=4, col='white', r=4, spread=18, dur=3.2):
    out = []
    for i in range(n):
        out.append('<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s" fill-opacity=".85" stroke="%s" stroke-width="1" stroke-opacity=".35" class="a-bub" style="animation-delay:%.2fs;animation-duration:%.1fs"/>' % (
            x + spread * _m.sin(i * 2.3), y, r * (0.7 + 0.5 * ((i * 37) % 10) / 10), c(col), C['ink'], i * dur / n, dur))
    return ''.join(out)


def beaker(x, y, w=110, h=130, level=.6, liq='water', marks=True, parts=None):
    """كأس زجاجية: (x, y) الزاوية العليا اليسرى."""
    lt = y + h - h * level
    out = ['<path d="M%.1f %.1f L%.1f %.1f Q%.1f %.1f %.1f %.1f L%.1f %.1f Q%.1f %.1f %.1f %.1f L%.1f %.1f" fill="%s" fill-opacity=".7" stroke="none"/>' % (
        x + 4, lt, x + 4, y + h - 10, x + 4, y + h, x + 14, y + h, x + w - 14, y + h, x + w - 4, y + h, x + w - 4, y + h - 10, x + w - 4, lt, c(liq))]
    out.append('<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="4" fill="%s" opacity=".9"/>' % (x + w / 2, lt, w / 2 - 4, c(liq)))
    if parts:
        out.append(parts)
    out.append('<path d="M%.1f %.1f L%.1f %.1f Q%.1f %.1f %.1f %.1f L%.1f %.1f Q%.1f %.1f %.1f %.1f L%.1f %.1f" fill="%s" fill-opacity=".25" %s/>' % (
        x - 6, y - 4, x, y + 6, x, y + h, x + 12, y + h, x + w - 12, y + h, x + w, y + h, x + w, y, x + w + 2, y - 4, C['glass'], OL))
    if marks:
        for i in range(1, 4):
            yy = y + h - i * h / 4.3
            out.append(line(x + w - 22, yy, x + w - 8, yy, 'ink', 1.6))
    out.append(line(x + 12, y + 16, x + 12, y + h - 22, 'white', 4))
    return ''.join(out)


def flask(x, y, s=1.0, liq='lav', level=.45):
    """دورق مخروطي؛ (x, y) منتصف القاعدة."""
    w, h, nw, nh = 100 * s, 120 * s, 26 * s, 38 * s
    yl = y - h * level * 0.85
    k = (y - yl) / (h - nh)
    half = nw / 2 + (w / 2 - nw / 2) * (1 - k)
    liqd = 'M%.1f %.1f L%.1f %.1f Q%.1f %.1f %.1f %.1f L%.1f %.1f Q%.1f %.1f %.1f %.1f Z' % (
        x - half, yl, x - w / 2 + 6, y - 6, x - w / 2, y, x - w / 2 + 12, y, x + w / 2 - 12, y, x + w / 2, y, x + w / 2 - 6, y - 6) + ' L%.1f %.1f Z' % (x + half, yl)
    body = 'M%.1f %.1f L%.1f %.1f L%.1f %.1f Q%.1f %.1f %.1f %.1f L%.1f %.1f Q%.1f %.1f %.1f %.1f L%.1f %.1f L%.1f %.1f' % (
        x - nw / 2, y - h, x - nw / 2, y - h + nh, x - w / 2 + 6, y - 6, x - w / 2, y, x - w / 2 + 12, y, x + w / 2 - 12, y, x + w / 2, y, x + w / 2 - 6, y - 6, x + nw / 2, y - h + nh, x + nw / 2, y - h)
    return ('<path d="%s" fill="%s" fill-opacity=".8"/>' % (liqd, c(liq)) +
            '<path d="%s" fill="%s" fill-opacity=".25" %s/>' % (body, C['glass'], OL) +
            '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="3" fill="%s" %s/>' % (x - nw / 2 - 4, y - h - 6, nw + 8, 8 * s, C['white'], OL) +
            line(x - w / 2 + 18, y - 14, x - nw / 2 - 2, y - h + nh + 14, 'white', 4))


def tube(x, y, h=110, w=26, liq='coral', level=.5, ol=True):
    """أنبوب اختبار؛ (x, y) منتصف الفوهة."""
    r = w / 2
    lt = y + h - h * level
    return ('<path d="M%.1f %.1f L%.1f %.1f A%.1f %.1f 0 0 0 %.1f %.1f L%.1f %.1f Z" fill="%s"/>' % (x - r + 3, lt, x - r + 3, y + h - r, r - 3, r - 3, x + r - 3, y + h - r, x + r - 3, lt, c(liq)) +
            '<path d="M%.1f %.1f L%.1f %.1f A%.1f %.1f 0 0 0 %.1f %.1f L%.1f %.1f" fill="%s" fill-opacity=".25" %s/>' % (x - r, y, x - r, y + h - r, r, r, x + r, y + h - r, x + r, y, C['glass'], OL) +
            '<rect x="%.1f" y="%.1f" width="%.1f" height="6" rx="3" fill="%s" %s/>' % (x - r - 4, y - 4, w + 8, C['white'], OL) +
            line(x - r + 6, y + 10, x - r + 6, y + h - r - 6, 'white', 3))


def flame(x, y, s=1.0):
    """لهب؛ (x, y) قاعدة اللهب."""
    o = 'M%.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f Z' % (
        x, y, x - 22 * s, y, x - 20 * s, y - 30 * s, x, y - 56 * s, x + 20 * s, y - 30 * s, x + 22 * s, y, x, y)
    i = 'M%.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f Z' % (
        x, y, x - 11 * s, y, x - 10 * s, y - 16 * s, x, y - 30 * s, x + 10 * s, y - 16 * s, x + 11 * s, y, x, y)
    return '<g class="a-flick"><path d="%s" fill="%s" %s/><path d="%s" fill="%s"/></g>' % (o, C['coral'], OLt, i, C['sun'])


def burner(x, y, s=1.0):
    return (rect(x - 30 * s, y, 60 * s, 16 * s, 'grey', 6) + rect(x - 12 * s, y - 22 * s, 24 * s, 24 * s, 'lav2', 4) + flame(x, y - 24 * s, 0.9 * s))


def thermo(x, y, h=150, level=.5, col='red'):
    """مقياس حرارة؛ (x, y) قمة الأنبوب."""
    hh = (h - 30) * level
    return (rect(x - 9, y, 18, h - 18, 'white', 9) +
            '<rect x="%.1f" y="%.1f" width="8" height="%.1f" rx="4" fill="%s"/>' % (x - 4, y + h - 26 - hh, hh + 8, c(col)) +
            circ(x, y + h - 10, 15, col) + ''.join(line(x + 9, y + 14 + k * (h - 50) / 5, x + 16, y + 14 + k * (h - 50) / 5, 'ink', 1.6) for k in range(6)))


def drop_mascot(x, y, s=1.0, mood='smile', col='sky', glasses=False):
    """قطرة: رفيقة المختبر (شخصية أصلية). (x, y) مركز الجسم."""
    d = 'M%.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f A%.1f %.1f 0 1 1 %.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f Z' % (
        x, y - 46 * s, x + 10 * s, y - 30 * s, x + 30 * s, y - 14 * s, x + 30 * s, y + 6 * s, 30 * s, 30 * s, x - 30 * s, y + 6 * s, x - 30 * s, y - 14 * s, x - 10 * s, y - 30 * s, x, y - 46 * s)
    eyes = ''.join('<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="%s"/><circle cx="%.1f" cy="%.1f" r="%.1f" fill="#fff"/>' % (
        x + dx * s, y + 2 * s, 4.2 * s, 5.4 * s, C['ink'], x + dx * s + 1.4 * s, y + 0.2 * s, 1.6 * s) for dx in (-10, 10))
    cheeks = ''.join('<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="%s" opacity=".75"/>' % (x + dx * s, y + 13 * s, 5 * s, 3 * s, C['pink']) for dx in (-17, 17))
    mouth = {'smile': 'M%.1f %.1f Q%.1f %.1f %.1f %.1f' % (x - 6 * s, y + 13 * s, x, y + 20 * s, x + 6 * s, y + 13 * s),
             'wow': 'M%.1f %.1f a%.1f %.1f 0 1 0 0.1 0' % (x, y + 13 * s, 3.4 * s, 3.4 * s)}[mood]
    gl = ''
    if glasses:
        gl = ''.join('<circle cx="%.1f" cy="%.1f" r="%.1f" fill="#fff" fill-opacity=".35" stroke="%s" stroke-width="%.1f"/>' % (x + dx * s, y + 2 * s, 9 * s, C['ink'], 2 * s) for dx in (-11, 11)) + line(x - 2 * s, y + 2 * s, x + 2 * s, y + 2 * s, 'ink', 2 * s)
    return ('<g class="a-float"><path d="%s" fill="%s" %s/>' % (d, c(col), OL) +
            '<path d="M%.1f %.1f Q%.1f %.1f %.1f %.1f" stroke="#fff" stroke-width="%.1f" fill="none" stroke-linecap="round" opacity=".8"/>' % (x - 20 * s, y - 2 * s, x - 20 * s, y - 16 * s, x - 9 * s, y - 28 * s, 4 * s) +
            eyes + gl + cheeks + '<path d="%s" stroke="%s" stroke-width="%.1f" fill="%s" stroke-linecap="round"/></g>' % (mouth, C['ink'], 2.2 * s, 'none' if mood == 'smile' else C['ink']))


def mascot_icon(mood='smile'):
    return svg(drop_mascot(30, 34, 0.62, mood), 60, 60, 'قطرة')


def magnifier(x, y, r=26, ang=45):
    a = _m.radians(ang)
    hx, hy = x + (r + 4) * _m.cos(a), y + (r + 4) * _m.sin(a)
    return (line(hx, hy, hx + 30 * _m.cos(a), hy + 30 * _m.sin(a), 'ink', 9) + line(hx, hy, hx + 30 * _m.cos(a), hy + 30 * _m.sin(a), 'lav', 5) +
            circ(x, y, r, 'sky2', 'fill-opacity=".55"') + '<path d="M%.1f %.1f A%.1f %.1f 0 0 1 %.1f %.1f" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>' % (x - r * .55, y - r * .2, r * .6, r * .6, x - r * .1, y - r * .6))


def pot(x, y, s=1.0, plant_h=60, leaves=3, col='coral'):
    """أصيص بنبتة؛ (x, y) منتصف قاعدة الأصيص."""
    w, h = 54 * s, 44 * s
    out = path('M%.1f %.1f L%.1f %.1f L%.1f %.1f L%.1f %.1f Z' % (x - w / 2, y - h, x + w / 2, y - h, x + w / 2 - 8 * s, y, x - w / 2 + 8 * s, y), col)
    out += rect(x - w / 2 - 5 * s, y - h - 8 * s, w + 10 * s, 12 * s, col, 4)
    top = y - h - 8 * s
    if plant_h > 0:
        out = path('M%.1f %.1f Q%.1f %.1f %.1f %.1f' % (x, top, x - 4 * s, top - plant_h / 2, x, top - plant_h), extra='stroke="%s" stroke-width="%.1f"' % (C['leaf'], 4 * s), ol=False) + out
        for i in range(leaves):
            yy = top - plant_h * (i + 1) / (leaves + 0.6)
            sd = 1 if i % 2 else -1
            lw = 18 * s * (1 - i * 0.12)
            out = path('M%.1f %.1f Q%.1f %.1f %.1f %.1f Q%.1f %.1f %.1f %.1f Z' % (x, yy, x + sd * lw * .5, yy - lw * .9, x + sd * lw * 1.3, yy - lw * .4, x + sd * lw * .6, yy + lw * .2, x, yy), 'leaf') + out
        out = circ(x, top - plant_h - 3 * s, 7 * s, 'pink') + out
    return out


def particles(x, y, w, h, mode='liquid', col='lav', n=None, r=7, seed=3, anim=True):
    """جسيمات المادة في صندوق: صلبة منتظمة، سائلة متقاربة، غازية متباعدة."""
    out = []
    if mode == 'solid':
        cols = int(w // (2 * r + 2)); rows = int(h // (2 * r + 2))
        for i in range(rows):
            for j in range(cols):
                out.append(circ(x + r + 1 + j * (2 * r + 2), y + h - r - 1 - i * (2 * r + 2), r, col, cls='a-twk' if False else ''))
    else:
        n = n or (int(w * h / (r * r * (7 if mode == 'liquid' else 30))))
        k = seed
        for i in range(n):
            k = (k * 1103515245 + 12345) % 2147483648
            px = x + r + (k % 1000) / 1000 * (w - 2 * r)
            k = (k * 1103515245 + 12345) % 2147483648
            if mode == 'liquid':
                py = y + h - r - (k % 1000) / 1000 * (h * 0.55)
            else:
                py = y + r + (k % 1000) / 1000 * (h - 2 * r)
            out.append(circ(px, py, r, col, cls=('a-float' if mode == 'gas' and anim and i % 2 else ('a-float2' if mode == 'gas' and anim else ''))))
    return ''.join(out)


def sun(x, y, r=26):
    rays = ''.join(line(x + (r + 8) * _m.cos(a), y + (r + 8) * _m.sin(a), x + (r + 18) * _m.cos(a), y + (r + 18) * _m.sin(a), 'sun', 4) for a in [k * _m.pi / 6 for k in range(12)])
    return '<g class="a-spin">%s</g>' % rays + circ(x, y, r, 'sun')


def cloud(x, y, s=1.0, col='white'):
    return path('M%.1f %.1f a%.1f %.1f 0 0 1 %.1f %.1f a%.1f %.1f 0 0 1 %.1f %.1f a%.1f %.1f 0 0 1 %.1f %.1f a%.1f %.1f 0 0 1 %.1f %.1f Z' % (
        x, y, 16 * s, 16 * s, 22 * s, -14 * s, 20 * s, 20 * s, 36 * s, 4 * s, 14 * s, 14 * s, 10 * s, 24 * s, 2 * s, 2 * s, -66 * s, -14 * s), col)


def germ(x, y, r=16, col='mint', spikes=10, cls='a-float'):
    sp = ''.join(line(x + r * _m.cos(a), y + r * _m.sin(a), x + (r + 7) * _m.cos(a), y + (r + 7) * _m.sin(a), 'ink', 2.2) + circ(x + (r + 8) * _m.cos(a), y + (r + 8) * _m.sin(a), 2.8, col)
                 for a in [k * 2 * _m.pi / spikes for k in range(spikes)])
    eyes = ''.join('<circle cx="%.1f" cy="%.1f" r="2.4" fill="%s"/>' % (x + dx, y - 2, C['ink']) for dx in (-5, 5))
    return '<g class="%s">%s%s%s<path d="M%.1f %.1f q5 -4 10 0" stroke="%s" stroke-width="2" fill="none"/></g>' % (cls, sp, circ(x, y, r, col), eyes, x - 5, y + 7, C['ink'])


def bacterium(x, y, w=40, col='sun', ang=0):
    return '<g transform="rotate(%d %.1f %.1f)" class="a-float2">%s%s</g>' % (ang, x, y, rect(x - w / 2, y - 9, w, 18, col, 9), ''.join(line(x - w / 2 + 6 + i * 9, y + 9, x - w / 2 + 3 + i * 9, y + 15, 'ink', 1.6) for i in range(int(w / 9))))


def heart(x, y, s=1.0, col='red', cls='a-pulse'):
    d = 'M%.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f Z' % (
        x, y + 30 * s, x - 34 * s, y + 6 * s, x - 40 * s, y - 14 * s, x - 26 * s, y - 26 * s,
        x - 14 * s, y - 36 * s, x - 2 * s, y - 28 * s, x, y - 18 * s,
        x + 2 * s, y - 28 * s, x + 14 * s, y - 36 * s, x + 26 * s, y - 26 * s,
        x + 40 * s, y - 14 * s, x + 34 * s, y + 6 * s, x, y + 30 * s)
    return '<g class="%s"><path d="%s" fill="%s" %s/><path d="M%.1f %.1f q-8 2 -10 12" stroke="#fff" stroke-width="%.1f" fill="none" stroke-linecap="round" opacity=".75"/></g>' % (cls, d, c(col), OL, x - 22 * s, y - 20 * s, 4 * s)


def rbc(x, y, r=11, ang=0):
    return '<g transform="rotate(%d %.1f %.1f)"><ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="%s" %s/><ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#c22f36" opacity=".55"/></g>' % (
        ang, x, y, x, y, r, r * 0.72, C['red'], OLt, x, y, r * 0.45, r * 0.28)


def wbc(x, y, r=15, col='lav2'):
    return circ(x, y, r, col) + path('M%.1f %.1f q6 -8 12 0 q4 6 -4 10 q-10 2 -8 -10z' % (x - 7, y - 2), 'lav', ol=False)


def shield(x, y, s=1.0, col='mint'):
    d = 'M%.1f %.1f L%.1f %.1f L%.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f L%.1f %.1f Z' % (
        x, y - 40 * s, x + 34 * s, y - 28 * s, x + 32 * s, y + 4 * s, x + 30 * s, y + 26 * s, x + 12 * s, y + 38 * s, x, y + 44 * s,
        x - 12 * s, y + 38 * s, x - 30 * s, y + 26 * s, x - 32 * s, y + 4 * s, x - 34 * s, y - 28 * s)
    return path(d, col) + path('M%.1f %.1f l%.1f %.1f l%.1f %.1f' % (x - 13 * s, y + 2 * s, 10 * s, 11 * s, 19 * s, -24 * s), extra='stroke="#fff" stroke-width="%.1f"' % (6 * s), ol=False)


def bulb(x, y, s=1.0, on=True):
    glow = '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s" opacity=".35" class="a-twk"/>' % (x, y, 36 * s, C['sun']) if on else ''
    return (glow + circ(x, y, 22 * s, 'sun2' if on else 'white') + rect(x - 11 * s, y + 18 * s, 22 * s, 16 * s, 'grey', 3) +
            path('M%.1f %.1f l5 -9 l5 9 l5 -9 l5 9' % (x - 10 * s, y + 6 * s), extra='stroke="%s" stroke-width="2"' % C['coral'], ol=False))


def battery(x, y, s=1.0, lvl=.75):
    return (rect(x, y, 70 * s, 34 * s, 'white', 7) + rect(x + 70 * s, y + 10 * s, 7 * s, 14 * s, 'ink', 2, ol=False) +
            '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="4" fill="%s"/>' % (x + 5 * s, y + 5 * s, (60 * s) * lvl, 24 * s, C['mint']) +
            path('M%.1f %.1f l-8 12 h8 l-6 12 l14 -16 h-8 l6 -8z' % (x + 38 * s, y + 4 * s), 'sun', ol=False))


def bolt(x, y, s=1.0, col='sun'):
    return path('M%.1f %.1f l%.1f %.1f h%.1f l%.1f %.1f l%.1f %.1f h%.1f z' % (x, y, -14 * s, 26 * s, 12 * s, -8 * s, 22 * s, 24 * s, -30 * s, -12 * s), col)


def apple(x, y, s=1.0, col='red'):
    return (path('M%.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f Z' % (
        x, y - 14 * s, x - 10 * s, y - 22 * s, x - 30 * s, y - 16 * s, x - 26 * s, y + 4 * s, x - 22 * s, y + 24 * s, x - 6 * s, y + 28 * s, x, y + 22 * s,
        x + 6 * s, y + 28 * s, x + 22 * s, y + 24 * s, x + 26 * s, y + 4 * s, x + 30 * s, y - 16 * s, x + 10 * s, y - 22 * s, x, y - 14 * s), col) +
            line(x, y - 14 * s, x + 3 * s, y - 26 * s, 'choc', 3) + path('M%.1f %.1f q10 -10 18 -2 q-10 8 -18 2z' % (x + 3 * s, y - 22 * s), 'leaf'))


def turbine(x, y, s=1.0):
    blades = ''.join('<path d="M%.1f %.1f Q%.1f %.1f %.1f %.1f Q%.1f %.1f %.1f %.1f Z" fill="#fff" %s transform="rotate(%d %.1f %.1f)"/>' % (
        x, y, x + 8 * s, y - 20 * s, x, y - 62 * s, x - 6 * s, y - 20 * s, x, y, OLt, a, x, y) for a in (0, 120, 240))
    return (path('M%.1f %.1f L%.1f %.1f L%.1f %.1f L%.1f %.1f Z' % (x - 3 * s, y, x + 3 * s, y, x + 7 * s, y + 110 * s, x - 7 * s, y + 110 * s), 'white') +
            '<g class="a-spinf" style="transform-origin:%.1fpx %.1fpx;transform-box:view-box">%s</g>' % (x, y, blades) + circ(x, y, 6 * s, 'lav'))


def house(x, y, s=1.0, lit=True):
    return (rect(x - 30 * s, y - 40 * s, 60 * s, 40 * s, 'white', 3) + path('M%.1f %.1f L%.1f %.1f L%.1f %.1f Z' % (x - 38 * s, y - 38 * s, x, y - 66 * s, x + 38 * s, y - 38 * s), 'coral') +
            rect(x - 20 * s, y - 30 * s, 16 * s, 14 * s, 'sun' if lit else 'sky2', 2) + rect(x + 6 * s, y - 24 * s, 14 * s, 24 * s, 'lav2', 2))


def bone(x, y, s=1.0, ang=0):
    return '<g transform="rotate(%d %.1f %.1f)">%s%s%s%s%s</g>' % (ang, x, y, rect(x - 22 * s, y - 5 * s, 44 * s, 10 * s, '#fff8e8', 4),
                                                              circ(x - 24 * s, y - 5 * s, 6 * s, '#fff8e8'), circ(x - 24 * s, y + 5 * s, 6 * s, '#fff8e8'),
                                                              circ(x + 24 * s, y - 5 * s, 6 * s, '#fff8e8'), circ(x + 24 * s, y + 5 * s, 6 * s, '#fff8e8'))


def vase(x, y, s=1.0, col='coral'):
    return (path('M%.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f L%.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f Z' % (
        x - 10 * s, y - 40 * s, x - 34 * s, y - 24 * s, x - 30 * s, y, x - 14 * s, y, x + 14 * s, y, x + 30 * s, y, x + 34 * s, y - 24 * s, x + 10 * s, y - 40 * s), col) +
            rect(x - 13 * s, y - 46 * s, 26 * s, 8 * s, col, 3) + path('M%.1f %.1f q14 6 28 0 M%.1f %.1f q20 6 40 0' % (x - 14 * s, y - 28 * s, x - 22 * s, y - 16 * s), extra='stroke="#fff" stroke-width="2.5" opacity=".8"', ol=False))


def mortar(x, y, s=1.0):
    return path('M%.1f %.1f h%.1f a%.1f %.1f 0 0 1 %.1f %.1f h%.1f a%.1f %.1f 0 0 1 %.1f %.1f z' % (x - 34 * s, y - 20 * s, 68 * s, 34 * s, 26 * s, -20 * s, 34 * s, -28 * s, 34 * s, 26 * s, -20 * s, -34 * s) + '', 'lav2')


def notebook(x, y, w=90, h=110, lines=4, checks=True):
    out = rect(x, y, w, h, 'white', 8) + rect(x, y, 12, h, 'lav', 6)
    for i in range(lines):
        yy = y + 24 + i * (h - 36) / max(1, lines - 1)
        if checks:
            out += rect(x + 20, yy - 7, 12, 12, 'mint2', 3) + path('M%.1f %.1f l3 4 l6 -8' % (x + 22, yy - 1), extra='stroke="%s" stroke-width="2"' % C['mint'], ol=False)
        out += line(x + 38, yy, x + w - 10, yy, 'grey', 3)
    return out


def ph_bar(x, y, w=360, h=22, labels=True):
    cols = ['#e5484d', '#f06a3a', '#f59a2e', '#f7c234', '#e8d93b', '#b6d84a', '#6cc46b', '#3fb59a', '#35a8b8', '#3d8ee0', '#4b6fe0', '#5b5bd6', '#6e4fc9', '#7d3fb8', '#6a2c9e']
    seg = w / 15.0
    out = ''.join('<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s"/>' % (x + i * seg, y, seg + .5, h, col) for i, col in enumerate(cols))
    out += '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="6" fill="none" %s/>' % (x, y, w, h, OL)
    if labels:
        out += ''.join(t(x + (i + .5) * seg, y + h + 16, str(i), 'ink', 12) for i in range(15))
    return out


def wave_arcs(x, y, n=3, r0=14, col='sky', side=1):
    return ''.join('<path d="M%.1f %.1f A%.1f %.1f 0 0 %d %.1f %.1f" stroke="%s" stroke-width="3" fill="none" stroke-linecap="round" class="a-wave" style="animation-delay:%.1fs"/>' % (
        x, y - r0 * (i + 1), r0 * (i + 1), r0 * (i + 1), 1 if side > 0 else 0, x, y + r0 * (i + 1), c(col), i * 0.6) for i in range(n))


def ground(x, y, w, h, layers=('soil2', '#d9a676', 'soil')):
    out = ''
    lh = h / len(layers)
    for i, col in enumerate(layers):
        yy = y + i * lh
        d = 'M%.1f %.1f ' % (x, yy) + ''.join('Q%.1f %.1f %.1f %.1f ' % (x + (k + .5) * w / 6, yy + (6 if k % 2 else -6), x + (k + 1) * w / 6, yy) for k in range(6)) + 'L%.1f %.1f L%.1f %.1f Z' % (x + w, y + h, x, y + h)
        out += '<path d="%s" fill="%s"/>' % (d, c(col))
    return out
