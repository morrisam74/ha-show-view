#!/usr/bin/env python3
"""Echo Show View - fill the templates with your own entity names.

    cp settings.example.yaml my_settings.yaml   # then edit it
    python3 tools/configure.py                  # writes everything to build/

Needs Python 3.8+ and PyYAML (`pip install pyyaml`; Home Assistant's
Terminal & SSH / Studio Code Server add-ons already have it).
"""
import html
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



# --- music screens: which player they follow (generated JavaScript) ---
def target_fn(ma, son, grp):
    return ("((st) => { const E = '%s', S = '%s', G = '%s'; const g = st[G], so = st[S], e = st[E]; "
            "if (g && g.state === 'playing') return G; if (e && e.state === 'playing') return E; if (so && so.state === 'playing') return S; "
            "const c = [[G, g, 10000], [E, e, 5000], [S, so, 0]].filter(([k, x]) => x && Date.now() - new Date(x.last_changed).getTime() < 1800000 && (x.state === 'paused' || (x.state === 'idle' && (x.attributes.media_title || x.attributes.entity_picture)))); "
            "c.sort((p, q) => (new Date(q[1].last_changed).getTime() + q[2]) - (new Date(p[1].last_changed).getTime() + p[2])); return c.length ? c[0][0] : E; })") % (ma, son, grp)


def sonos_target_fn(ma, room):
    return ("((st) => { const E = '%s', R = '%s'; const e = st[E]; if (e && e.state === 'playing') return E; let s = window.__echoSel; "
            "if (!s) { try { s = localStorage.getItem('echoSonosSel'); } catch (x) {} } if (!s || !st[s]) s = R; "
            "const gm = (st[s] || {attributes:{}}).attributes.group_members; const co = gm && gm[0] && st[gm[0]] ? gm[0] : s; const c = st[co]; if (c && String(c.attributes.media_content_id || '').indexOf(':8097/') >= 0 && window.__echoMaFor) { const m = window.__echoMaFor(co); if (m && st[m]) return m; } return co; })") % (ma, room)


