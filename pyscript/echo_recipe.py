"""
Echo Show View recipe extractor (pyscript).

Service:  pyscript.echo_fetch_recipe(url="https://...")
Result:   sensor.echo_show_view_recipe
            state       -> "ok" | "not_found" | "error" | "loading"
            attributes  -> url, title, image, yield, prep, cook, total,
                           ingredients (list), steps (list), source, message

Reads the schema.org "Recipe" data that recipe sites publish for search
engines (JSON-LD), so it works even on sites that block being embedded.
Uses only the Python standard library.
"""

import json
import re
import html as htmlmod
import urllib.request

SENSOR = "sensor.echo_show_view_recipe"
UA = (
    "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36"
)


@pyscript_compile
def _download(url):
    import re, json, html as htmlmod, urllib.request, urllib.error, gzip, zlib
    agents = [
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_6) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15",
        "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
    ]
    last_err = None
    for ua in agents:
        req = urllib.request.Request(url, headers={
            "User-Agent": ua,
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.9",
            "Accept-Encoding": "gzip, deflate",
            "Cache-Control": "no-cache",
            "Pragma": "no-cache",
            "Upgrade-Insecure-Requests": "1",
            "Sec-Fetch-Dest": "document",
            "Sec-Fetch-Mode": "navigate",
            "Sec-Fetch-Site": "cross-site",
            "Sec-Fetch-User": "?1",
            "Referer": "https://www.google.com/",
        })
        try:
            import time
            deadline = time.monotonic() + 25
            with urllib.request.urlopen(req, timeout=15) as resp:
                chunks, total = [], 0
                while total < 6_000_000:
                    if time.monotonic() > deadline:
                        raise TimeoutError("the site took too long to answer")
                    part = resp.read(65536)
                    if not part:
                        break
                    chunks.append(part)
                    total += len(part)
                raw = b"".join(chunks)
                enc = (resp.headers.get("Content-Encoding") or "").lower()
                charset = resp.headers.get_content_charset() or "utf-8"
            if "gzip" in enc:
                raw = gzip.decompress(raw)
            elif "deflate" in enc:
                try:
                    raw = zlib.decompress(raw)
                except Exception:
                    raw = zlib.decompress(raw, -zlib.MAX_WBITS)
            return raw.decode(charset, errors="replace")
        except urllib.error.HTTPError as err:
            last_err = err
            if err.code not in (401, 403, 406, 429, 503):
                raise
        except Exception as err:
            last_err = err
    raise last_err if last_err else RuntimeError("download failed")


@pyscript_compile
def _wordpress_fallback(url):
    """Many food blogs are WordPress: their JSON API often carries the same Recipe schema."""
    import re, json, urllib.request, urllib.parse
    m = re.match(r"(https?://[^/]+)/(?:.*/)?([^/?#]+)/?(?:[?#].*)?$", url)
    if not m:
        return None
    base, slug = m.group(1), m.group(2)
    api = base + "/wp-json/wp/v2/posts?slug=" + urllib.parse.quote(slug) + "&_fields=link,title,yoast_head_json,content"
    req = urllib.request.Request(api, headers={
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "Accept": "application/json",
    })
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = json.loads(resp.read(6_000_000).decode("utf-8", errors="replace"))
    if not data:
        return None
    post = data[0]
    pieces = []
    schema = (post.get("yoast_head_json") or {}).get("schema")
    if schema:
        pieces.append('<script type="application/ld+json">' + json.dumps(schema) + "</script>")
    content = (post.get("content") or {}).get("rendered") or ""
    pieces.append(content)
    return "\n".join(pieces)


@pyscript_compile
def _clean(text):
    import re, json, html as htmlmod, urllib.request
    if text is None:
        return ""
    text = htmlmod.unescape(str(text))
    text = re.sub(r"<[^>]+>", " ", text)
    return re.sub(r"\s+", " ", text).strip()


