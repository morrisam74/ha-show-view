# Echo Show View

A glass-style smart-display experience for an **Amazon Echo Show running the View Assist Companion App (VACA)** with Home Assistant. It's designed and tested on the Echo Show 8 (961×601).

Swipe between full-screen faces, run up to three voice timers with a tick-ring countdown, send recipes from your phone and cook step by step, and let the display fall into an analog-clock screensaver when nobody is using it.

> **Status:** early release, private. See [docs/INSTALL.md](docs/INSTALL.md) for the full walkthrough.

## What you get

**Swipe faces** (left ↔ right; the Echo always starts on the Clock):

| Face | What it shows |
|---|---|
| Wallpapers | A gallery of your images plus an "Auto (daily)" Bing picture of the day. Tap to set the background. |
| **Clock** | Large time (12- or 24-hour), date, and a weather pill. Tap the time for the calendar, the pill for the weather. Timer capsules sit along the bottom. |
| Timers | Appears only while a timer runs. A tick-ring countdown per timer, laid out for 1, 2 or 3 timers. |
| Camera | Any Home Assistant camera, live (optional). |
| Now Playing | Music Assistant artwork, track, volume and a library button. |
| Weather & Calendar | A StandBy-style stack you swipe up and down: Today (date, analog clock, weather, next event), Calendar (month view + up next) and Weather (current, hourly, 5-day). |

**Everywhere:**
- A frosted **home button** (bottom left) returns to the Clock from any face.
- A **mini music player** appears while music plays.
- The screen returns to the Clock after **1 minute** of inactivity, except on the camera face, the timer face while a timer runs, and the recipe screen.

**Timers:**
- "Set a pizza timer for 12 minutes" starts a timer, up to three at once.
- An original alert sound plays, music pauses during the alarm and resumes after you press **Stop**, and a glowing border pulses.
- Running timers survive a Home Assistant crash or restart.

**Recipes from your phone** ([iPhone and Android setup](docs/PHONE_SHARING.md)):
- Share a recipe page from Android (Home Assistant app) or iPhone (a Shortcut).
- The Echo shows a photo cover, an ingredient checklist and a one-step-at-a-time **Cook** mode.
- The reader handles schema.org recipes, common recipe plugins and plain blog posts.

**Screensaver** (optional, after 5 minutes idle; turn it on or off with `screensaver:` in `my_settings.yaml`):
- An analog clock with big numerals.
- Swipe up or down on the right edge to pick a color from a color wheel, or swipe left or right for photo mode.
- Wakes on touch, a voice request, a timer alert, or a sharp change in the room's light level. You can add lights, buttons or motion sensors as wake triggers.

**Hidden gestures on the Clock face:**
- Hold the **top-left corner** for 3 seconds to start the screensaver (when it's turned on).
- Hold the **top-right corner** for 3 seconds to toggle a software **mic mute**, which shows a red badge. This avoids the hardware mic button, which can leave VACA deaf until the app restarts.

## Requirements

| Needed | Why |
|---|---|
| Home Assistant 2025.x or newer | The template, timer and webhook features used here. |
| [View Assist](https://dinki.github.io/View-Assist/) + [View Assist Companion App](https://github.com/msp1974/ViewAssist_Companion_App) (app **and** integration) | Runs the Echo as a display and voice satellite. |
| [Music Assistant](https://music-assistant.io/) | Voice music, Now Playing and the library. |
| [Pyscript](https://github.com/custom-components/pyscript) (Marketplace) | Recipe reader, crash-safe timers, wallpapers and the daily picture. |
| Marketplace dashboard cards: **button-card**, **layout-card**, **swipe-card**, **card-mod** | The dashboard. |
| A weather integration (e.g. Open-Meteo) | The Weather & Calendar face and the clock's weather pill. |

## Install in short

1. Install the requirements above.
2. In **Developer tools → Template**, paste [`tools/find_my_entities.jinja`](tools/find_my_entities.jinja). Save the output as `my_settings.yaml` and check it.
3. Run `python3 tools/configure.py`. It writes a ready-to-copy `build/` folder.
4. Copy `build/` into Home Assistant, restart, and paste `build/dashboard.yaml` into a new dashboard.
5. Point View Assist at the new dashboard and refresh the Echo.

The full step-by-step walkthrough is in **[docs/INSTALL.md](docs/INSTALL.md)**. Phone sharing setup is in **[docs/PHONE_SHARING.md](docs/PHONE_SHARING.md)**, and every gesture and voice command is in **[docs/USING.md](docs/USING.md)**.

## Repository layout

```
dashboard/   echo-show-view.template.yaml    the dashboard, with placeholders
packages/    echo_show_view.template.yaml    helpers, a template sensor, 8 automations
pyscript/    echo_show_view_recipe.py        recipe reader (JSON-LD, plugins, plain blogs)
             echo_show_view_timers.py        saves timers and restores them after a crash
             echo_show_view_wallpapers.py    wallpaper gallery and daily picture
media/       (generated)                     original alert sounds, created by tools/make_sounds.py during configure
tools/       find_my_entities.jinja          suggests your settings
             configure.py                    fills the templates and writes build/
docs/        INSTALL, PHONE_SHARING, USING, TROUBLESHOOTING
```

## Licence

MIT. See [LICENSE](LICENSE). The alert sounds are generated by `tools/make_sounds.py` when you run the configure script, and are covered by the same licence.