def sonos_module(room, spk):
    js = r"""const __SPK = __SPKLIST__, __ROOM = '__ROOMID__'; const __he = x => String(x == null ? '' : x).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); const __hh = () => document.querySelector('home-assistant').hass; window.__echoSonosSel = (st) => { let s = window.__echoSel; if (!s) { try { s = localStorage.getItem('echoSonosSel'); } catch (x) {} } return s && st[s] ? s : __ROOM; }; window.__echoSonosCo = (st) => { const s = window.__echoSonosSel(st); const gm = (st[s] || {attributes:{}}).attributes.group_members; return gm && gm[0] && st[gm[0]] ? gm[0] : s; }; window.__echoSpkList = (st) => { const h = __hh(); const l = __SPK.length ? __SPK : Object.values(h.entities || {}).filter(x => x.platform === 'sonos' && x.entity_id.startsWith('media_player.')).map(x => x.entity_id); return l.filter(e => st[e] && st[e].state !== 'unavailable'); }; window.__echoMaFor = (eid) => { const h = __hh(); const en = (h.entities || {})[eid]; const d = en && (h.devices || {})[en.device_id]; const id = d && (d.identifiers || []).find(i => i[0] === 'sonos'); if (!id) return null; const m = Object.values(h.entities).find(x => x.platform === 'music_assistant' && x.entity_id.startsWith('media_player.') && (((h.devices || {})[x.device_id] || {}).identifiers || []).some(i => i[1] === id[1])); return m ? m.entity_id : null; }; window.__echoSpkName = (st, e) => (st[e] && st[e].attributes.friendly_name) || e; window.__echoSpkLabel = (st) => { const co = window.__echoSonosCo(st); const gm = (st[co] || {attributes:{}}).attributes.group_members || [co]; return window.__echoSpkName(st, co) + (gm.length > 1 ? ' + ' + (gm.length - 1) : ''); }; window.__echoSpkAct = (act, e) => { if (window.__echoMoved) return; const h = __hh(); const st = h.states; const co = window.__echoSonosCo(st); let p = null; if (act === 'sel') { window.__echoSel = e; try { localStorage.setItem('echoSonosSel', e); } catch (x) {} p = h.callService('homeassistant', 'update_entity', {entity_id: e}); } else if (act === 'join') p = h.callService('media_player', 'join', {entity_id: co, group_members: [e]}); else if (act === 'unjoin') p = h.callService('media_player', 'unjoin', {entity_id: e}); else if (act === 'all') p = h.callService('media_player', 'join', {entity_id: co, group_members: window.__echoSpkList(st).filter(x => x !== co)}); else if (act === 'none') p = Promise.all(((st[co] || {attributes:{}}).attributes.group_members || []).filter(x => x !== co).map(x => h.callService('media_player', 'unjoin', {entity_id: x}))); else if (act === 'vup' || act === 'vdn') { const pv = (window.__echoSpkPend = window.__echoSpkPend || {})[e]; const v = pv && Date.now() - pv.at < 2500 ? pv.v : Number((st[e] || {attributes:{}}).attributes.volume_level) || 0; const nv = Math.max(0, Math.min(1, Math.round((v + (act === 'vup' ? 0.02 : -0.02)) * 100) / 100)); window.__echoSpkPend[e] = {v: nv, at: Date.now()}; p = h.callService('media_player', 'volume_set', {entity_id: e, volume_level: nv}); } if (p && p.catch) p.catch(err => { window.__echoSpkMsg = 'Could not do that: ' + ((err && (err.message || err.code)) || 'error'); window.__echoSpkRender(); setTimeout(() => { window.__echoSpkMsg = ''; window.__echoSpkRender(); }, 4000); }); window.__echoSpkRender(); }; window.__echoSpkOpen = () => { if (window.__echoMoved) return; window.__echoSpkIsOpen = true; window.__echoSpkRender(); }; window.__echoSpkClose = () => { if (window.__echoMoved) return; window.__echoSpkIsOpen = false; const d = document.getElementById('echoSpk'); if (d) d.remove(); }; window.__echoSpkRender = () => { if (!window.__echoSpkIsOpen) return; const st = __hh().states; let d = document.getElementById('echoSpk'); if (!d) { d = document.createElement('div'); d.id = 'echoSpk'; d.setAttribute('style', 'position:fixed;inset:0;z-index:2000;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;font-family:-apple-system, Helvetica Neue, Roboto, sans-serif;color:white;text-align:left'); ['touchstart', 'touchmove'].forEach(t => d.addEventListener(t, ev => ev.stopPropagation(), {passive: true})); document.body.appendChild(d); } const co = window.__echoSonosCo(st), gm = (st[co] || {attributes:{}}).attributes.group_members || [co]; const chip = (on, label, act, e) => `<div onpointerup="window.__echoSpkAct('${act}','${e}')" style="padding:1vh 2vh;border-radius:999px;font-size:2vh;font-weight:600;white-space:nowrap;cursor:pointer;${on ? 'background:rgba(255,255,255,.92);color:#111' : 'background:rgba(255,255,255,.14);color:white;border:1px solid rgba(255,255,255,.25)'}">${label}</div>`; const vb = (icon, act, e) => `<div onpointerup="window.__echoSpkAct('${act}','${e}')" style="width:6vh;height:6vh;border-radius:50%;background:rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none"><ha-icon icon="${icon}" style="--mdc-icon-size:3.2vh"></ha-icon></div>`; const rows = window.__echoSpkList(st).map(e => { const s = st[e], a = s.attributes, inG = gm.includes(e), isCo = e === co; const sub = s.state === 'playing' || s.state === 'paused' ? (s.state === 'paused' ? 'Paused · ' : '') + __he(a.media_title || '') + (a.media_artist ? ' · ' + __he(a.media_artist) : '') : (s.state === 'idle' ? 'Idle' : __he(s.state)); return `<div style="display:flex;align-items:center;gap:1.6vh;padding:1.4vh 1.8vh;border-radius:20px;${inG ? 'background:rgba(255,255,255,.12)' : ''}"><div onpointerup="window.__echoSpkAct('sel','${e}')" style="flex:1;min-width:0;cursor:pointer"><div style="font-size:2.7vh;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${isCo ? '<ha-icon icon="mdi:speaker" style="--mdc-icon-size:2.6vh;margin-right:.8vh;color:#4fc3f7"></ha-icon>' : ''}${__he(window.__echoSpkName(st, e))}</div><div style="font-size:1.8vh;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${sub}</div></div>${isCo ? (gm.length > 1 ? '<div style="font-size:1.9vh;opacity:.7;padding:0 1vh">Controls</div>' : '') : chip(inG, inG ? '&#10003; Grouped' : '+ Group', inG ? 'unjoin' : 'join', e)}${vb('mdi:volume-minus', 'vdn', e)}<div style="font-size:2.2vh;font-weight:600;width:5vh;text-align:center">${Math.round(((window.__echoSpkPend || {})[e] && Date.now() - window.__echoSpkPend[e].at < 2500 ? window.__echoSpkPend[e].v : Number(a.volume_level) || 0) * 100)}</div>${vb('mdi:volume-plus', 'vup', e)}</div>`; }).join(''); const msg = window.__echoSpkMsg ? `<div style="margin-top:1.4vh;font-size:2vh;color:#ffb74d">${__he(window.__echoSpkMsg)}</div>` : ''; d.innerHTML = `<div style="width:min(88vw, 1000px);max-height:88vh;display:flex;flex-direction:column;background:rgba(28,28,32,.86);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.22);border-radius:30px;padding:3vh 3vh 2.4vh;box-sizing:border-box;box-shadow:0 20px 60px rgba(0,0,0,.5)"><div style="display:flex;align-items:center;gap:1.4vh;margin-bottom:1.6vh;flex:none"><div style="font-size:3.6vh;font-weight:700;flex:1">Speakers</div>${chip(false, 'Group all', 'all', '')}${chip(false, 'Ungroup', 'none', '')}${chip(true, 'Done', 'close', '')}</div><div style="font-size:1.9vh;opacity:.7;margin-bottom:1.2vh;flex:none">Tap a speaker's name to control it. Grouped speakers play in sync.</div><div style="overflow-y:auto;flex:1;min-height:0;scrollbar-width:none">${rows}</div>${msg}</div>`; d.querySelectorAll('[onpointerup*="close"]').forEach(x => x.setAttribute('onpointerup', 'window.__echoSpkClose()')); }; window.__echoSpkRender(); """
    return js.replace('__SPKLIST__', json.dumps(spk)).replace('__ROOMID__', room)


