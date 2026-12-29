"""
Echo Show View recipe extractor (pyscript).

Service:  pyscript.echo_show_view_fetch_recipe(url="https://...")
Result:   sensor.echo_show_view_recipe (or the sensor you pass in)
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

DEFAULT_SENSOR = "sensor.echo_show_view_recipe"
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
def _render(url, endpoint, token):
    """Load the page in a headless Chromium (a Browserless server) and return the finished HTML.

    Only used when the page downloaded fine but its recipe is built by JavaScript.
    The browser is not disguised: sites that refuse automated readers still refuse it.
    """
    import json, urllib.request, urllib.parse, urllib.error
    base = endpoint.rstrip("/")
    q = ("?token=" + urllib.parse.quote(token)) if token else ""
    body = json.dumps({"url": url, "gotoOptions": {"waitUntil": "networkidle2", "timeout": 25000}}).encode()
    last = None
    for path in ("/chromium/content", "/content"):
        req = urllib.request.Request(base + path + q, data=body, headers={"Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=40) as resp:
                return resp.read(8_000_000).decode("utf-8", errors="replace")
        except urllib.error.HTTPError as err:
            last = err
            if err.code != 404:
                raise
    raise last if last else RuntimeError("no browser endpoint")


# The Browserless Chromium add-on (alexbelgium repository) as seen from Home Assistant itself.
DEFAULT_RENDER_URL = "http://db21ed7f-browserless-chrome:3000"


def _render_config():
    try:
        app = (pyscript.config.get("apps") or {}).get("echo_show_view") or {}
    except Exception:
        app = {}
    url = str(app.get("render_url") or "").strip()
    if not url and app.get("render_url") is not False:
        url = DEFAULT_RENDER_URL
    return url, str(app.get("render_token") or "").strip()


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
def _from_phone(payload, url):
    """Recipe data collected by the phone's browser from the page the user has open
    (iPhone Shortcut 'Run JavaScript on Web Page'). Returns (recipe or None, best image)."""
    import json, re, html as htmlmod
    try:
        d = json.loads(payload) if isinstance(payload, str) else (payload or {})
    except Exception:
        return None, ""
    if not isinstance(d, dict):
        return None, ""
    page_url = str(d.get("url") or url or "")
    blocks = [b for b in (d.get("ld") or []) if isinstance(b, str)][:20]
    recipe = None
    if blocks:
        fake = "".join('<script type="application/ld+json">' + b[:300000] + "</script>" for b in blocks)
        recipe = _parse(fake, page_url)

    def ok_img(u):
        return isinstance(u, str) and u.startswith("http") and not re.search(r"logo|android-chrome|favicon|icon|\.svg", u, re.I)

    image = next((u for u in (d.get("image2"), d.get("image")) if ok_img(u)), "")
    if not recipe:
        ing = [" ".join(str(x).split()) for x in (d.get("ingredients") or []) if str(x).strip()][:80]
        steps = [" ".join(str(x).split()) for x in (d.get("steps") or []) if str(x).strip()][:60]
        if len(ing) >= 2 or len(steps) >= 2:
            host = re.sub(r"^www\.", "", re.sub(r"^https?://([^/]+).*$", r"\1", page_url))
            title = re.split(r"\s+[|–—-]\s+", htmlmod.unescape(str(d.get("title") or "Recipe")))[0].strip()
            recipe = {"url": page_url, "title": title or "Recipe", "image": "", "yield": "", "prep": "", "cook": "",
                      "total": "", "ingredients": ing, "steps": steps, "source": host}
    return recipe, image


# Recent recipes: each Echo keeps its last few recipes (newest first) in a small file under
# /config/echo_show_view, shown in sensor.<echo>_recipe_history (attribute "recent") for the
# recipe list on the QR screen. The file survives restarts; the sensor is rebuilt at startup.
HIST_DIR = "/config/echo_show_view"
HIST_MAX = 8


@pyscript_compile
def _hist_read(path):
    import json, os
    try:
        with open(path, "r", encoding="utf-8") as f:
            data = json.load(f)
        return data if isinstance(data, list) else []
    except Exception:
        return []


@pyscript_compile
def _hist_write(path, items):
    import json, os
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(items, f)
    os.replace(tmp, path)


def _hist_names(sensor):
    obj = str(sensor).split(".", 1)[1]
    return HIST_DIR + "/" + obj + "_history.json", "sensor." + obj + "_history"


def _hist_publish(hsensor, items):
    state.set(hsensor, len(items), new_attributes={"recent": items, "friendly_name": "Recent recipes", "icon": "mdi:chef-hat"})


def _hist_add(sensor, url, attrs):
    if not url or not str(url).startswith("http"):
        return
    path, hsensor = _hist_names(sensor)
    items = task.executor(_hist_read, path)
    key = str(url).split("#")[0].rstrip("/")
    items = [x for x in items if str(x.get("url", "")).split("#")[0].rstrip("/") != key]
    title = str((attrs or {}).get("title") or "").strip()[:120]
    image = str((attrs or {}).get("image") or "")
    if not image.startswith("http"):
        image = ""
    items.insert(0, {"url": str(url), "title": title, "image": image[:400], "source": str((attrs or {}).get("source") or "")[:60]})
    items = items[:HIST_MAX]
    try:
        task.executor(_hist_write, path, items)
    except Exception as err:
        log.warning(f"echo_show_view: cannot save recent recipes: {err}")
    _hist_publish(hsensor, items)


@pyscript_compile
def _hist_files():
    import os
    try:
        return [f for f in os.listdir(HIST_DIR) if f.endswith("_recipe_history.json")]
    except Exception:
        return []


@time_trigger("startup")
def echo_show_view_recipe_history_startup():
    # Every saved list comes back at startup, even if that Echo's recipe sensor is not there yet.
    for f in task.executor(_hist_files):
        obj = f[: -len("_history.json")]
        _hist_publish("sensor." + obj + "_history", task.executor(_hist_read, HIST_DIR + "/" + f))
    for name in state.names("sensor"):
        if re.match(r"^sensor\.echo_show_view_[a-z0-9_]*recipe$", name):
            path, hsensor = _hist_names(name)
            items = task.executor(_hist_read, path)
            try:
                st = state.get(name)
                at = state.getattr(name) or {}
            except Exception:
                st, at = None, {}
            if st == "ok" and at.get("url") and not any(str(x.get("url", "")).split("#")[0].rstrip("/") == str(at.get("url")).split("#")[0].rstrip("/") for x in items):
                _hist_add(name, at.get("url"), at)
            else:
                _hist_publish(hsensor, items)


@service
def echo_show_view_fetch_recipe(url=None, payload=None, sensor=None):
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
      payload:
        description: Optional recipe data read from the page by the phone's browser (JSON text)
        required: false
        selector:
          text:
      sensor:
        description: Sensor to store the recipe in (one per Echo)
        example: sensor.echo_show_view_kitchen_recipe
        required: false
        selector:
          text:
    """
    SENSOR = sensor if sensor and str(sensor).startswith("sensor.") else DEFAULT_SENSOR
    if not url or not str(url).startswith("http"):
        state.set(SENSOR, "error", new_attributes={"url": url or "", "message": "No valid URL"})
        return
    state.set(SENSOR, "loading", new_attributes={"url": url, "message": "Loading recipe…"})
    recipe = None
    page = ""
    problem = ""
    phone_image = ""
    if payload:
        try:
            recipe, phone_image = task.executor(_from_phone, payload, url)
        except Exception:
            recipe = None
        if recipe:
            attrs = dict(recipe)
            attrs["url"] = url
            if phone_image and (not attrs.get("image") or not str(attrs.get("image")).startswith("http")):
                attrs["image"] = phone_image
            attrs["message"] = ""
            state.set(SENSOR, "ok", new_attributes=attrs)
            _hist_add(SENSOR, url, attrs)
            return
    try:
        page = task.executor(_download, url)
        recipe = task.executor(_parse, page, url)
        if not recipe:
            recipe = task.executor(_html_fallback, page, url)
        if not recipe:
            problem = "No recipe data on this page"
    except Exception as err:
        problem = f"The site blocked the request ({err})"
    if not recipe and problem.startswith("No recipe"):
        endpoint, token = _render_config()
        if endpoint:
            try:
                state.set(SENSOR, "loading", new_attributes={"url": url, "message": "Opening the page in the recipe browser…"})
                page3 = task.executor(_render, url, endpoint, token)
                recipe = task.executor(_parse, page3, url) or task.executor(_html_fallback, page3, url)
                if recipe:
                    page = page3
            except Exception as err:
                if endpoint != DEFAULT_RENDER_URL:
                    log.warning(f"echo_show_view: recipe browser could not load {url}: {err}")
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
    _hist_add(SENSOR, url, attrs)
