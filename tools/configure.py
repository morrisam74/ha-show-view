#!/usr/bin/env python3
"""Echo Show View - fill the templates with your own entity names.

    cp settings.example.yaml my_settings.yaml   # then edit it
    python3 tools/configure.py                  # writes everything to build/

Needs Python 3.8+ and PyYAML (`pip install pyyaml`; Home Assistant's
Terminal & SSH / Studio Code Server add-ons already have it).
"""
import json
import re
import secrets
import shutil
import sys
from pathlib import Path

try:
    import yaml
except ImportError:
    sys.exit("PyYAML is missing: run  pip install pyyaml")

ROOT = Path(__file__).resolve().parent.parent
BUILD = ROOT / "build"
SETTINGS = ROOT / "my_settings.yaml"


class _Dumper(yaml.SafeDumper):
    pass


def _str(d, v):
    return d.represent_scalar("tag:yaml.org,2002:str", v, style="|" if "\n" in v else None)


_Dumper.add_representer(str, _str)


def dump(obj):
    return yaml.dump(obj, Dumper=_Dumper, sort_keys=False, allow_unicode=True, width=10000)


def die(msg):
    sys.exit("configure: " + msg)


def load_settings():
    if not SETTINGS.exists():
        die(f"{SETTINGS.name} not found. Copy settings.example.yaml to my_settings.yaml and fill it in.")
    s = yaml.safe_load(SETTINGS.read_text()) or {}
    need = ["vaca_device", "view_assist_entity", "music_player", "weather_entity"]
    missing = [k for k in need if not s.get(k)]
    if missing:
        die("please fill in: " + ", ".join(missing))
    s["vaca_device"] = re.sub(r"^[a-z_]+\.", "", str(s["vaca_device"]).strip())
    if not re.fullmatch(r"[a-z0-9_]+", s["vaca_device"]):
        die("vaca_device should look like vaca_amzn_echo_show_8_1234")
    s.setdefault("dashboard_path", "echo-show-view")
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)+", s["dashboard_path"]):
        die("dashboard_path must contain a dash, e.g. echo-show-view")
    if not s.get("webhook_id"):
        s["webhook_id"] = "echo-show-view-" + secrets.token_hex(8)
        txt = SETTINGS.read_text().rstrip("\n") + f"\nwebhook_id: {s['webhook_id']}   # generated - keep it private\n"
        SETTINGS.write_text(txt)
        print(f"Generated a private webhook id and saved it to {SETTINGS.name}")
    return s


def fill(text, s):
    cals = []
    for c in s.get("calendars") or []:
        if isinstance(c, str):
            c = {"entity": c}
        cals.append([c["entity"], c.get("color", "#80deea"), c.get("icon", "mdi:calendar")])
    rep = {
        "__VACA__": s["vaca_device"],
        "__VA_SENSOR__": s["view_assist_entity"],
        "__MA_PLAYER__": s["music_player"],
        "__WEATHER__": s["weather_entity"],
        "__CAMERA__": s.get("camera") or "camera.none",
        "__DASH__": s["dashboard_path"],
        "__WEBHOOK_ID__": s["webhook_id"],
        "__CALENDARS__": json.dumps(cals),
        "__WAKE_MOTION__": json.dumps(list(s.get("wake_motion_sensors") or [])),
        "__SAVER_ENABLED__": "true" if s.get("screensaver", True) else "false",
        "__CLOCK_24H_ACTION__": "turn_on" if s.get("clock_24h", False) else "turn_off",
        "__SONOS_PLAYER__": s.get("sonos_player") or "media_player.none",
        "__SONOS_GROUP__": s.get("sonos_group") or "media_player.none",
        "__SETUP_SIG__": "clock_24h=" + ("true" if s.get("clock_24h", False) else "false"),
    }
    for k, v in rep.items():
        text = text.replace(k, v)
    return text


