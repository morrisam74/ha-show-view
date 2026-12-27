"""Echo Show View - wallpapers and the daily picture.

Each Echo has its own background folder, which can be anywhere Home Assistant can
read: /config/www/..., /media/... (a NAS share added under Settings > System >
Storage, or a mounted Google Drive), /share/...

The folder can follow the calendar: {month} (December), {month_lower} (december),
{mon} (Dec), {month_num} (12) and {year} (2026) are filled in at each scan, so
/config/www/{month} switches to next month's pictures on the 1st.

When the folder ends in a month ({month}, {mon}, {month_num}...), folders next to it
named after the season and the holiday coming up are shown too, so
/media/{month} also shows /media/Winter in winter and /media/Christmas in December:
  Seasons: Winter (Dec-Feb), Spring (Mar-May), Summer (Jun-Aug), Fall or Autumn (Sep-Nov)
  Holidays: New-Year, Valentines, St-Patricks, Easter, Mothers-Day, Memorial-Day,
  Fathers-Day, Fourth-of-July, Labor-Day, Halloween, Thanksgiving, Christmas,
  plus an Anytime (or All-Year) folder shown all year.
Folder names can use spaces, dashes or no separator, in any case.

* echo_show_view_scan_wallpapers(source, cache, sensor)
  Reads the pictures in `source`, saves screen-sized copies (<name>.jpg) and
  thumbnails (thumbs/<name>.jpg) into `cache` (a folder under /config/www so the
  Echo can load them), and publishes the list on `sensor`.
  With `album` (a shared Dropbox folder link or Google Photos album link) it also
  downloads that album about once an hour into /config/echo-show-view/albums/<echo>
  and shows those pictures too. If the album can't be reached (no internet, link
  removed) the pictures from the last good download stay; until the first good
  download there are none, and "Auto" shows the Bing picture.
* echo_show_view_daily_refresh(cache, sensor, version, market)
  Downloads the Bing picture of the day to <cache>/daily.jpg and bumps the
  `version` input_text only after the new file is saved.

Each Echo's "Wallpapers and daily picture" automation calls these every 10 minutes.
Needs in configuration.yaml:

    pyscript:
      allow_all_imports: true
"""
from datetime import datetime

DEF_SOURCE = "/config/www/echo-show-view/wallpapers"
DEF_CACHE = "/config/www/echo-show-view/cache"
DEF_SENSOR = "sensor.echo_show_view_wallpapers"
DEF_VERSION = "input_text.echo_show_view_daily_version"


def _get(entity):
    try:
        return state.get(entity)
    except Exception:
        return None


def _attrs(entity):
    try:
        return dict(state.getattr(entity) or {})
    except Exception:
        return {}


def _expand(p):
    """Fill {month}, {mon}, {month_num}, {year} and {month_lower} with today's date."""
    n = datetime.now()
    s = str(p or "")
    for k, v in (("{month_num}", n.strftime("%m")), ("{month_lower}", n.strftime("%B").lower()),
                 ("{month}", n.strftime("%B")), ("{mon}", n.strftime("%b")), ("{year}", n.strftime("%Y"))):
        s = s.replace(k, v)
    return s


