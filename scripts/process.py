"""Turn the raw mirror into the local site under public/.

- rewrites absolute https://mille.sa/ links to local root-relative routes
- removes 3D Studio, Catalogue and Arabic-language links/alternates
- writes ROUTES.md (route inventory)

Usage: python3 scripts/process.py <raw-dir> <public-dir> <crawl-log.json>
"""
import os, re, sys, json, shutil, html as H

RAW, PUB, LOG = sys.argv[1], sys.argv[2], sys.argv[3]
EXCL_HREF = r'[^"\']*(?:studio\.mille\.sa|catalog|-ar\.html|index-ar)[^"\']*'
ANCHOR = re.compile(r'<a\b[^>]*\bhref=["\']' + EXCL_HREF + r'["\'][^>]*>(.*?)</a>', re.I | re.S)
ALT_AR = re.compile(r'<link\b[^>]*hreflang=["\']ar["\'][^>]*/?>\s*', re.I)
ABS = re.compile(r'''((?:href|src|srcset|data-src|data-srcset|data-href|poster|action)\s*=\s*["'][^"']*?)https?://(?:www\.)?mille\.sa(?=/|["'])''', re.I)
JS_ABS = re.compile(r'''(["'`])https?://(?:www\.)?mille\.sa(/[^"'`]*)?\1''')
CHROME_LABELS = {'3d studio', 'catalogue', 'catalog', 'العربية', '3d design', 'mille studio', 'studio.mille.sa'}


def strip_excluded(html):
    def repl(m):
        tag = m.group(0)
        inner = m.group(1)
        text = H.unescape(re.sub(r'<[^>]+>', '', inner)).strip()
        opening = tag[:tag.index('>') + 1].lower()
        is_chrome = ('class=' in opening and re.search(r'class=["\'][^"\']*(btn|nav|cta|lang|foot)', opening)) \
            or text.lower() in CHROME_LABELS or not text
        return '' if is_chrome else inner  # keep prose wording, drop the link
    html = ANCHOR.sub(repl, html)
    html = ALT_AR.sub('', html)
    # hreflang="en"/x-default alternates point at the live domain; keep them as metadata only
    return html


def localize(html):
    html = ABS.sub(lambda m: m.group(1), html)
    html = re.sub(r'(href=["\'])(?=["\'])', r'\1/', html)  # href="" after stripping root -> "/"
    return html


def main():
    if os.path.isdir(PUB):
        for name in os.listdir(PUB):
            p = os.path.join(PUB, name)
            if name in ('index.html',):
                continue  # curated homepage from the first pass is kept and re-processed below
            shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
    for root, _, files in os.walk(RAW):
        for f in files:
            src = os.path.join(root, f)
            rel = os.path.relpath(src, RAW)
            dst = os.path.join(PUB, rel)
            if rel == 'index.html' and os.path.exists(dst):
                continue
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.copy2(src, dst)

    pages, leftovers = [], []
    for root, _, files in os.walk(PUB):
        for f in files:
            p = os.path.join(root, f)
            rel = '/' + os.path.relpath(p, PUB)
            if f.endswith('.html'):
                s = open(p, encoding='utf-8', errors='ignore').read()
                s = localize(strip_excluded(s))
                open(p, 'w', encoding='utf-8').write(s)
                title = re.search(r'<title>(.*?)</title>', s, re.S)
                pages.append((rel, H.unescape(title.group(1).strip()) if title else ''))
                for m in re.finditer(r'href=["\']([^"\']*(?:studio\.mille|catalog|-ar\.html)[^"\']*)', s, re.I):
                    leftovers.append((rel, m.group(1)))
            elif f.endswith('.js'):
                s = open(p, encoding='utf-8', errors='ignore').read()
                s2 = JS_ABS.sub(lambda m: m.group(1) + (m.group(2) or '/') + m.group(1), s)
                if s2 != s:
                    open(p, 'w', encoding='utf-8').write(s2)

    # broken internal link check
    existing = {r for r, _ in pages} | {'/'}
    broken = {}
    for rel, _ in pages:
        s = open(os.path.join(PUB, rel.lstrip('/')), encoding='utf-8').read()
        base = os.path.dirname(rel)
        for href in re.findall(r'<a\b[^>]*href=["\']([^"\'#?]+)', s, re.I):
            if re.match(r'^(https?:|mailto:|tel:|javascript:|data:|//)', href):
                continue
            target = os.path.normpath(href if href.startswith('/') else os.path.join(base, href))
            if target.endswith('/') or target == '/':
                target = target.rstrip('/') + '/index.html' if target != '/' else '/'
            if target.endswith('.html') and target not in existing:
                broken.setdefault(target, set()).add(rel)

    log = json.load(open(LOG))
    failed = [u for u, _ in log['fail']]
    json.dump({'pages': pages, 'broken': {k: sorted(v) for k, v in broken.items()}, 'leftovers': leftovers,
               'failed': failed}, open('/tmp/mille/process-report.json', 'w'), indent=1)
    print('pages', len(pages), 'broken targets', len(broken), 'leftover excluded hrefs', len(leftovers), 'failed', len(failed))


main()