@pyscript_compile
def _duration(value):
    """ISO-8601 duration (PT1H20M) -> '1 hr 20 min'."""
    import re, json, html as htmlmod, urllib.request
    if not value or not isinstance(value, str):
        return ""
    m = re.match(r"P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?", value.strip())
    if not m:
        return ""
    days, hours, mins = (int(x) if x else 0 for x in m.groups()[:3])
    hours += days * 24
    parts = []
    if hours:
        parts.append(f"{hours} hr")
    if mins:
        parts.append(f"{mins} min")
    return " ".join(parts)


@pyscript_compile
def _is_recipe(node):
    import re, json, html as htmlmod, urllib.request
    t = node.get("@type") if isinstance(node, dict) else None
    if isinstance(t, list):
        return any(str(x).lower() == "recipe" for x in t)
    return str(t).lower() == "recipe"


@pyscript_compile
def _find_recipe(data):
    import re, json, html as htmlmod, urllib.request
    if isinstance(data, list):
        for item in data:
            found = _find_recipe(item)
            if found:
                return found
    elif isinstance(data, dict):
        if _is_recipe(data):
            return data
        for key in ("@graph", "mainEntity", "itemListElement"):
            if key in data:
                found = _find_recipe(data[key])
                if found:
                    return found
    return None


@pyscript_compile
def _steps(instructions):
    import re, json, html as htmlmod, urllib.request
    out = []

    def walk(node, section=None):
        if node is None:
            return
        if isinstance(node, str):
            for line in re.split(r"\n+", node):
                line = _clean(line)
                if line:
                    out.append(line)
            return
        if isinstance(node, list):
            for n in node:
                walk(n, section)
            return
        if isinstance(node, dict):
            kind = str(node.get("@type", "")).lower()
            if kind == "howtosection":
                name = _clean(node.get("name"))
                if name:
                    out.append("§ " + name)
                walk(node.get("itemListElement"), name)
                return
            text = node.get("text") or node.get("name") or node.get("description")
            if text:
                text = _clean(text)
                if text:
                    out.append(text)
            elif node.get("itemListElement"):
                walk(node.get("itemListElement"), section)

    walk(instructions)
    return out


@pyscript_compile
def _image(img):
    import re, json, html as htmlmod, urllib.request
    if isinstance(img, list) and img:
        img = img[0]
    if isinstance(img, dict):
        img = img.get("url") or img.get("contentUrl")
    return img if isinstance(img, str) else ""


@pyscript_compile
def _yield(y):
    import re, json, html as htmlmod, urllib.request
    if isinstance(y, list):
        y = next((str(v) for v in y if re.search(r"[A-Za-z]", str(v))), y[0] if y else "")
    return _clean(y)


@pyscript_compile
def _parse(page, url):
    import re, json, html as htmlmod, urllib.request
    blocks = re.findall(
        r"<script[^>]+application/ld\+json[^>]*>(.*?)</script>",
        page,
        flags=re.S | re.I,
    )
    for block in blocks:
        try:
            data = json.loads(block.strip())
        except Exception:
            try:
                data = json.loads(re.sub(r"[\x00-\x1f]", " ", block.strip()))
            except Exception:
                continue
        recipe = _find_recipe(data)
        if not recipe:
            continue
        ingredients = [
            _clean(i) for i in (recipe.get("recipeIngredient") or recipe.get("ingredients") or []) if _clean(i)
        ]
        steps = _steps(recipe.get("recipeInstructions"))
        if not ingredients and not steps:
            continue
        host = re.sub(r"^www\.", "", re.sub(r"^https?://([^/]+).*$", r"\1", url))
        return {
            "url": url,
            "title": _clean(recipe.get("name")) or "Recipe",
            "image": _image(recipe.get("image")),
            "yield": _yield(recipe.get("recipeYield")),
            "prep": _duration(recipe.get("prepTime")),
            "cook": _duration(recipe.get("cookTime")),
            "total": _duration(recipe.get("totalTime")),
            "ingredients": ingredients[:80],
            "steps": steps[:60],
            "source": host,
        }
    return None