def build_package(s):
    text = fill((ROOT / "packages" / "echo_show_view.template.yaml").read_text(), s)
    pkg = yaml.safe_load(text)
    lights = list(s.get("wake_lights") or [])
    events = list(s.get("wake_events") or [])
    autos = []
    for a in pkg["automation"]:
        if a.get("id", "").endswith("wake_on_lights"):
            if not s.get("screensaver", True):
                continue  # screensaver off - nothing to wake
            trig = []
            for t in a["triggers"]:
                if t.get("entity_id") == "__WAKE_LIGHTS__" and lights:
                    t["entity_id"] = lights
                    trig.append(t)
                elif t.get("entity_id") == "__WAKE_EVENTS__" and events:
                    t["entity_id"] = events
                    trig.append(t)
            if not trig:
                continue  # nothing to watch - leave the automation out
            a["triggers"] = trig
        autos.append(a)
    pkg["automation"] = autos
    left = re.findall(r"__[A-Z_]+__", dump(pkg))
    if left:
        die("unfilled placeholders in package: " + ", ".join(sorted(set(left))))
    return dump(pkg)


def build_dashboard(s):
    text = fill((ROOT / "dashboard" / "echo-show-view.template.yaml").read_text(), s)
    dash = yaml.safe_load(text)
    if not s.get("camera"):
        home = next(v for v in dash["views"] if v.get("path") == "echo-show")
        faces = home["cards"][0]["cards"][1]["cards"]
        for i, f in enumerate(faces):
            if "camera.none" in json.dumps(f):
                faces[i] = {
                    "type": "custom:button-card", "show_name": False, "show_icon": False, "show_state": False,
                    "tap_action": {"action": "none"}, "hold_action": {"action": "none"},
                    "styles": {"card": [{"background": "none"}, {"border": "none"}, {"box-shadow": "none"}, {"height": "100vh"}],
                               "custom_fields": {"m": [{"position": "absolute"}, {"inset": "0"}, {"display": "flex"}, {"align-items": "center"}, {"justify-content": "center"}]}},
                    "custom_fields": {"m": "<div style=\"color:white;font-size:4vh;opacity:.8;text-align:center\">No camera configured<br><span style=\"font-size:2.6vh\">Add one in my_settings.yaml</span></div>"},
                }
    left = re.findall(r"__[A-Z_]+__", json.dumps(dash))
    if left:
        die("unfilled placeholders in dashboard: " + ", ".join(sorted(set(left))))
    return "# Echo Show View dashboard - paste into the dashboard's raw configuration editor\n" + dump(dash)


def main():
    s = load_settings()
    if BUILD.exists():
        shutil.rmtree(BUILD)
    (BUILD / "packages").mkdir(parents=True)
    (BUILD / "pyscript").mkdir()
    (BUILD / "www" / "echo-show-view" / "wallpapers").mkdir(parents=True)
    (BUILD / "media" / "echo-show-view").mkdir(parents=True)
    (BUILD / "packages" / "echo_show_view.yaml").write_text(build_package(s))
    (BUILD / "dashboard.yaml").write_text(build_dashboard(s))
    for p in (ROOT / "pyscript").glob("*.py"):
        shutil.copy(p, BUILD / "pyscript" / p.name)
    if not list((ROOT / "media").glob("*.wav")):
        import runpy
        runpy.run_path(str(ROOT / "tools" / "make_sounds.py"), run_name="__main__")
    for p in (ROOT / "media").glob("*.wav"):
        shutil.copy(p, BUILD / "media" / "echo-show-view" / p.name)
    (BUILD / "www" / "echo-show-view" / "wallpapers" / "PUT_WALLPAPERS_HERE.txt").write_text(
        "Drop .jpg/.png/.webp wallpapers in this folder (copied to /config/www/echo-show-view/wallpapers).\n")
    print(f"Done. Copy the contents of {BUILD} into Home Assistant - see docs/INSTALL.md.")
    print(f"Phone sharing webhook id: {s['webhook_id']}")


if __name__ == "__main__":
    main()
