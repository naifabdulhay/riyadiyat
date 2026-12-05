"""يضيف البادئة r إلى سلاسل ملفات المحتوى التي تحوي شرطة مائلة عكسية (لرموز TeX)."""
import io, sys, tokenize

for path in sys.argv[1:]:
    src = open(path, encoding='utf-8').read()
    toks = list(tokenize.generate_tokens(io.StringIO(src).readline))
    lines = src.split('\n')
    edits = []
    for t in toks:
        if t.type == tokenize.STRING and '\\' in t.string:
            pre = ''
            i = 0
            while t.string[i] not in '\'"':
                pre += t.string[i]
                i += 1
            if 'r' not in pre.lower():
                edits.append(t.start)
    for (ln, col) in sorted(edits, reverse=True):
        l = lines[ln - 1]
        lines[ln - 1] = l[:col] + 'r' + l[col:]
    open(path, 'w', encoding='utf-8').write('\n'.join(lines))
    print(path, 'fixed', len(edits))