@pyscript_compile
def _occasions(now=None):
    """Folder names (normalised) for the season, any holiday coming up, and Anytime."""
    from datetime import datetime, timedelta
    def _easter(y):
        from datetime import datetime
        a, b, c = y % 19, y // 100, y % 100
        d, e = b // 4, b % 4
        g = (8 * b + 13) // 25
        h = (19 * a + b - d - g + 15) % 30
        i, k = c // 4, c % 4
        l = (32 + 2 * e + 2 * i - h - k) % 7
        m = (a + 11 * h + 19 * l) // 433
        mo = (h + l - 7 * m + 90) // 25
        return datetime(y, mo, (h + l - 7 * m + 33 * mo + 19) % 32)


    def _nth(y, m, wd, n):
        """n-th weekday (0=Mon) of month m; n=-1 for the last one."""
        from datetime import datetime, timedelta
        if n > 0:
            d = datetime(y, m, 1)
            d += timedelta(days=(wd - d.weekday()) % 7 + 7 * (n - 1))
            return d
        d = datetime(y, m + 1, 1) - timedelta(days=1) if m < 12 else datetime(y, 12, 31)
        return d - timedelta(days=(d.weekday() - wd) % 7)

    n = now or datetime.now()
    t = datetime(n.year, n.month, n.day)
    y = t.year
    m = t.month
    names = ["anytime", "allyear", "always"]
    names += [{12: "winter", 1: "winter", 2: "winter", 3: "spring", 4: "spring", 5: "spring",
               6: "summer", 7: "summer", 8: "summer", 9: "fall", 10: "fall", 11: "fall"}[m]]
    if m in (9, 10, 11):
        names.append("autumn")

    def win(day, before, after=0):
        return day - timedelta(days=before) <= t <= day + timedelta(days=after)
    hol = [
        (("newyear", "newyears", "newyearseve"), win(datetime(y + 1, 1, 1), 6) or win(datetime(y, 1, 1), 0, 6)),
        (("valentines", "valentinesday", "valentine"), datetime(y, 2, 1) <= t <= datetime(y, 2, 14)),
        (("stpatricks", "stpatricksday", "saintpatricks"), datetime(y, 3, 10) <= t <= datetime(y, 3, 17)),
        (("easter",), win(_easter(y), 14, 1)),
        (("mothersday",), win(_nth(y, 5, 6, 2), 7)),
        (("memorialday",), win(_nth(y, 5, 0, -1), 5)),
        (("fathersday",), win(_nth(y, 6, 6, 3), 7)),
        (("fourthofjuly", "july4th", "july4", "independenceday", "4thofjuly"), datetime(y, 6, 27) <= t <= datetime(y, 7, 5)),
        (("laborday",), win(_nth(y, 9, 0, 1), 5)),
        (("halloween",), m == 10),
        (("thanksgiving",), datetime(y, 11, 1) <= t <= _nth(y, 11, 3, 4) + timedelta(days=1)),
        (("christmas", "xmas"), datetime(y, 11, 27) <= t <= datetime(y, 12, 26)),
    ]
    for keys, on in hol:
        if on:
            names += list(keys)
    return names


MONTH_TOKENS = ("{month}", "{mon}", "{month_num}", "{month_lower}")


@pyscript_compile
def _occasion_dirs(src, names):
    """Folders next to `src` whose names match the season, a holiday or Anytime."""
    import os, re
    parent = os.path.dirname(src.rstrip("/"))
    if not parent or not os.path.isdir(parent):
        return []
    want = set(names)
    out = []
    for d in sorted(os.listdir(parent)):
        full = os.path.join(parent, d)
        if os.path.isdir(full) and full.rstrip("/") != src.rstrip("/") and re.sub(r"[^a-z0-9]", "", d.lower()) in want:
            out.append(full)
    return out


def _ok_path(p, default, need_www=False):
    p = str(p or "").strip().rstrip("/")
    if not p.startswith("/") or ".." in p:
        return default
    if need_www and not p.startswith("/config/www/"):
        return default
    return p


@pyscript_compile
def _scan(src, cache, count_only=False, extra=None):
    import os, shutil
    pics = lambda d: [f for f in os.listdir(d) if f.lower().endswith((".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp"))
                      and not f.startswith(".") and os.path.isfile(os.path.join(d, f))] if d and os.path.isdir(d) else []
    where = {}
    for d in [x for x in (extra or []) if x] + [src]:
        for f in pics(d):
            where[f] = d
    if not os.path.isdir(src) and not where:
        return None, 0
    files = sorted(where)
    if count_only:
        return files, 0
    thumbs = os.path.join(cache, "thumbs")
    os.makedirs(thumbs, exist_ok=True)
    try:
        from PIL import Image, ImageOps
    except Exception:
        Image = None
    made = 0
    for f in files:
        s = os.path.join(where[f], f)
        big = os.path.join(cache, f + ".jpg")
        small = os.path.join(thumbs, f + ".jpg")
        mt = os.path.getmtime(s)
        if os.path.exists(big) and os.path.exists(small) and os.path.getmtime(big) >= mt and os.path.getmtime(small) >= mt:
            continue
        try:
            if Image is None:
                shutil.copyfile(s, big)
                shutil.copyfile(s, small)
            else:
                with Image.open(s) as im:
                    im = ImageOps.exif_transpose(im).convert("RGB")
                    b = im.copy()
                    b.thumbnail((1920, 1200))
                    b.save(big, "JPEG", quality=85)
                    im.thumbnail((480, 300))
                    im.save(small, "JPEG", quality=80)
            made += 1
        except Exception:
            pass
    keep = {f + ".jpg" for f in files}
    for folder, extra in ((cache, {"daily.jpg"}), (thumbs, set())):
        for x in os.listdir(folder):
            p = os.path.join(folder, x)
            if os.path.isfile(p) and x.endswith(".jpg") and x not in keep and x not in extra:
                try:
                    os.remove(p)
                except Exception:
                    pass
    return files, made


