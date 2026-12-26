#!/usr/bin/env python3
"""Build dist/ha-show-view.js (the Marketplace dashboard strategy) from the templates.

    python3 tools/build_strategy.py

Bundles dashboard/echo-show-view.template.yaml and the helpers + automations from
packages/echo_show_view.template.yaml into one JavaScript file, and copies the
characters and sounds next to it.
"""
import json
import re
import shutil
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
import configure as C  # noqa: E402

VERSION = "1.5.1"
DIST = ROOT / "dist"


def main():
    dash = yaml.safe_load((ROOT / "dashboard" / "echo-show-view.template.yaml").read_text())
    ptxt = (ROOT / "packages" / "echo_show_view.template.yaml").read_text()
    pkg = yaml.safe_load(ptxt.replace("__CLOCK_FONT_OPTIONS__", "      - System"))
    helpers = {d: pkg[d] for d in ("input_text", "input_select", "input_boolean", "input_button", "timer")}
    for d, items in helpers.items():
        for spec in items.values():
            spec.pop("name", None)
    autos = [a for a in pkg["automation"] if a["id"] != "echo_show_view_apply_setup"]
    np = next(s for t in pkg["template"] for s in t.get("sensor", []) if s.get("unique_id") == "echo_show_view_now_playing")
    sonos = C.sonos_module("@@ROOM@@", ["@@SPK@@"])
    tpl = {
        "dash": dash,
        "helpers": helpers,
        "autos": autos,
        "nowPlaying": np["state"],
        "target": C.target_fn("@@MA@@", "@@SON@@", "@@GRP@@"),
        "sonosTarget": C.sonos_target_fn("@@MA@@", "@@ROOM@@"),
        "sonosJs": sonos,
        "clockFonts": C.CLOCK_FONTS,
        "charOptions": C.CHAR_OPTIONS,
    }
    left = set(re.findall(r"__[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*__", json.dumps(tpl))) - {
        "__TARGET_FN_Q__", "__TARGET_FN__", "__SONOS_JS__", "__VACA__", "__VA_SENSOR__", "__MA_PLAYER__", "__WEATHER_CITY__",
        "__WEATHER__", "__WEATHER_BACKUP__", "__TEMP_SENSOR__", "__CRIT3D_BASE__", "__CAMERA_CHOICES__", "__CAMERA__", "__DASH__", "__WEBHOOK_ID__", "__CALENDARS__",
        "__WAKE_MOTION__", "__SAVER_ENABLED__", "__MUSIC_MODE__", "__SONOS_FAVORITES__", "__SONOS_PLAYER__", "__SONOS_GROUP__",
        "__CLOCK_FONT__", "__CLOCK_WEIGHT__", "__WALL__", "__BG_SOURCE__", "__BG_ALBUM__", "__BG_CACHE__", "__TIMER_SOUND__",
        "__DAILY_PICTURE__", "__BING_MARKET__", "__WAKE_LIGHTS__", "__WAKE_EVENTS__", "__ECHO_ID__", "__SHARE_DEFAULT__", "__BUILD__", "__LOCAL_ALARM__", "__CAM_FIT__", "__TOUCH_DRAG__", "__HOME_CLIMATE__", "__HOME_CAMERA__", "__HOME_BUTTONS__", "__HOME_AREAS__", "__NIGHT_DIM__"}
    if left:
        sys.exit("build_strategy: the strategy does not fill " + ", ".join(sorted(left)))
    src = (ROOT / "tools" / "strategy" / "src.js").read_text()
    import subprocess, time
    try:
        rev = subprocess.run(["git", "-C", str(ROOT), "rev-parse", "--short", "HEAD"], capture_output=True, text=True).stdout.strip()
    except Exception:  # noqa: BLE001
        rev = "dev"
    build = f"{VERSION}+{rev}.{int(time.time())}"
    js = src.replace("__ESV_VERSION__", VERSION).replace("__ESV_BUILD__", build)
    qr = (ROOT / "tools" / "strategy" / "vendor" / "qrcode.js").read_text()
    js = js.replace("/*__QRCODE__*/", qr)
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()
    (DIST / "ha-show-view.js").write_text(js)
    (DIST / "ha-show-view-data.json").write_text(json.dumps(tpl, ensure_ascii=False, separators=(",", ":")))
    shutil.copytree(ROOT / "www" / "critters3d", DIST / "critters3d")
    (DIST / "sounds").mkdir()
    if not list((ROOT / "media").glob("*.wav")):
        import runpy
        runpy.run_path(str(ROOT / "tools" / "make_sounds.py"), run_name="__main__")
    for p in (ROOT / "media").glob("*.wav"):
        shutil.copy(p, DIST / "sounds" / p.name)
    shutil.copy(ROOT / "tools" / "strategy" / "share.html", DIST / "share.html")
    print(f"Wrote {DIST / 'ha-show-view.js'} ({len(js) // 1024} KB) + data ({len(json.dumps(tpl)) // 1024} KB) v{VERSION}")


if __name__ == "__main__":
    main()
