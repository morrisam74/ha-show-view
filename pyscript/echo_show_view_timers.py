"""Echo Show View timers - survive crashes.

Saves every running/paused Echo timer (name + end time) to a small file the
moment it changes, and on Home Assistant start-up restarts any timer that was
lost. A timer that should have finished while Home Assistant was down (within
the last 30 minutes) still rings, so you know it's done.

File: /config/echo_show_view_timers.json
"""
from datetime import datetime, timezone

FILE = "/config/echo_show_view_timers.json"
SLOTS = [1, 2, 3]
READY = False


@pyscript_compile
def _write(path, data):
    import json, os
    tmp = path + ".tmp"
    with open(tmp, "w") as f:
        json.dump(data, f)
        f.flush()
        os.fsync(f.fileno())
    os.replace(tmp, path)


@pyscript_compile
def _read(path):
    import json, os
    if not os.path.exists(path):
        return {}
    try:
        with open(path) as f:
            return json.load(f)
    except Exception:
        return {}


def _hms(secs):
    secs = max(1, int(round(secs)))
    return f"{secs // 3600:02d}:{(secs % 3600) // 60:02d}:{secs % 60:02d}"


def _secs(text):
    try:
        parts = [int(float(p)) for p in str(text).split(":")]
    except Exception:
        return 0
    while len(parts) < 3:
        parts.insert(0, 0)
    return parts[0] * 3600 + parts[1] * 60 + parts[2]


def _snapshot():
    data = {}
    for i in SLOTS:
        t = f"timer.echo_show_view_timer_{i}"
        st = state.get(t)
        attrs = state.getattr(t) or {}
        name = state.get(f"input_text.echo_show_view_timer_{i}_name")
        if st == "active" and attrs.get("finishes_at"):
            data[str(i)] = {"state": "active", "finishes_at": attrs.get("finishes_at"), "name": name}
        elif st == "paused" and attrs.get("remaining"):
            data[str(i)] = {"state": "paused", "remaining": attrs.get("remaining"), "name": name}
    return data


@state_trigger(
    "True",
    watch=[
        "timer.echo_show_view_timer_1", "timer.echo_show_view_timer_1.finishes_at", "timer.echo_show_view_timer_1.remaining",
        "timer.echo_show_view_timer_2", "timer.echo_show_view_timer_2.finishes_at", "timer.echo_show_view_timer_2.remaining",
        "timer.echo_show_view_timer_3", "timer.echo_show_view_timer_3.finishes_at", "timer.echo_show_view_timer_3.remaining",
        "input_text.echo_show_view_timer_1_name", "input_text.echo_show_view_timer_2_name", "input_text.echo_show_view_timer_3_name",
    ],
)
def echo_show_view_timers_save(**kwargs):
    if not READY:
        return
    task.executor(_write, FILE, _snapshot())


@time_trigger("startup")
def echo_show_view_timers_restore():
    global READY
    READY = False
    task.sleep(20)  # let Home Assistant restore its own timer state first
    saved = task.executor(_read, FILE)
    now = datetime.now(timezone.utc)
    for key, d in saved.items():
        i = int(key)
        t = f"timer.echo_show_view_timer_{i}"
        if state.get(t) in ("active", "paused"):
            continue  # Home Assistant already restored it
        name = d.get("name") or "Timer"
        if d.get("state") == "active":
            try:
                end = datetime.fromisoformat(str(d.get("finishes_at")))
            except Exception:
                continue
            left = (end - now).total_seconds()
            if left < -1800:
                continue  # finished long ago, don't ring
            input_text.set_value(entity_id=f"input_text.echo_show_view_timer_{i}_name", value=name)
            # already overdue -> 1 second so it finishes and rings normally
            timer.start(entity_id=t, duration=_hms(left if left > 1 else 1))
            log.info(f"echo_timers: restored {name} on {t} with {int(left)}s left")
        elif d.get("state") == "paused":
            left = _secs(d.get("remaining"))
            if left <= 0:
                continue
            input_text.set_value(entity_id=f"input_text.echo_show_view_timer_{i}_name", value=name)
            timer.start(entity_id=t, duration=_hms(left))
            task.sleep(1)
            timer.pause(entity_id=t)
            log.info(f"echo_timers: restored paused {name} on {t}")
    task.sleep(2)
    READY = True
    task.executor(_write, FILE, _snapshot())