ALBUM_ROOT = "/config/echo-show-view/albums"
ALBUM_MAX = 300


@pyscript_compile
def _album(url, dest, count_only=False, max_n=300):
    """Download a shared album into `dest`. Returns (count, message). On any failure the
    pictures already in `dest` are left alone, so the Echo keeps its last good copy."""
    import hashlib, io, os, re, shutil, tempfile, urllib.parse, urllib.request, zipfile
    UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"}
    EXT = (".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp")
    def get(u, timeout=40):
        return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=timeout)
    url = str(url or "").strip()
    if not re.match(r"^https://[^\s\"'<>]+$", url):
        return None, "Album link should start with https://"
    host = urllib.parse.urlparse(url).netloc.lower()
    hidden = set(os.listdir(os.path.join(dest, "Hidden"))) if os.path.isdir(os.path.join(dest, "Hidden")) else set()
    want = {}  # file name -> bytes or a URL to fetch
    if "dropbox" in host:
        q = urllib.parse.urlparse(url)
        qs = [(k, v) for k, v in urllib.parse.parse_qsl(q.query) if k not in ("dl", "raw")] + [("dl", "1")]
        dl = urllib.parse.urlunparse(q._replace(query=urllib.parse.urlencode(qs)))
        tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".zip")
        try:
            with get(dl, 120) as r, tmp:
                ctype = r.headers.get("Content-Type", "")
                shutil.copyfileobj(r, tmp, 1 << 20)
            if ctype.startswith("image/"):
                name = os.path.basename(q.path) or "picture.jpg"
                with open(tmp.name, "rb") as fh:
                    want["album-" + re.sub(r"[^A-Za-z0-9._-]+", "_", name)] = fh.read()
            else:
                try:
                    z = zipfile.ZipFile(tmp.name)
                except zipfile.BadZipFile:
                    return None, "Dropbox didn't send the folder. Make sure the link is a shared folder link that anyone can view."
                with z:
                    for info in z.infolist():
                        base = os.path.basename(info.filename)
                        if info.is_dir() or base.startswith(".") or not base.lower().endswith(EXT) or "/Hidden/" in "/" + info.filename:
                            continue
                        name = "album-" + re.sub(r"[^A-Za-z0-9._-]+", "_", base)
                        if name in want:
                            name = "album-" + hashlib.sha1(info.filename.encode()).hexdigest()[:8] + "-" + name[6:]
                        want[name] = (z, info) if not count_only else 1
                        if len(want) >= max_n:
                            break
                    if not count_only:
                        want = {k: (v[0].read(v[1]) if isinstance(v, tuple) else v) for k, v in want.items()}
        finally:
            try:
                os.unlink(tmp.name)
            except Exception:
                pass
    elif "photos.app.goo.gl" in host or "photos.google.com" in host or "goo.gl" in host:
        with get(url) as r:
            page = r.read().decode("utf-8", "replace")
        seen = []
        for m in re.finditer(r'\["(https://lh3\.googleusercontent\.com/pw/[A-Za-z0-9_-]+)",(\d+),(\d+)', page):
            u = m.group(1)
            if u not in seen:
                seen.append(u)
        if not seen:
            return None, "No pictures found. Make sure the Google Photos album is shared with a link (Share → Create link)."
        for i, u in enumerate(seen[:max_n]):
            want["album-%03d-%s.jpg" % (i + 1, hashlib.sha1(u.encode()).hexdigest()[:10])] = u + "=w1920-h1200"
    else:
        return None, "Use a shared Dropbox folder link or a Google Photos shared album link."
    if count_only:
        return len(want), ""
    if not want:
        return None, "The album is empty."
    os.makedirs(dest, exist_ok=True)
    got = 0
    for name, v in want.items():
        if name in hidden:
            continue
        p = os.path.join(dest, name)
        if os.path.exists(p) and isinstance(v, str):
            got += 1
            continue
        try:
            raw = v if isinstance(v, (bytes, bytearray)) else get(v).read()
            with open(p + ".tmp", "wb") as fh:
                fh.write(raw)
            os.replace(p + ".tmp", p)
            got += 1
        except Exception:
            pass
    if not got:
        return None, "Couldn't download any pictures from the album."
    # drop pictures that were taken out of the album (only after a good download)
    for x in os.listdir(dest):
        if x.startswith("album-") and x not in want and os.path.isfile(os.path.join(dest, x)):
            try:
                os.remove(os.path.join(dest, x))
            except Exception:
                pass
    return got, ""


