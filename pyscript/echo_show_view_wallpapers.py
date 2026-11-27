"""Echo Show View - wallpapers and the daily picture.

* Scans /config/www/echo-show-view/wallpapers for images, makes small thumbnails
  for the Wallpapers face, and publishes the list as sensor.echo_show_view_wallpapers.
* Downloads the Bing picture of the day to /config/www/echo-show-view/daily.jpg and
  bumps input_text.echo_show_view_daily_version only after the new file is saved,
  so the Echo never caches a half-updated picture.

Settings live in pyscript config (configuration.yaml):

    pyscript:
      allow_all_imports: true
      apps:
        echo_show_view:
          bing_market: en-US      # optional, e.g. en-GB, de-DE
          daily_picture: true     # set false to skip the Bing download
"""
from datetime import datetime

WWW = "/config/www/echo-show-view"
WALL = WWW + "/wallpapers"
THUMBS = WALL + "/thumbs"
DAILY = WWW + "/daily.jpg"
LIST_SENSOR = "sensor.echo_show_view_wallpapers"
VERSION = "input_text.echo_show_view_daily_version"


def _cfg(key, default):
    try:
        return ((pyscript.config or {}).get("apps", {}).get("echo_show_view", {}) or {}).get(key, default)
    except Exception:
        return default


@pyscript_compile
def _scan(wall, thumbs):
    import os
    os.makedirs(thumbs, exist_ok=True)
    files = sorted(f for f in os.listdir(wall)
                   if f.lower().endswith((".jpg", ".jpeg", ".png", ".webp")) and not f.startswith("."))
    made = 0
    try:
        from PIL import Image
    except Exception:
        Image = None
    for f in files:
        src = os.path.join(wall, f)
        dst = os.path.join(thumbs, f + ".jpg")
        if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src):
            continue
        if Image is None:
            continue
        try:
            with Image.open(src) as im:
                im = im.convert("RGB")
                im.thumbnail((480, 300))
                im.save(dst, "JPEG", quality=80)
                made += 1
        except Exception:
            pass
    # remove thumbnails whose source was deleted
    keep = {f + ".jpg" for f in files}
    for t in os.listdir(thumbs):
        if t not in keep:
            try:
                os.remove(os.path.join(thumbs, t))
            except Exception:
                pass
    return files, made


@pyscript_compile
def _bing(market, dest, last_url):
    import json, os, urllib.request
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
def echo_show_view_scan_wallpapers():
    """yaml
    name: Echo Show View - scan wallpapers
    description: Re-read the wallpapers folder and rebuild thumbnails.
    """
    files, made = task.executor(_scan, WALL, THUMBS)
    attrs = dict(state.getattr(LIST_SENSOR) or {})
    attrs.update({"files": files, "friendly_name": "Echo Show View wallpapers", "icon": "mdi:image-multiple"})
    state.set(LIST_SENSOR, len(files), new_attributes=attrs)
    log.info(f"echo_show_view: {len(files)} wallpapers, {made} new thumbnails")


@service
def echo_show_view_daily_refresh():
    """yaml
    name: Echo Show View - refresh daily picture
    description: Download today's Bing picture if it changed.
    """
    if not _cfg("daily_picture", True):
        return
    last = state.getattr(LIST_SENSOR) or {}
    try:
        url, title, credit, changed = task.executor(_bing, _cfg("bing_market", "en-US"), DAILY, last.get("daily_url", ""))
    except Exception as err:
        log.warning(f"echo_show_view: daily picture failed: {err}")
        return
    attrs = dict(last)
    attrs.update({"daily_url": url, "daily_title": title, "daily_credit": credit})
    state.set(LIST_SENSOR, state.get(LIST_SENSOR) if state.get(LIST_SENSOR) not in (None, "unknown") else 0, new_attributes=attrs)
    if changed:
        input_text.set_value(entity_id=VERSION, value=str(int(datetime.now().timestamp())))


@time_trigger("startup")
def _esv_startup():
    task.sleep(15)
    echo_show_view_scan_wallpapers()
    echo_show_view_daily_refresh()


@time_trigger("cron(*/10 * * * *)")
def _esv_rescan():
    echo_show_view_scan_wallpapers()


@time_trigger("cron(5 * * * *)")
def _esv_daily():
    # Bing's picture changes around midnight Pacific; an hourly check catches it.
    echo_show_view_daily_refresh()
