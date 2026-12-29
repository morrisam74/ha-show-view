# Meta Portal+ with Kiosk Satellite

The big-screen Portal+ can run Kiosk Satellite and any Home Assistant dashboard once ADB is turned on. No flashing or rooting is needed, and it works on its own: you don't need a Portal Go or an Echo as well.

These steps were worked out on a **first-generation Portal+** (codename `aloha`, Android 9, 1920 x 1080). The second-generation Portal+ should work the same way, but it hasn't been tested here. The scripts check the Android version and use the right commands for it.

Scripts for every step are in [`tools/portal`](../tools/portal), shared with the [Portal Go](PORTAL_GO.md). There's a `.cmd` for Windows (double-click it) and `portal.sh` for macOS/Linux. Each Windows script writes a `.log` file next to itself.

## What you need

- A computer with Android **platform-tools** (`adb`) from <https://developer.android.com/tools/releases/platform-tools>. The Windows scripts find `adb.exe` on the PATH, next to the scripts, or in a `platform-tools` folder in Downloads.
- A **USB-C data cable**. Some charging cables carry no data. The port is on the back of the Portal+, with no cover to remove.
- The Portal+ plugged in to power and set up on your Wi-Fi.

## 1. Turn on ADB

On the Portal, open **Settings → Debug**, tap **ADB Enabled**, and enter your PIN if it asks. Plug in the USB cable. When the Portal asks whether to trust the computer, tick **Always allow** and tap **Allow**.

## 2. Install Kiosk Satellite

Run **`1-install-kiosk-satellite.cmd`** (or `./portal.sh install`).

It installs the latest Kiosk Satellite with most of its permissions granted, lets it install its own updates, and opens it. It also prints the Portal's Wi-Fi address.

## 3. Finish the setup wizard

Use the Portal's screen, or open `http://<portal address>:2324` on your computer, which is easier for pasting a token.

1. Give it its own name, for example "Family Room Portal". If you have more than one Portal, don't reuse a name, or their entities will clash in Home Assistant.
2. Enter your Home Assistant address and a long-lived access token (in Home Assistant: your name → **Security** → **Long-lived access tokens**). Home Assistant shows a token only once.
3. Pick a wake word and allow any permissions it still asks for.
4. If Home Assistant doesn't add it by itself, add it under **Settings → Devices & services** (ESPHome).

## 4. Make Kiosk Satellite the home screen

1. In Kiosk Satellite, turn on **Settings → Home Launcher**.
2. Run **`2-make-home-screen.cmd`** (or `./portal.sh home`).

Android 9 has no Home role, so on this Portal the script uses `cmd package set-home-activity` instead of the command used on the Portal Go.

## 5. Turn off WhatsApp (optional)

Run **`3-turn-off-whatsapp.cmd`** (or `./portal.sh whatsapp-off`). Nothing is deleted. To undo it: `adb shell pm enable com.facebook.aloha.app.whatsapp`.

## 6. Settings to change in Home Assistant

Find these on the Portal's device page:

| Setting | Set to | Why |
|---|---|---|
| `select.<portal>_default_dashboard` | the dashboard to open on | An Echo Show View dashboard or any other. The wide 1920 x 1080 screen suits a picture or floor-plan dashboard |
| `switch.<portal>_ha_kiosk_mode` | on | Hides Home Assistant's header and sidebar |
| `switch.<portal>_kiosk_mode` | on | Stops a side swipe from opening Kiosk Satellite's quick controls |
| `select.<portal>_assistant`, `select.<portal>_wake_word` | as you like | Voice assistant and wake word |
| `switch.<portal>_adaptive_brightness` | on, or off to set it yourself | See below |

Press `button.<portal>_go_to_dashboard` to open the new dashboard straight away.

### Brightness

With **adaptive brightness** on, the Portal+ follows its own light sensor. If it's too dim for your room, raise the **brightness curve** in Kiosk Satellite (on the Portal or its remote page) under **Screen & Audio → Adaptive brightness**: tap a point and type a new light level or percentage.

The sensor reads low: often 30 to 60 lux in a normally lit room, and only 2 or 3 with its back to a bright window and the lamps off. The standard curve is steep there, so the screen dips as the light shifts or goes too dark by day. These settings keep it steady:

| Setting | Value |
|---|---|
| Point 1 | 1 lux, 70% |
| Point 2 | 2 lux, 100% |
| Point 3 | 77 lux, 100% |
| Point 4 | 300 lux, 100% |
| Response delay | 15 seconds |

The screen then stays at full brightness while you can see in the room. Lower the 100% values if that's too bright for you. The automation below does the real dimming at night.

To keep a fixed level instead, turn adaptive brightness off and set `light.<portal>_screen`.

To dim the screen in a dark room after sunset, add this automation and change the entity names to yours:

```yaml
alias: Portal+ - Dim the screen when the room is dark
triggers:
  - trigger: numeric_state
    entity_id: sensor.my_portal_ambient_light
    below: 2.5
    for: "00:01:00"
  - trigger: numeric_state
    entity_id: sensor.my_portal_ambient_light
    above: 4.5
    for: "00:00:05"
  - trigger: state
    entity_id: sun.sun
    to: above_horizon
  - trigger: homeassistant
    event: start
  - trigger: time_pattern
    minutes: /5
actions:
  - choose:
      - conditions:
          - condition: state
            entity_id: sun.sun
            state: below_horizon
          - condition: numeric_state
            entity_id: sensor.my_portal_ambient_light
            below: 2.5
          - condition: state
            entity_id: switch.my_portal_adaptive_brightness
            state: "on"
        sequence:
          - action: switch.turn_off
            target:
              entity_id: switch.my_portal_adaptive_brightness
          - action: light.turn_on
            target:
              entity_id: light.my_portal_screen
            data:
              brightness: 1
      - conditions:
          - condition: or
            conditions:
              - condition: numeric_state
                entity_id: sensor.my_portal_ambient_light
                above: 4.5
              - condition: state
                entity_id: sun.sun
                state: above_horizon
          - condition: state
            entity_id: switch.my_portal_adaptive_brightness
            state: "off"
        sequence:
          - action: switch.turn_on
            target:
              entity_id: switch.my_portal_adaptive_brightness
mode: restart
```

This turns adaptive brightness back on when the room is lit or the sun comes up, so leave it out if you want a fixed level.

An Echo Show View dashboard can also darken its own picture in a dark room: see **Dark room → Extra dimming when the room is dark** in its setup. Other dashboards only get the lower backlight.

## After a restart

Restarting the Portal turns off Wi-Fi ADB and the update helper. Kiosk Satellite still opens by itself. But without the helper, **don't start an update from Home Assistant on the first-generation Portal+**: Android's install screen came up blank on ours, with nothing to tap. If that happens, press **Restart app** on its device page.

To avoid all of this, let a Raspberry Pi restart the helper for you: see **[PORTAL_PI_HELPER.md](PORTAL_PI_HELPER.md)**.

Without a Pi, to bring both back: turn **ADB Enabled** on again if needed, plug in the cable, and run **`1-install-kiosk-satellite.cmd`** again. It keeps your settings.

## More help

[PORTAL_GO.md](PORTAL_GO.md) has more on updates, Wi-Fi ADB, using more than one Portal, and deeper changes. To go back to Meta's home screen, run **`9-undo.cmd`** (or `./portal.sh undo`).