@pyscript_compile
def _bing(market, dest, last_url):
    import json, os, urllib.request
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    req = urllib.request.Request(
        "https://www.bing.com/HPImageArchive.aspx?format=js&idx=0&n=1&mkt=" + market,
        headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=20) as r:
        data = json.loads(r.read().decode("utf-8"))
    img = data["images"][0]
    url = "https://www.bing.com" + img["urlbase"] + "_1920x1080.jpg"
    if url == last_url and os.path.exists(dest):
        return url, img.get("title", ""), img.get("copyright", ""), False
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        raw = r.read()
    tmp = dest + ".tmp"
    with open(tmp, "wb") as fh:
        fh.write(raw)
    os.replace(tmp, dest)
    return url, img.get("title", ""), img.get("copyright", ""), True


@service
def echo_show_view_scan_wallpapers(source=None, cache=None, sensor=None, count_only=False, album=None, force=False):
    """yaml
    name: Echo Show View - scan wallpapers
    description: Re-read a background folder and rebuild the Echo's copies and thumbnails.
    fields:
      source:
        description: Folder with your pictures (any folder Home Assistant can read)
        example: /config/www/{month}
        selector:
          text:
      cache:
        description: Folder under /config/www where the Echo's copies go
        example: /config/www/echo-show-view/kitchen
        selector:
          text:
      sensor:
        description: Sensor that lists the pictures
        example: sensor.echo_show_view_kitchen_wallpapers
        selector:
          text:
      count_only:
        description: Only count the pictures (used by the setup page's Check folder button)
        selector:
          boolean:
      album:
        description: Optional shared Dropbox folder link or Google Photos album link, downloaded about once an hour
        example: https://photos.app.goo.gl/abc123
        selector:
          text:
      force:
        description: Download the album now instead of waiting for the hourly check
        selector:
          boolean:
    """
    pattern = str(source or DEF_SOURCE)
    src = _ok_path(_expand(pattern), DEF_SOURCE)
    cache = _ok_path(cache, DEF_CACHE, need_www=True)
    sensor = sensor if sensor and str(sensor).startswith("sensor.") else DEF_SENSOR
    attrs = _attrs(sensor)
    album = str(album or "").strip()
    adir = ALBUM_ROOT + "/" + cache.rstrip("/").split("/")[-1]
    amsg, acount = "", None
    if album:
        due = force or count_only or attrs.get("album_url") != album or (datetime.now().timestamp() - float(attrs.get("album_synced") or 0)) > 55 * 60
        if due:
            try:
                acount, amsg = task.executor(_album, album, adir, bool(count_only), ALBUM_MAX)
            except Exception as err:
                acount, amsg = None, "Album not reachable right now (" + str(err)[:80] + "). Showing the last pictures downloaded."
            if not count_only:
                attrs["album_url"] = album
                attrs["album_checked"] = datetime.now().isoformat(timespec="seconds")
                if acount:
                    attrs["album_synced"] = datetime.now().timestamp()
                    attrs["album_count"] = acount
                attrs["album_message"] = amsg
    extra = [adir] if album else []
    occ = []
    if any(tok in pattern.rstrip("/").split("/")[-1] for tok in MONTH_TOKENS):
        occ = task.executor(_occasion_dirs, src, _occasions())
        extra += occ
    files, made = task.executor(_scan, src, cache, bool(count_only), extra)
    attrs.update({"files": files or [], "source": src, "source_pattern": pattern, "also_from": occ, "cache": cache, "icon": "mdi:image-multiple",
                  "message": "" if files is not None else "Folder not found: " + src})
    if count_only:
        attrs["album_count"] = acount
        attrs["album_message"] = amsg
    state.set(sensor, len(files or []), new_attributes=attrs)
    log.info(f"echo_show_view: {src}: {len(files or [])} pictures, {made} new copies")