def music_js(s):
    ma = s["music_player"]
    son = s.get("sonos_player") or "media_player.none"
    grp = s.get("sonos_group") or "media_player.none"
    if (s.get("music_mode") or "echo") == "sonos":
        if not s.get("sonos_player"):
            raise SystemExit("music_mode: sonos needs sonos_player (the Sonos speaker in the Echo's room)")
        return sonos_target_fn(ma, son), sonos_module(son, list(s.get("sonos_speakers") or []))
    return target_fn(ma, son, grp), ""


CHAR_OPTIONS = ["Auto (by month)", "Demo (play all)", "Plants & birds", "New Year", "Valentine's Day", "St. Patrick's Day", "Easter",
                "Mother's Day", "Memorial Day", "Father's Day", "Fourth of July", "Labor Day", "Halloween",
                "Thanksgiving", "Christmas", "Plants only", "Birds only", "Off"]


def characters_option(s):
    v = s.get("characters", "auto")
    if v is True or v is None or str(v).strip().lower() in ("auto", "on", "true", "yes", ""):
        return "Auto (by month)"
    if v is False or str(v).strip().lower() in ("off", "false", "no", "none"):
        return "Off"
    for o in CHAR_OPTIONS:
        if o.lower() == str(v).strip().lower():
            return o
    raise SystemExit("characters: must be auto, off, or one of: " + ", ".join(CHAR_OPTIONS))


CLOCK_FONTS = ["System", "Rounded", "Condensed", "Block", "Digital", "Elegant", "Modern", "Retro"]


def clock_font(s):
    v = str(s.get("clock_font") or "System").strip()
    for o in CLOCK_FONTS:
        if o.lower() == v.lower():
            return o
    if not re.fullmatch(r"[A-Za-z0-9 ]{1,40}", v):
        raise SystemExit("clock_font: use one of " + ", ".join(CLOCK_FONTS) + ", or the name of a Google Font (letters, numbers and spaces)")
    return v


def camera_choices(s):
    v = s.get("camera_choices") or []
    if isinstance(v, str):
        v = [x.strip() for x in v.split(",")]
    v = [str(x).strip() for x in v if str(x).strip()]
    for x in v:
        if not re.fullmatch(r"camera\.[a-z0-9_]+", x):
            raise SystemExit("camera_choices: " + x + " is not a camera entity id")
    return ",".join(v)


def clock_weight(s):
    v = str(s.get("clock_font_weight") or "Regular").strip().capitalize()
    if v not in ("Thin", "Regular", "Bold"):
        raise SystemExit("clock_font_weight: use Thin, Regular or Bold")
    return v


