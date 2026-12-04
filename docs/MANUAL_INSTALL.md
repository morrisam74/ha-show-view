# Manual install (without the Marketplace)

> Most people should use the [Marketplace install](INSTALL.md) instead. This page is for installing from the files by hand, for example to change the templates.

This guide takes you from a working View Assist Echo to the full Echo Show View setup. Plan on 30–45 minutes. Each part ends with a quick check, so you know it worked before moving on.

- [Part 1 – Prerequisites](#part-1--prerequisites)
- [Part 2 – Find your entities](#part-2--find-your-entities)
- [Part 3 – Build your copy](#part-3--build-your-copy)
- [Part 4 – Copy the files into Home Assistant](#part-4--copy-the-files-into-home-assistant)
- [Part 5 – Create the dashboard](#part-5--create-the-dashboard)
- [Part 6 – Point View Assist at it](#part-6--point-view-assist-at-it)
- [Part 7 – Wallpapers](#part-7--wallpapers)
- [Part 8 – Final checks](#part-8--final-checks)
- Then: [set up recipe sharing on your iPhone and Android phones](PHONE_SHARING.md)

---

## Part 1 – Prerequisites

Install these first. Most come from the **Marketplace** (**Settings → Marketplace**), which replaced HACS in Home Assistant 2026.11. If you installed any of these through HACS before upgrading, they moved over to the Marketplace on their own, so you can skip them.

| # | What | Where | Notes |
|---|---|---|---|
| 1 | **View Assist** integration | Settings → Marketplace (integration) | Follow the View Assist docs to add your Echo as a display. |
| 2 | **View Assist Companion App**, the app **and** the integration | APK on the Echo, plus Settings → Marketplace (integration) | The integration is the step people most often skip. |
| 3 | **Music Assistant** | Add-on/app + integration | Add your music providers, then confirm the Echo shows up as a Music Assistant player. |
| 4 | **Pyscript** | Settings → Marketplace (integration) | Add it under **Settings → Devices & services**. |
| 5 | **button-card**, **layout-card**, **swipe-card**, **card-mod** | Settings → Marketplace (dashboard cards) | Reload the browser after installing. |
| 6 | A **weather** integration | Settings → Devices & services | Open-Meteo works well and needs no account. |

Add these to `configuration.yaml`. Skip any block you already have:

```yaml
homeassistant:
  packages: !include_dir_named packages

pyscript:
  allow_all_imports: true
```

Restart Home Assistant.

✅ **Check:** say the wake word to the Echo and ask something simple. Then play any song on the Echo's Music Assistant player from Home Assistant.

---

## Part 2 – Find your entities

You don't need to hunt through entity lists. A template does it for you.

1. Open **Developer tools → Template**.
2. Delete what's in the left box. Paste the entire contents of [`tools/find_my_entities.jinja`](../tools/find_my_entities.jinja).
3. The right-hand box now shows a ready-made settings file. It's built from your system:
   - `vaca_device`: your Echo's VACA name, like `vaca_amzn_echo_show_8_1234`.
   - `view_assist_entity`: the View Assist display sensor.
   - `music_player`: the Echo's Music Assistant player. Other players are listed as comments.
   - `music_mode`: `echo` (music on the Echo) or `sonos` (the Echo is a touch remote for your Sonos speakers, with grouping). For `sonos`, also set `sonos_player` (the Sonos in the Echo's room) and enable the Sonos Favorites sensor. See [Using → Music, Pandora and Sonos](USING.md#music-pandora-and-sonos).
   - `weather_entity`, `camera`: the first match comes first, with the alternatives as comments.
   - `calendars`: every calendar, commented out. Remove the `#` in front of the ones you want.
   - `clock_24h`: `false` for a 12-hour clock (2:05), `true` for 24-hour (14:05). You can change it later too.
   - `screensaver`: `true` for the analog-clock screensaver, `false` to leave it out.
   - `wake_lights` and `wake_motion_sensors`: suggested from the room the Echo is assigned to. These only matter when the screensaver is on.
4. Copy the output into a new file named **`my_settings.yaml`** in the root of this repository, next to `settings.example.yaml`.
5. Read through it once:
   - Every `???` means something wasn't found. Go back to Part 1 for those.
   - Delete any comment lines you don't need.
   - For a calendar, you can add `color: "#ffb74d"` and `icon: mdi:cake-variant`.

> **Doing it by hand instead?** Copy `settings.example.yaml` to `my_settings.yaml` and fill it in. You'll find each entity id under **Settings → Devices & services → Entities**. Search for your Echo's name, then open the entity and copy the id from its settings.

✅ **Check:** `my_settings.yaml` contains no `???`.

---

## Part 3 – Build your copy

The repository files contain placeholders like `__VACA__`. `configure.py` replaces them with your settings and writes everything you need into a `build/` folder.

You can run it on any computer with Python 3:

```bash
pip install pyyaml            # once
python3 tools/configure.py
```

What it does:
- It generates a **private webhook id** for phone sharing the first time it runs, and saves it to `my_settings.yaml`. Keep it private, because anyone on your network with this id can open pages on your Echo.
- It leaves out the face for any optional part you didn't set. With no camera, the camera face says "No camera configured", and with no wake lights there's no wake automation.
- It stops with a clear message if anything is missing.

✅ **Check:** the script prints `Done.` and you now have:

```
build/dashboard.yaml
build/packages/echo_show_view.yaml
build/pyscript/echo_show_view_recipe.py, echo_show_view_timers.py, echo_show_view_wallpapers.py
build/www/echo-show-view/wallpapers/
build/www/echo-show-view/critters3d/   (3D character animation frames)
build/media/echo-show-view/echo_timer_alert_a.wav, _b.wav, _c.wav
```

---

## Part 4 – Copy the files into Home Assistant

Use the **Studio Code Server** or **File editor** add-on, Samba, or SSH:

| From `build/` | To Home Assistant |
|---|---|
| `packages/echo_show_view.yaml` | `/config/packages/echo_show_view.yaml` |
| `pyscript/*.py` | `/config/pyscript/` |
| `www/echo-show-view/` | `/config/www/echo-show-view/` |
| `media/echo-show-view/` | `/media/echo-show-view/` |

Then:
1. **Developer tools → YAML → Check configuration.** It should report no errors.
2. **Restart** Home Assistant. A full restart is needed the first time, so the new `/config/www` folder is picked up.

✅ **Check:** under **Settings → Devices & services → Entities**, search for `echo_show_view`. You should see:
- timers 1–3
- the input text and boolean helpers
- `sensor.echo_show_view_now_playing`
- `sensor.echo_show_view_wallpapers`, which appears about 15 seconds after the restart

Under **Settings → Automations**, you should see about 7–8 automations starting with "Echo Show".

---

## Part 5 – Create the dashboard

1. **Settings → Dashboards → Add dashboard → New dashboard from scratch.**
2. Set the title to `Echo Show View`. Set the URL to `echo-show-view`, or whatever `dashboard_path` you used. Turn off *Show in sidebar* if you like.
3. Open the new dashboard, then click **⋮ → Edit dashboard → ⋮ → Raw configuration editor.**
4. Select everything, then paste the whole of `build/dashboard.yaml` and **Save**.

✅ **Check:** on your computer, open `/echo-show-view/echo-show`. You should see the clock with your weather pill. Swiping between faces works only on the Echo itself, but the page should load without red error cards.

---

## Part 6 – Point View Assist at it

In **Settings → Devices & services → View Assist**, open your Echo display's **Configure** options:

| Option | Set it to |
|---|---|
| Dashboard | `/echo-show-view` |
| Home screen | `/echo-show-view/echo-show` |
| Music screen (if offered) | the same home screen, so View Assist doesn't open its own music page |

Option names vary a little between View Assist versions. The aim is that every View Assist "go home" lands on `/echo-show-view/echo-show`.

Recommended: set the **Echo's Home Assistant user** to a dark theme. That removes the brief blue flashes between screens. Do this under **Profile → Theme** while logged in as that user on the Echo.

Finally, press the Echo's **Refresh** button entity (`button.<vaca_device>_refresh`), or restart the app.

✅ **Check:**
- The Echo opens on the Clock.
- Swiping left and right moves between faces.
- The frosted home button appears on every face except the Clock.

---

## Part 7 – Wallpapers

- **Your own images:** put pictures in the folder set by `background_folder` in `my_settings.yaml` (default `/config/www/echo-show-view/wallpapers`). It can be any folder Home Assistant can read, including a NAS share or mounted Google Drive under `/media` (see [EXTRAS.md](EXTRAS.md#background-folder)). Copies and thumbnails are made within 10 minutes. Pull down on the Wallpapers face to do it right away.
- **Daily picture:** the "Auto (daily)" wallpaper is the Bing picture of the day, refreshed hourly. Turn it off with `daily_picture: false`, or change the region with `bing_market:` (for example `en-GB`).

Swipe to the far-left face on the Echo and tap a picture to use it.

**12- or 24-hour clock:** the clock starts in the format you chose with `clock_24h` in `my_settings.yaml`. To change it later, switch `input_boolean.echo_show_view_clock_24h` on (24-hour) or off (12-hour) in **Settings → Devices & services → Helpers**. Your choice is kept across restarts.

---

## Part 8 – Final checks

| Try | Expected |
|---|---|
| "Set a pasta timer for 2 minutes" | The Timer face appears. A capsule shows at the bottom of the Clock. At zero, the alert plays and **Stop** appears. |
| "Play some jazz" | Music starts. The mini player appears and Now Playing fills in. |
| Leave the Echo alone for 5 minutes (only with `screensaver: true`) | The screensaver clock appears. Swipe up or down on the right edge to change its color. |
| Hold the top-right corner of the Clock for 3 seconds | "Microphone off" and a red badge. Hold it again to turn the mic back on. |
| Share a recipe from your phone | Set up your iPhone or Android phone with [PHONE_SHARING.md](PHONE_SHARING.md), then share a recipe page. The Echo opens the recipe cover. |

Something not right? See [TROUBLESHOOTING.md](TROUBLESHOOTING.md).
