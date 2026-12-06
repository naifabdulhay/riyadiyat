"""يرسم غلاف كتاب العلوم (ثاني متوسط) من sci.cover_svg ويحفظه صورة JPG."""
import os, sys, io
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from playwright.sync_api import sync_playwright
from PIL import Image
import sci
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
page = '<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://%s/assets/fonts.css"><style>body{margin:0}svg .lb{font-family:"Plex Arabic";font-weight:600}svg .lbt{font-family:Readex;font-weight:700}</style></head><body>%s</body></html>' % (ROOT, sci.cover_svg())
open('/tmp/cover.html', 'w', encoding='utf-8').write(page)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 420, 'height': 547}, device_scale_factor=2)
    pg.goto('file:///tmp/cover.html'); pg.wait_for_timeout(600)
    png = pg.screenshot(clip={'x': 0, 'y': 0, 'width': 420, 'height': 547}, animations='disabled'); b.close()
im = Image.open(io.BytesIO(png)).convert('RGB').resize((420, 547), Image.LANCZOS)
im.save(os.path.join(ROOT, 'assets', 'covers', 'sci-2m-1.jpg'), quality=88)
print('cover saved')