@pyscript_compile
def _html_fallback(page, url):
    """Read a recipe from the visible page when there is no JSON-LD:
    microdata, common recipe-plugin markup, or 'Ingredients' / 'Instructions' headings."""
    import re, html as htmlmod
    from html.parser import HTMLParser

    BLOCK = {"p", "div", "li", "h1", "h2", "h3", "h4", "h5", "h6", "section", "article", "ul", "ol", "br", "tr", "td", "header", "footer", "aside", "figure", "table"}
    HEAD = {"h1", "h2", "h3", "h4", "h5", "h6"}
    SKIP = {"script", "style", "noscript", "svg", "nav", "form", "button", "select", "iframe"}

    class P(HTMLParser):
        def __init__(self):
            super().__init__(convert_charrefs=True)
            self.stack = []          # (tag, attrs dict)
            self.skip = 0
            self.items = []          # finished text items: dict(kind, text, props, classes, tag)
            self.cur = None
            self.meta = {}
        def _ctx(self):
            props, classes = set(), set()
            for t, a in self.stack:
                if a.get("itemprop"):
                    props.update(a["itemprop"].lower().split())
                if a.get("class"):
                    classes.update(a["class"].lower().split())
            return props, classes
        def _flush(self):
            if self.cur and self.cur["text"].strip():
                self.cur["text"] = re.sub(r"\s+", " ", self.cur["text"]).strip()
                self.items.append(self.cur)
            self.cur = None
        def handle_starttag(self, tag, attrs):
            a = {k: (v or "") for k, v in attrs}
            if tag == "meta":
                key = (a.get("property") or a.get("name") or "").lower()
                if key in ("og:title", "og:image", "twitter:image", "twitter:title") and a.get("content"):
                    self.meta.setdefault(key, a["content"])
                return
            if tag in ("img", "input", "link", "hr", "source"):
                return
            if tag in SKIP:
                self.skip += 1
            if tag in BLOCK:
                self._flush()
            self.stack.append((tag, a))
        def handle_endtag(self, tag):
            if tag in BLOCK:
                self._flush()
            for i in range(len(self.stack) - 1, -1, -1):
                if self.stack[i][0] == tag:
                    del self.stack[i:]
                    break
            if tag in SKIP and self.skip:
                self.skip -= 1
        def handle_data(self, data):
            if self.skip or not data.strip():
                return
            if self.cur is None:
                props, classes = self._ctx()
                tags = [t for t, _ in self.stack]
                self.cur = {"text": "", "props": props, "classes": " ".join(classes), "tags": tags,
                            "li": "li" in tags, "head": any(t in HEAD for t in tags) or (tags and tags[-1] in ("strong", "b") and len(data.strip()) < 40)}
            self.cur["text"] += data

    parser = P()
    try:
        parser.feed(page)
        parser._flush()
    except Exception:
        return None
    items = parser.items
    tclean = lambda t: htmlmod.unescape(t).strip(" •-*·\t")

    # 1) microdata
    ing = [tclean(i["text"]) for i in items if {"recipeingredient", "ingredients"} & i["props"]]
    steps = [tclean(i["text"]) for i in items if "recipeinstructions" in i["props"] and len(i["text"]) > 3]
    # 2) recipe plugins (WPRM, Tasty, Mediavine Create, Zip, EasyRecipe…)
    if not ing:
        ing = [tclean(i["text"]) for i in items if i["li"] and re.search(r"(wprm-recipe-ingredient|tasty-recipes-ingredients|mv-create-ingredients|zlrecipe-ingredient|easyrecipe.*ingredient|ingredients?-list|recipe-ingredients?)", i["classes"])]
    if not steps:
        steps = [tclean(i["text"]) for i in items if (i["li"] or "instruction" in i["classes"]) and re.search(r"(wprm-recipe-instruction|tasty-recipes-instructions|mv-create-instructions|zlrecipe-instruction|instructions?-list|recipe-(instructions?|directions?|method))", i["classes"])]
    # 3) headings: lists right after "Ingredients" / "Instructions"
    ING_H = re.compile(r"^\s*(the\s+)?ingredients?\b|^\s*you(\'|’)ll need|^\s*what you need", re.I)
    STEP_H = re.compile(r"^\s*(instructions?|directions?|method|preparation|how to make( it)?|steps)\b", re.I)
    def after_heading(rx, stop_rx):
        out = []
        for idx, it in enumerate(items):
            if it["head"] and rx.search(it["text"]) and len(it["text"]) < 60:
                for nxt in items[idx + 1: idx + 120]:
                    if nxt["head"] and (stop_rx.search(nxt["text"]) or (not nxt["li"] and len(out) > 0)):
                        break
                    if nxt["li"] or (len(out) == 0 and False):
                        txt = tclean(nxt["text"])
                        if txt and len(txt) < 400:
                            out.append(txt)
                    elif out and not nxt["li"] and len(nxt["text"]) > 2:
                        break
                if len(out) >= 2:
                    return out
                # plain-text posts: lines split by <br> or <p> instead of a list
                out = []
                for nxt in items[idx + 1: idx + 120]:
                    t = nxt["text"]
                    if (nxt["head"] and stop_rx.search(t)) or stop_rx.search(t[:40]) and len(t) < 60:
                        break
                    txt = tclean(t)
                    if not txt:
                        continue
                    if rx is ING_H and len(txt) > 140:
                        if out:
                            break
                        continue
                    out.append(txt)
                if len(out) >= 2:
                    return out
                out = []
        return out
    if not ing:
        ing = after_heading(ING_H, STEP_H)
    if not steps:
        steps = after_heading(STEP_H, re.compile(r"^\s*(notes?|nutrition|comments?|reviews?|related|you may also)", re.I))
    # de-duplicate while keeping order
    def dedup(seq):
        seen, out = set(), []
        for x in seq:
            k = x.lower()
            if x and k not in seen:
                seen.add(k); out.append(x)
        return out
    ing, steps = dedup(ing), dedup(steps)
    if len(ing) < 2 and len(steps) < 2:
        return None
    title = parser.meta.get("og:title") or parser.meta.get("twitter:title") or ""
    if not title:
        m = re.search(r"<title[^>]*>(.*?)</title>", page, re.S | re.I)
        title = htmlmod.unescape(m.group(1)).strip() if m else "Recipe"
    title = re.split(r"\s+[|–—-]\s+", title)[0].strip() or "Recipe"
    host = re.sub(r"^www\.", "", re.sub(r"^https?://([^/]+).*$", r"\1", url))
    return {"url": url, "title": title, "image": parser.meta.get("og:image") or parser.meta.get("twitter:image") or "",
            "yield": "", "prep": "", "cook": "", "total": "",
            "ingredients": ing[:80], "steps": steps[:60], "source": host}


