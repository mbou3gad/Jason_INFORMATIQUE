import glob, re

files = ['index.html'] + sorted(glob.glob('pages/*.html'))
for f in files:
    txt = open(f, encoding='utf-8').read()
    resp_pos = txt.find('responsive.css')
    style_blocks = list(re.finditer(r'<style[^>]*>(.*?)</style>', txt, re.S))
    body = txt[txt.find('<body'):] if '<body' in txt else txt
    inline_g = list(re.finditer(r'<[a-zA-Z0-9]+[^>]*style="[^"]*grid-template-columns:[^"]*"[^>]*>', body))
    inline_w = list(re.finditer(r'<[a-zA-Z0-9]+[^>]*style="[^"]*(?:min-width|width\s*:\s*[0-9]{3,}px)[^"]*"[^>]*>', body))
    print(f'=== {f} ===')
    for sb in style_blocks:
        after_resp = sb.start() > resp_pos
        content = sb.group(1)
        grids = re.findall(r'([.#a-zA-Z0-9_,\s-]+)\s*\{[^}]*grid-template-columns[^}]*\}', content)
        grids = [g.strip().replace('\n', ' ') for g in grids]
        medias = [m.strip() for m in re.findall(r'@media[^{]+', content)]
        print(f'  <style> after_resp={after_resp} grids={grids} medias={medias}')
    for ig in inline_g:
        print(f'  INLINE_GRID: {ig.group(0)[:140]}')
    for iw in inline_w:
        print(f'  INLINE_W: {iw.group(0)[:140]}')
