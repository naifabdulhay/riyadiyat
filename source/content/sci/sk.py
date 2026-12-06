"""أدوات كتابة دروس العلوم: كل أدوات الأسئلة، والرسوم، وعناصر الحيوية."""
from ..kit import md, inline, concept, tbl, ex, mcq, tf, short, app, order, multi, match, B, fill, classify, error  # noqa
from .art import *  # noqa
from . import art as _a


def step(title, body, fig=None, ex=None, check=None, tipx=None):
    """خطوة شرح؛ fig رسم (أو أكثر) يظهر بعد النص، و tipx نصيحة من قطرة."""
    b = body.strip('\n')
    if fig:
        b += '\n\n' + fig
    if tipx:
        b += '\n\n' + tip(tipx)
    return dict(title=title, body=b, ex=ex, check=check)


def tip(text, mood='smile', who='نصيحة قطرة'):
    return '<div class="tip">%s<div><b>%s</b>%s</div></div>' % (_a.mascot_icon(mood), who, inline(text))


def pic(svg_inner, w=320, h=150, label='صورة السؤال', bg='lav'):
    """صورة صغيرة داخل نص السؤال."""
    return '<div class="sfig" style="max-width:%dpx;margin:8px 0">%s</div>' % (w + 40, _a.svg('<rect width="%d" height="%d" rx="18" fill="%s"/>' % (w, h, {'lav': '#f4f0ff', 'mint': '#e9faf3', 'sun': '#fff7e2', 'sky': '#eaf5ff', 'pink': '#fff0f6'}.get(bg, bg)) + svg_inner, w, h, label))


def cards(items, cls='life'):
    """بطاقات (أيقونة، عنوان، نص)."""
    return items