@pyscript_compile
def _page_image(page, url):
    """Best photo for the page when the recipe data has none: og:image, twitter:image,
    image_src, JSON-LD image, then the first large content <img>."""
    import re, json, html as htmlmod
    from urllib.parse import urljoin
    base = url
    m = re.search(r'<link[^>]+rel=["\']canonical["\'][^>]*href=["\']([^"\']+)', page, re.I) or \
        re.search(r'<meta[^>]+property=["\']og:url["\'][^>]*content=["\']([^"\']+)', page, re.I)
    if m:
        base = htmlmod.unescape(m.group(1))
    def meta(names):
        for n in names:
            for pat in (r'<meta[^>]+(?:property|name)=["\']%s["\'][^>]*content=["\']([^"\']+)' % re.escape(n),
                        r'<meta[^>]+content=["\']([^"\']+)["\'][^>]*(?:property|name)=["\']%s["\']' % re.escape(n)):
                mm = re.search(pat, page, re.I)
                if mm and mm.group(1).strip():
                    return htmlmod.unescape(mm.group(1).strip())
        return ""
    img = meta(["og:image:secure_url", "og:image", "og:image:url", "twitter:image", "twitter:image:src", "thumbnail"])
    if not img:
        mm = re.search(r'<link[^>]+rel=["\']image_src["\'][^>]*href=["\']([^"\']+)', page, re.I)
        if mm:
            img = htmlmod.unescape(mm.group(1))
    if not img:
        for blk in re.findall(r'<script[^>]+application/ld\+json[^>]*>(.*?)</script>', page, re.S | re.I):
            mm = re.search(r'"(?:image|thumbnailUrl|contentUrl)"\s*:\s*(?:\[\s*)?(?:\{[^}]*?"url"\s*:\s*)?"(https?:[^"]+?\.(?:jpe?g|png|webp)[^"]*)"', blk, re.I)
            if mm:
                img = mm.group(1).replace("\\/", "/")
                break
    if not img:
        for mm in re.finditer(r'<img[^>]+>', page, re.I):
            tag = mm.group(0)
            if re.search(r'(logo|icon|avatar|gravatar|sprite|pixel|badge|emoji|1x1)', tag, re.I):
                continue
            src = re.search(r'(?:data-lazy-src|data-src|src)=["\']([^"\']+\.(?:jpe?g|png|webp)[^"\']*)', tag, re.I)
            if not src:
                continue
            w = re.search(r'width=["\']?(\d+)', tag)
            if w and int(w.group(1)) < 300:
                continue
            img = htmlmod.unescape(src.group(1))
            break
    if img.startswith("//"):
        img = "https:" + img
    return urljoin(base, img) if img else ""


