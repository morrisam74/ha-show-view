# Echo Show View

A glass-style smart-display experience for an **Amazon Echo Show** with Home Assistant: a LineageOS Echo running the **Kiosk Satellite** app (recommended), or a stock Echo Show in its Silk browser. It's designed and tested on the Echo Show 8 (961×601).

Swipe between full-screen faces, run up to three voice timers with a tick-ring countdown, send recipes from your phone and cook step by step, and let the display fall into an analog-clock screensaver when nobody is using it.

> **Install:** add `morrisam74/ha-show-view` in **Settings → Marketplace → Add from link** (type Dashboard), make a new dashboard with `strategy: type: custom:echo-show-view`, and answer the setup questions. See [docs/INSTALL.md](docs/INSTALL.md).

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
- Running timers survive a Home Assistant restart.

**Recipes from your phone** ([iPhone and Android setup](docs/PHONE_SHARING.md)):
- Send a recipe from any phone, no app needed: guests scan the Echo's QR code; your own iPhone uses a Shortcut and Android the Echo's share page on the home screen. See [docs/PHONE_SHARING.md](docs/PHONE_SHARING.md).
- The Echo shows a photo cover, an ingredient checklist and a one-step-at-a-time **Cook** mode.
- The reader handles schema.org recipes, common recipe plugins and plain blog posts.

**Screensaver** (optional, after 5 minutes idle; turn it on or off on the setup page):
- An analog clock with big numerals.
- Swipe up or down on the right edge to pick a color from a color wheel, or swipe left or right for photo mode.
- Wakes on touch, a voice request, a timer alert, or a sharp change in the room's light level. You can add lights, buttons or motion sensors as wake triggers.

**Hidden gestures on the Clock face:**
- Hold the **top-left corner** for 3 seconds to start the screensaver (when it's turned on).
- Hold the **top-right corner** for 3 seconds to toggle a software **mic mute**, which shows a red badge. This avoids the hardware mic button, which can leave the Echo app deaf until it restarts.

## Requirements

| Needed | Why |
|---|---|
| Home Assistant 2026.11 or newer | The built-in Marketplace and the features used here. |
| [Kiosk Satellite](https://kiosksatellite.com) on a LineageOS Echo, added through ESPHome ([guide](docs/KIOSK_SATELLITE.md)) | Shows the dashboard and is the Home Assistant voice satellite. A stock Echo Show uses Silk instead ([STOCK_ECHO.md](docs/STOCK_ECHO.md)); the View Assist Companion App with View Assist still works as a legacy option. |
| [Music Assistant](https://music-assistant.io/) | Voice music, Now Playing and the library. |
| [Pyscript](https://github.com/custom-components/pyscript) (Marketplace), optional | The [Extras](docs/EXTRAS.md): recipe reader, background folders and the daily picture. |
| Marketplace dashboard cards: **button-card**, **layout-card**, **swipe-card**, **card-mod** | The dashboard. |
| A weather integration (e.g. Open-Meteo) | The Weather & Calendar face and the clock's weather pill. |

## Install in short

1. Install the requirements above.
2. **Settings → Marketplace → Add from link**: `morrisam74/ha-show-view`, type **Dashboard**. Download it and reload the page.
3. **Settings → Dashboards → Add dashboard** (one per Echo). In its raw configuration editor, paste:
   ```yaml
   strategy:
     type: custom:echo-show-view
   ```
4. Reload. The setup screen asks which Echo, music, weather, cameras, calendars, clock and backgrounds, then creates the helpers and automations and sets the dashboard as the Echo's start page.

The step-by-step guide is in **[docs/INSTALL.md](docs/INSTALL.md)**. Optional extras (recipes, background folders, daily picture) are in **[docs/EXTRAS.md](docs/EXTRAS.md)**, phone sharing is in **[docs/PHONE_SHARING.md](docs/PHONE_SHARING.md)**, and every gesture and voice command is in **[docs/USING.md](docs/USING.md)**. To install from the files by hand instead, see [docs/MANUAL_INSTALL.md](docs/MANUAL_INSTALL.md).

**Echo Show without a jailbreak?** Newer Echo Shows (Echo Show 10, 11, 15, 21) can run the dashboard in Amazon's Silk browser, with Alexa as the voice assistant. Choose **Stock Echo Show** on the setup page and follow **[docs/STOCK_ECHO.md](docs/STOCK_ECHO.md)**.

**Meta Portal?** Portals can run Kiosk Satellite once ADB is turned on, with no flashing or rooting. Follow **[docs/PORTAL_GO.md](docs/PORTAL_GO.md)** for the Portal Go or **[docs/PORTAL_PLUS.md](docs/PORTAL_PLUS.md)** for the Portal+. A Raspberry Pi can keep a Portal's updates hands-free: **[docs/PORTAL_PI_HELPER.md](docs/PORTAL_PI_HELPER.md)**. [`tools/portal`](tools/portal) has one-click scripts for each step: install Kiosk Satellite, make it the home screen, turn off WhatsApp, Wi-Fi ADB, reboot and undo.

**Want an AI assistant to walk you through it?** Paste **[INSTALL-WITH-AI.md](INSTALL-WITH-AI.md)** into Claude, ChatGPT or another assistant that can read GitHub. It reads the current docs, checks your setup, keeps your secrets out of the chat and guides you a few steps at a time. It also covers an experimental private Alexa skill that opens the dashboard on a stock Echo.

## Repository layout

```
dist/        ha-show-view.js                 the Marketplace download: dashboard strategy + setup screen
             critters3d/, sounds/            characters and timer sounds it uses
hacs.json                                    Marketplace details
dashboard/   echo-show-view.template.yaml    the dashboard, with placeholders
packages/    echo_show_view.template.yaml    helpers, a template sensor, 8 automations
pyscript/    echo_show_view_recipe.py        recipe reader (JSON-LD, plugins, plain blogs)
             echo_show_view_timers.py        saves timers and restores them after a crash
             echo_show_view_wallpapers.py    wallpaper gallery and daily picture
media/       (generated)                     original alert sounds, created by tools/make_sounds.py during configure
tools/       build_strategy.py               builds dist/ from the templates (run after editing them)
             find_my_entities.jinja          suggests your settings (manual install)
             configure.py                    fills the templates and writes build/
             portal/                         Meta Portal setup scripts (Windows .cmd and portal.sh)
docs/        INSTALL, EXTRAS, MANUAL_INSTALL, PHONE_SHARING, PORTAL_GO, PORTAL_PLUS, USING, TROUBLESHOOTING
```

## Licence

MIT. See [LICENSE](LICENSE). The alert sounds are generated by `tools/make_sounds.py` when you run the configure script, and are covered by the same licence.
