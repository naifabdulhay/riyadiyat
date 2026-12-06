"""أدوات مساعدة لدروس الفيزياء: رسوم SVG صغيرة داخل الشرح."""
import math as _m
from ..kit import *  # noqa
from ..kit import _C

COLS = {'c1': 'var(--teal-mid)', 'c2': 'var(--coral)', 'c3': 'var(--blue)', 'c4': 'var(--violet)', 'c5': 'var(--gold)', 'ink': 'var(--ink)', 'mute': 'var(--mute)'}


def col(c):
    return COLS.get(c, c)


def ln(x1, y1, x2, y2, c='ink', w=2, dash=False, arrow=False):
    s = '<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="%s"%s stroke-linecap="round"/>' % (x1, y1, x2, y2, col(c), w, ' stroke-dasharray="6 5"' if dash else '')
    if arrow:
        a = _m.atan2(y2 - y1, x2 - x1)
        p = [(x2, y2), (x2 - 10 * _m.cos(a - .4), y2 - 10 * _m.sin(a - .4)), (x2 - 10 * _m.cos(a + .4), y2 - 10 * _m.sin(a + .4))]
        s += '<polygon points="%s" fill="%s"/>' % (' '.join('%.1f,%.1f' % q for q in p), col(c))
    return s


def tx(x, y, t, c='ink', size=13, anchor='middle'):
    return '<text x="%.1f" y="%.1f" fill="%s" font-size="%d" text-anchor="%s" class="lb">%s</text>' % (x, y, col(c), size, anchor, t)


def rc(x, y, w, h, c='c1', fill=None, op=.18, rx=4):
    return '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%d" stroke="%s" stroke-width="2" fill="%s" fill-opacity="%s"/>' % (x, y, w, h, rx, col(c), col(fill or c), op if fill != 'none' else 0)


def cr(x, y, r, c='c1', fill=None, op=.18, w=2):
    return '<circle cx="%.1f" cy="%.1f" r="%.1f" stroke="%s" stroke-width="%s" fill="%s" fill-opacity="%s"/>' % (x, y, r, col(c), w, col(fill or c), op)


def pth(pts, c='c1', w=2.4, fill=None, op=.15, close=False, dash=False):
    d = 'M' + ' L'.join('%.1f,%.1f' % p for p in pts) + (' Z' if close else '')
    return '<path d="%s" stroke="%s" stroke-width="%s" fill="%s" fill-opacity="%s"%s stroke-linejoin="round"/>' % (d, col(c), w, col(fill) if fill else 'none', op, ' stroke-dasharray="6 5"' if dash else '')


def wave(x0, x1, y, A, lam, c='c1', w=2.4, phase=0):
    pts = [(x, y - A * _m.sin(2 * _m.pi * (x - x0) / lam + phase)) for x in [x0 + (x1 - x0) * i / 120 for i in range(121)]]
    return pth(pts, c, w)


def fig(inner, w=300, h=190, cap=None):
    svg = '<svg viewBox="0 0 %d %d" width="%d" height="%d" class="mini" dir="ltr" role="img" aria-label="%s">%s</svg>' % (w, h, w, h, cap or 'رسم توضيحي', inner)
    return '<figure class="mg">%s%s</figure>' % (svg, '<figcaption>%s</figcaption>' % cap if cap else '')


def figs(*f):
    return graphs(*f)