@service
def echo_show_view_daily_refresh(cache=None, sensor=None, version=None, market="en-US"):
    """yaml
    name: Echo Show View - refresh daily picture
    description: Download today's Bing picture into the Echo's folder if it changed.
    fields:
      cache:
        example: /config/www/echo-show-view/kitchen
        selector:
          text:
      sensor:
        example: sensor.echo_show_view_kitchen_wallpapers
        selector:
          text:
      version:
        example: input_text.echo_show_view_kitchen_daily_version
        selector:
          text:
      market:
        example: en-US
        selector:
          text:
    """
    cache = _ok_path(cache, DEF_CACHE, need_www=True)
    sensor = sensor if sensor and str(sensor).startswith("sensor.") else DEF_SENSOR
    version = version if version and str(version).startswith("input_text.") else DEF_VERSION
    last = _attrs(sensor)
    try:
        url, title, credit, changed = task.executor(_bing, str(market or "en-US"), cache + "/daily.jpg", last.get("daily_url", ""))
    except Exception as err:
        log.warning(f"echo_show_view: daily picture failed: {err}")
        return
    attrs = dict(last)
    attrs.update({"daily_url": url, "daily_title": title, "daily_credit": credit})
    cur = _get(sensor)
    if cur in (None, "unknown", "unavailable"):
        cur = 0
    state.set(sensor, cur, new_attributes=attrs)
    if changed:
        input_text.set_value(entity_id=version, value=str(int(datetime.now().timestamp())))


@pyscript_compile
def _move(src, names, back):
    import os, shutil
    hidden = os.path.join(src, "Hidden")
    os.makedirs(hidden, exist_ok=True)
    moved = 0
    for n in names:
        n = os.path.basename(str(n))
        a, b = (os.path.join(hidden, n), os.path.join(src, n)) if back else (os.path.join(src, n), os.path.join(hidden, n))
        if os.path.isfile(a) and not os.path.exists(b):
            shutil.move(a, b)
            moved += 1
    return moved


@service
def echo_show_view_hide_wallpapers(source=None, files=None, unhide=False):
    """yaml
    name: Echo Show View - hide wallpapers
    description: Move pictures into a Hidden folder inside the background folder so the gallery skips them (nothing is deleted). Set unhide to move them back.
    fields:
      source:
        description: Background folder (the same text as on the setup page; {month} etc. work)
        example: /media/{month}
        selector:
          text:
      files:
        description: File names to hide, as a list or comma separated
        example: summer1.jpg, beach.jpg
        selector:
          object:
      unhide:
        description: Move them back out of Hidden
        selector:
          boolean:
    """
    src = _ok_path(_expand(source), "")
    if not src:
        log.warning("echo_show_view: hide_wallpapers needs a folder")
        return
    names = files if isinstance(files, list) else [x.strip() for x in str(files or "").split(",") if x.strip()]
    n = task.executor(_move, src, names, bool(unhide))
    log.info(f"echo_show_view: {'unhid' if unhide else 'hid'} {n} pictures in {src}")


@pyscript_compile
def _move_to(src, dest, names):
    import os, shutil
    os.makedirs(dest, exist_ok=True)
    moved, skipped = 0, []
    for n in names:
        n = os.path.basename(str(n))
        a, b = os.path.join(src, n), os.path.join(dest, n)
        if os.path.isfile(a) and not os.path.exists(b):
            shutil.move(a, b)
            moved += 1
        else:
            skipped.append(n)
    return moved, skipped


@service
def echo_show_view_move_wallpapers(source=None, dest=None, files=None):
    """yaml
    name: Echo Show View - move wallpapers
    description: Move pictures from one background folder to another (for example a summer picture from /media/December to /media/July). Nothing is deleted or overwritten.
    fields:
      source:
        description: Folder the pictures are in
        example: /media/December
        selector:
          text:
      dest:
        description: Folder to move them to (created if needed)
        example: /media/July
        selector:
          text:
      files:
        description: File names, as a list or comma separated
        example: beach.jpg, lake.jpg
        selector:
          object:
    """
    src = _ok_path(_expand(source), "")
    dst = _ok_path(_expand(dest), "")
    if not src or not dst:
        log.warning("echo_show_view: move_wallpapers needs both folders")
        return
    names = files if isinstance(files, list) else [x.strip() for x in str(files or "").split(",") if x.strip()]
    moved, skipped = task.executor(_move_to, src, dst, names)
    log.info(f"echo_show_view: moved {moved} pictures {src} -> {dst}" + (f"; skipped {skipped}" if skipped else ""))