def clock_font_options(s):
    f = clock_font(s)
    return CLOCK_FONTS + ([f] if f not in CLOCK_FONTS else [])


def bg_folder(s):
    v = str(s.get("background_folder") or "/config/www/echo-show-view/wallpapers").strip().rstrip("/")
    if not re.fullmatch(r"/[A-Za-z0-9 _./{}-]+", v) or ".." in v:
        raise SystemExit("background_folder: use a full folder path such as /media/echo-backgrounds")
    return v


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
        "__WEATHER_BACKUP__": s.get("weather_backup") or "weather.none",
        "__TEMP_SENSOR__": s.get("temp_sensor") or "sensor.none",
        "__WEATHER_CITY__": html.escape(str(s.get("weather_city") or "My Location")),
        "__CRIT3D_BASE__": "/local/echo-show-view/critters3d/",
        "__CAMERA__": s.get("camera") or "camera.none",
        "__CAMERA_CHOICES__": camera_choices(s),
        "__DASH__": s["dashboard_path"],
        "__WALL__": "/local/echo-show-view/cache/",
        "__BG_SOURCE__": bg_folder(s),
        "__BG_ALBUM__": str(s.get("background_album") or "").replace("'", ""),
        "__BG_CACHE__": "/config/www/echo-show-view/cache",
        "__TIMER_SOUND__": "media-source://media_source/local/echo-show-view/echo_timer_alert_b.wav",
        "__DAILY_PICTURE__": "true" if s.get("daily_picture", True) else "false",
        "__BING_MARKET__": str(s.get("bing_market") or "en-US"),
        "__ECHO_ID__": "echo",
        "__BUILD__": "manual",
        "__SHARE_DEFAULT__": "true" if s.get("android_share", True) else "false",
        "__WEBHOOK_ID__": s["webhook_id"],
        "__CALENDARS__": json.dumps(cals),
        "__WAKE_MOTION__": json.dumps(list(s.get("wake_motion_sensors") or [])),
        "__SAVER_ENABLED__": "true" if s.get("screensaver", True) else "false",
        "__CLOCK_24H_ACTION__": "turn_on" if s.get("clock_24h", False) else "turn_off",
        "__AUTO_SAVER_ACTION__": "turn_on" if s.get("screensaver", True) else "turn_off",
        "__MUSIC_MODE__": (s.get("music_mode") or "echo"),
        "__SONOS_FAVORITES__": s.get("sonos_favorites_sensor") or "sensor.sonos_favorites",
        "__SONOS_PLAYER__": s.get("sonos_player") or "media_player.none",
        "__SONOS_GROUP__": s.get("sonos_group") or "media_player.none",
        "__CHARACTERS_OPTION__": characters_option(s),
        "__CLOCK_FONT_OPTIONS__": "\n".join("      - " + json.dumps(f) for f in clock_font_options(s)),
        "__CLOCK_FONT__": clock_font(s),
        "__CLOCK_WEIGHT__": clock_weight(s),
        "__SETUP_SIG__": ("clock_24h=" + ("true" if s.get("clock_24h", False) else "false") + ";characters=" + characters_option(s) + ";screensaver=" + ("true" if s.get("screensaver", True) else "false") + ";font=" + clock_font(s) + ";weight=" + clock_weight(s))[-100:],
    }
    tfn, sjs = music_js(s)
    rep = {"__TARGET_FN_Q__": tfn.replace("'", "''"), "__TARGET_FN__": tfn, "__SONOS_JS__": sjs, **rep}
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
    shutil.copytree(ROOT / "www" / "critters3d", BUILD / "www" / "echo-show-view" / "critters3d")
    for p in (ROOT / "media").glob("*.wav"):
        shutil.copy(p, BUILD / "media" / "echo-show-view" / p.name)
    (BUILD / "www" / "echo-show-view" / "wallpapers" / "PUT_WALLPAPERS_HERE.txt").write_text(
        "Drop .jpg/.png/.webp wallpapers in this folder (copied to /config/www/echo-show-view/wallpapers),\n"
        "or set background_folder in my_settings.yaml to any other folder Home Assistant can read.\n")
    print(f"Done. Copy the contents of {BUILD} into Home Assistant - see docs/INSTALL.md.")
    print(f"Phone sharing webhook id: {s['webhook_id']}")


if __name__ == "__main__":
    main()
