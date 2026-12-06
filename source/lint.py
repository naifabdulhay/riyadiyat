import glob, warnings, sys
bad = 0
for f in sorted(glob.glob('content/l*.py') + glob.glob('content/phys/*.py') + glob.glob('content/sci/*.py') + ['sci.py'] + glob.glob('content/extra*.py')):
    with open(f, encoding='utf-8') as h:
        src = h.read()
    with warnings.catch_warnings():
        warnings.simplefilter('error')
        try:
            compile(src, f, 'exec')
        except Exception as e:
            bad += 1; print('ERR', f, e)
print('lint ok' if not bad else 'lint failed')
