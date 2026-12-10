"""Mirror the public English pages of https://mille.sa/ (excluding Arabic,
Catalogue and the 3D Studio) plus every same-host asset they reference.

Usage: python3 scripts/crawl.py <sitemap-locs.txt> <output-dir>
"""
import re, os, sys, time, subprocess, urllib.error, urllib.parse, urllib.request, concurrent.futures as cf, json, html as H

UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/150 Safari/537.36'
LOCS, OUT = sys.argv[1], sys.argv[2]
HOSTS = {'mille.sa', 'www.mille.sa'}


def excluded(path):
    p = path.lower()
    return p.endswith('-ar.html') or 'index-ar' in p or 'catalog' in p


def local_path(path):
    if path == '' or path.endswith('/'):
        path += 'index.html'
    return os.path.join(OUT, urllib.parse.unquote(path.lstrip('/')))


def guess_type(path):
    return 'text/html' if path.endswith('.html') else 'text/css' if path.endswith('.css') else 'application/javascript' if path.endswith('.js') else ''


def fetch(url):
    path = urllib.parse.urlparse(url).path or '/'
    lp = local_path(path)
    if os.path.isfile(lp) and os.path.getsize(lp) > 0:
        return open(lp, 'rb').read(), guess_type(lp)
    # Cloudflare rejects Python's TLS fingerprint with 429, so fetch through curl.
    delay = 5
    for attempt in range(8):
        proc = subprocess.run(
            ['curl', '-sS', '-L', '--max-time', '60', '-A', UA, '-w', '\n%{http_code} %{content_type}', url],
            capture_output=True)
        body, _, meta = proc.stdout.rpartition(b'\n')
        code, _, ctype = meta.decode(errors='ignore').partition(' ')
        if proc.returncode == 0 and code == '200':
            time.sleep(float(os.environ.get('CRAWL_DELAY', '0.4')))
            return body, ctype
        if code in ('429', '502', '503', '504', '000') and attempt < 7:
            time.sleep(delay)
            delay = min(delay * 2, 120)
            continue
        raise urllib.error.HTTPError(url, int(code or 0), 'curl fetch failed', None, None)


ATTR = re.compile(r'''(?:href|src|data-src|data-bg|poster|content|data-image|data-full|data-href|data-poster)\s*=\s*["']([^"']+)["']''', re.I)
SRCSET = re.compile(r'''(?:srcset|data-srcset)\s*=\s*["']([^"']+)["']''', re.I)
CSSURL = re.compile(r'''url\(\s*['"]?([^'")]+)['"]?\s*\)''', re.I)
JSSTR = re.compile(r'''["'`]((?:https://mille\.sa)?/?(?:images|img|assets|fonts|css|js|models|media|pages|uploads|videos?|textures)/[^"'`\s<>]+)["'`]''')


def refs(text, base):
    found = set(ATTR.findall(text)) | set(CSSURL.findall(text)) | set(JSSTR.findall(text))
    for s in SRCSET.findall(text):
        for part in s.split(','):
            part = part.strip().split(' ')[0]
            if part:
                found.add(part)
    res = set()
    for r in found:
        r = H.unescape(r.strip())
        if not r or r.startswith(('data:', 'mailto:', 'tel:', 'javascript:', '#', 'whatsapp:', '${')) or '${' in r:
            continue
        u = urllib.parse.urljoin(base, r)
        pu = urllib.parse.urlparse(u)
        if pu.scheme not in ('http', 'https') or pu.netloc not in HOSTS:
            continue
        res.add(pu._replace(fragment='', query='', netloc='mille.sa', scheme='https').geturl())
    return res


def main():
    seeds = [l.strip() for l in open(LOCS) if l.strip()]
    queue = [s for s in seeds if not excluded(urllib.parse.urlparse(s).path)]
    seen = set(queue)
    ok, fail, excl = [], [], set()
    while queue:
        batch, queue = queue, []
        with cf.ThreadPoolExecutor(int(os.environ.get('CRAWL_THREADS', '1'))) as ex:
            futs = {ex.submit(fetch, u): u for u in batch}
            for f in cf.as_completed(futs):
                u = futs[f]
                path = urllib.parse.urlparse(u).path or '/'
                try:
                    body, ct = f.result()
                except Exception as e:
                    fail.append([u, str(e)])
                    continue
                if 'text/html' in ct and not path.endswith(('.html', '/')) and '.' not in os.path.basename(path):
                    path += '.html'
                lp = local_path(path)
                if os.path.isdir(lp):
                    lp = os.path.join(lp, 'index.html')
                os.makedirs(os.path.dirname(lp), exist_ok=True)
                open(lp, 'wb').write(body)
                ok.append([u, ct, len(body)])
                if any(k in ct for k in ('html', 'css', 'javascript', 'json')) or path.endswith(('.html', '.css', '.js', '/', '.json')):
                    text = body.decode('utf-8', 'ignore')
                    for r in refs(text, u):
                        rp = urllib.parse.urlparse(r).path
                        if excluded(rp):
                            excl.add(rp)
                            continue
                        if r not in seen:
                            seen.add(r)
                            queue.append(r)
        print('round: fetched', len(ok), 'failed', len(fail), 'queued', len(queue), flush=True)
    json.dump({'ok': ok, 'fail': fail, 'excluded_links': sorted(excl)}, open(os.path.join(OUT, '..', 'crawl-log.json'), 'w'), indent=1)


main()