@pyscript_compile
def _kroger(page, url):
    """Kroger-family stores render recipes in the browser from a JSON feed; read that feed."""
    import re, json, urllib.request, urllib.error, gzip
    from urllib.parse import urlparse
    hosts = ("kroger.com", "ralphs.com", "fredmeyer.com", "kingsoopers.com", "frysfood.com", "smithsfoodanddrug.com",
             "qfc.com", "harristeeter.com", "food4less.com", "foodsco.net", "dillons.com", "bakersplus.com",
             "citymarket.com", "gerbes.com", "jaycfoods.com", "marianos.com", "metromarket.net", "pay-less.com",
             "picknsave.com", "pickandsave.com")
    cands = [url]
    for pat in (r'<link[^>]+rel=["\']canonical["\'][^>]*href=["\']([^"\']+)', r'<meta[^>]+property=["\']og:url["\'][^>]*content=["\']([^"\']+)'):
        m = re.search(pat, page or "", re.I)
        if m:
            cands.insert(0, m.group(1))
    m2 = re.search(r'https?://(?:www\.)?(' + "|".join(re.escape(h) for h in hosts) + r')/r/[^"\'\s<>]*?/(\d+)', page or "")
    if m2:
        cands.append(m2.group(0))
    host = rid = None
    for c in cands:
        u = urlparse(c)
        h = (u.hostname or "").replace("www.", "")
        mm = re.search(r"/r/[^/]+/(\d+)", u.path or "")
        if h in hosts and mm:
            host, rid = h, mm.group(1)
            break
    if not rid:
        return None
    base = "https://www." + host
    import http.cookiejar
    UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
    jar = http.cookiejar.CookieJar()
    opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))
    page_url = base + "/r/recipe/" + rid
    import time
    deadline = time.monotonic() + 40

    def read_all(resp):
        chunks = []
        while True:
            if time.monotonic() > deadline:
                raise TimeoutError("the store took too long to answer")
            part = resp.read(65536)
            if not part:
                return b"".join(chunks)
            chunks.append(part)

    try:  # a normal page visit first, so the store's bot protection sets its cookies
        with opener.open(urllib.request.Request(page_url, headers={"User-Agent": UA, "Accept": "text/html,application/xhtml+xml,*/*;q=0.8",
                         "Accept-Language": "en-US,en;q=0.9", "Accept-Encoding": "gzip"}), timeout=10) as r0:
            read_all(r0)
    except Exception:
        pass

    def get(path):
        req = urllib.request.Request(base + path, headers={
            "User-Agent": UA, "Accept": "application/json, text/plain, */*", "Accept-Language": "en-US,en;q=0.9",
            "Accept-Encoding": "gzip", "Referer": page_url, "Origin": base,
            "Sec-Fetch-Dest": "empty", "Sec-Fetch-Mode": "cors", "Sec-Fetch-Site": "same-origin"})
        with opener.open(req, timeout=10) as r:
            raw = read_all(r)
            if (r.headers.get("Content-Encoding") or "").lower() == "gzip":
                raw = gzip.decompress(raw)
        return json.loads(raw.decode("utf-8", "replace"))

    data = None
    for div in ("011", "701", "014", "620"):  # any store region works; the feed just requires one
        try:
            data = get("/atlas/v1/recipe/recipes/" + rid + "?projections=recipes.full&filter.division=" + div)
            break
        except urllib.error.HTTPError as err:
            if err.code != 400:
                raise
    if data is None:
        return None
    rec = (((data.get("data") or {}).get("recipes") or {}).get("data") or {}).get("recipes") or {}
    if not rec.get("title"):
        return None
    fr = {"1⁄2": "½", "1⁄4": "¼", "3⁄4": "¾", "1⁄3": "⅓", "2⁄3": "⅔", "1⁄8": "⅛", "3⁄8": "⅜", "5⁄8": "⅝", "7⁄8": "⅞"}

    def clean(t):
        t = " ".join(str(t or "").split())
        for a, b in fr.items():
            t = t.replace(a, b)
        return t

    def mins(n):
        try:
            n = int(n)
        except Exception:
            return ""
        if n <= 0:
            return ""
        h, m = divmod(n, 60)
        return ((f"{h} hr " if h else "") + (f"{m} min" if m else "")).strip()

    ingredients = [clean(i.get("summary") or "") for i in (rec.get("ingredients") or []) if (i.get("summary") or "").strip()]
    steps = [clean(s.get("task") or "") for s in sorted(rec.get("instructions") or [], key=lambda s: s.get("step") or 0) if (s.get("task") or "").strip()]
    image = ""
    iset = rec.get("imageSet") or ""
    if iset:
        try:
            img = get("/atlas/v1/dynamic-experience/v1/amp-experiences/" + iset.replace("imageset/1.0.0/", "imageset/1.0.0/", 1))
            imgs = (((img.get("data") or {}).get("amp") or {}).get("data") or {}).get("images") or []
            pick = next((i for i in imgs if i.get("target") == "desktop"), imgs[0] if imgs else None)
            if pick and pick.get("url"):
                image = base + pick["url"]
        except Exception:
            pass
    if not ingredients and not steps:
        return None
    return {"url": url, "title": clean(rec.get("title")), "image": image,
            "yield": (f"{rec.get('servings')} servings" if rec.get("servings") else ""),
            "prep": mins(rec.get("prepTimeInMinutes")), "cook": mins(rec.get("cookTimeInMinutes")),
            "total": mins(rec.get("totalTimeInMinutes")) or clean(rec.get("totalTime") or ""),
            "ingredients": ingredients[:80], "steps": steps[:60], "source": host}


