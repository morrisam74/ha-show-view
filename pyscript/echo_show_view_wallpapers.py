"""Echo Show View - wallpapers and the daily picture.

Each Echo has its own background folder, which can be anywhere Home Assistant can
read: /config/www/..., /media/... (a NAS share added under Settings > System >
Storage, or a mounted Google Drive), /share/...

The folder can follow the calendar: {month} (December), {month_lower} (december),
{mon} (Dec), {month_num} (12) and {year} (2026) are filled in at each scan, so
/config/www/{month} switches to next month's pictures on the 1st.

* echo_show_view_scan_wallpapers(source, cache, sensor)
  Reads the pictures in `source`, saves screen-sized copies (<name>.jpg) and
  thumbnails (thumbs/<name>.jpg) into `cache` (a folder under /config/www so the
  Echo can load them), and publishes the list on `sensor`.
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


def _ok_path(p, default, need_www=False):
    p = str(p or "").strip().rstrip("/")
    if not p.startswith("/") or ".." in p:
        return default
    if need_www and not p.startswith("/config/www/"):
        return default
    return p


@pyscript_compile
def _scan(src, cache, count_only=False):
    import os, shutil
    if not os.path.isdir(src):
        return None, 0
    files = sorted(f for f in os.listdir(src)
                   if f.lower().endswith((".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp")) and not f.startswith(".") and os.path.isfile(os.path.join(src, f)))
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
        s = os.path.join(src, f)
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
def echo_show_view_scan_wallpapers(source=None, cache=None, sensor=None, count_only=False):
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
    """
    pattern = str(source or DEF_SOURCE)
    src = _ok_path(_expand(pattern), DEF_SOURCE)
    cache = _ok_path(cache, DEF_CACHE, need_www=True)
    sensor = sensor if sensor and str(sensor).startswith("sensor.") else DEF_SENSOR
    files, made = task.executor(_scan, src, cache, bool(count_only))
    attrs = _attrs(sensor)
    attrs.update({"files": files or [], "source": src, "source_pattern": pattern, "cache": cache, "icon": "mdi:image-multiple",
                  "message": "" if files is not None else "Folder not found: " + src})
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
