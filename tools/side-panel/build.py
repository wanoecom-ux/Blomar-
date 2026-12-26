# usage: python3 -I build.py <capture folder> <output html> "<title>"
# One small HTML file for the app's side panel. The panel only loads the first part of a big file,
# so everything is cut into small AVIF pieces, page top first, and the total stays under about 700 KB.
import base64, html, io, json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
src, out, title = sys.argv[1:4]
info = json.load(open(src + '/info.json'))
def enc(im, q):
    f = io.BytesIO(); im.save(f, 'AVIF', quality=q, speed=5)
    return f'<img alt="" width="{im.width}" height="{im.height}" src="data:image/avif;base64,{base64.b64encode(f.getvalue()).decode()}">\n'
def pieces(name, w, step):
    im = Image.open(f'{src}/{name}.png').convert('RGB'); im = im.resize((w, im.height * w // im.width), Image.LANCZOS)
    return [im.crop((0, y, w, min(y + step, im.height))) for y in range(0, im.height, step)]
def picture(url):
    r = subprocess.run(['curl', '-sSfL', '-m', '30', '--retry', '2', url], capture_output=True)
    if r.returncode: return ''
    im = Image.open(io.BytesIO(r.stdout)).convert('RGB'); im.thumbnail((460, 460), Image.LANCZOS); return enc(im, 44)
with ThreadPoolExecutor(6) as x:
    c = list(x.map(picture, info['desktop']['carousel'][:8])); d = list(x.map(lambda i: enc(i, 40), pieces('desktop', 1000, 640))); m = list(x.map(lambda i: enc(i, 40), pieces('phone', 480, 720)))
t = html.escape(title)
page = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{t}</title><style>
body{{margin:0;background:#e9ebf1;font:600 14px/1.4 Poppins,system-ui,sans-serif;color:#182c70}}
input{{position:absolute;opacity:0}}
nav{{position:sticky;top:0;z-index:2;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;padding:10px 14px;background:#fff;border-bottom:1px solid #d5d9e6}}
nav label{{padding:8px 18px;border-radius:99px;border:1px solid #182c70;cursor:pointer}}nav span{{font-weight:400;color:#4b5470}}
#p:checked~nav [for=p],#d:checked~nav [for=d],#c:checked~nav [for=c]{{background:#182c70;color:#fff}}
#p:focus-visible~nav [for=p],#d:focus-visible~nav [for=d],#c:focus-visible~nav [for=c]{{outline:3px solid #f76700;outline-offset:2px}}
main{{display:none;margin:18px auto;background:#fff;box-shadow:0 4px 24px rgba(24,44,112,.18)}}img{{display:block;width:100%;height:auto}}
#d:checked~.d{{display:block;width:min(1000px,98%)}}#p:checked~.p{{display:block;width:min(390px,94%)}}
#c:checked~.c{{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:18px;width:min(1000px,94%);background:none;box-shadow:none}}
figure{{margin:0;background:#fff;border-radius:10px;overflow:hidden}}figcaption{{padding:8px 14px}}
</style></head><body><input type="radio" name="v" id="d" checked><input type="radio" name="v" id="p"><input type="radio" name="v" id="c"><nav><label for="d">Desktop</label><label for="p">Phone</label><label for="c">Carousel pictures</label><span>{t}</span></nav>
<main class="d">\n{"".join(d)}</main>\n<main class="c">{"".join(f"<figure>{e}<figcaption>Picture {k}</figcaption></figure>" for k, e in enumerate(c, 1) if e)}</main>\n<main class="p">\n{"".join(m)}</main></body></html>'''
open(out, 'w').write(page); print(out, len(page) // 1024, 'KB, carousel', sum(map(bool, c)), 'of', len(c))