@service
def echo_fetch_recipe(url=None):
    """yaml
    name: Echo Show View - fetch recipe
    description: Fetch a recipe page and store its ingredients and steps in sensor.echo_show_view_recipe.
    fields:
      url:
        description: Recipe page URL
        example: https://www.allrecipes.com/recipe/20144/banana-banana-bread/
        required: true
        selector:
          text:
    """
    if not url or not str(url).startswith("http"):
        state.set(SENSOR, "error", new_attributes={"url": url or "", "message": "No valid URL"})
        return
    state.set(SENSOR, "loading", new_attributes={"url": url, "message": "Loading recipe…"})
    recipe = None
    page = ""
    problem = ""
    try:
        page = task.executor(_download, url)
        try:
            recipe = task.executor(_kroger, page, url)
        except Exception as err:
            problem = f"The store blocked the recipe feed ({err})"
        if not recipe:
            recipe = task.executor(_parse, page, url)
        if not recipe:
            recipe = task.executor(_html_fallback, page, url)
        if not recipe and not problem:
            problem = "No recipe data on this page"
    except Exception as err:
        problem = f"The site blocked the request ({err})"
    if not recipe:
        try:
            page2 = task.executor(_wordpress_fallback, url)
            if page2:
                recipe = task.executor(_parse, page2, url)
        except Exception:
            pass
    if not recipe:
        status = "not_found" if problem.startswith("No recipe") else "error"
        state.set(SENSOR, status, new_attributes={"url": url, "message": problem[:250]})
        return
    attrs = dict(recipe)
    if page and (not attrs.get("image") or not str(attrs.get("image")).startswith("http")):
        try:
            better = task.executor(_page_image, page, url)
            if better:
                attrs["image"] = better
        except Exception:
            pass
    attrs["message"] = ""
    state.set(SENSOR, "ok", new_attributes=attrs)
