# Echo Show View with Kiosk Satellite (recommended for LineageOS Echos)

[Kiosk Satellite](https://kiosksatellite.com) is a free Android kiosk browser made for Home Assistant, with a voice satellite built in. On an Echo Show that runs LineageOS it replaces both the View Assist Companion App (VACA) and View Assist: one app shows the dashboard and is the Home Assistant voice assistant, and it joins Home Assistant as an ESPHome device by itself.

Why it's recommended over VACA:

- Two Echos on the same network kept knocking each other's VACA connection off. On Kiosk Satellite both stay connected.
- It starts at boot as the home app, reloads itself after errors, and has a **Reload page** button in Home Assistant that Echo Show View uses to recover the dashboard.
- It adjusts the screen brightness to the room by itself.
- Nothing else to install in Home Assistant: no View Assist integration, blueprints or dashboard.

Kiosk Satellite is licensed for personal, non-commercial use. Download it from its own site; this project doesn't include a copy.

## You need

- An Echo Show running LineageOS (for example the Echo Show 8, 1st generation). Kiosk Satellite needs Android 7.0 or newer.
- Home Assistant 2026.11 or newer, with **Music Assistant** if you want music on the Echo or by voice.
- The dashboard cards from [INSTALL.md](INSTALL.md): button-card, layout-card, swipe-card, card-mod.

## 1. Make a token for the Echo

In Home Assistant: your **profile** (bottom left) → **Security** → **Long-lived access tokens** → **Create token**. Name it after the Echo, for example `Kiosk Kitchen`. It's shown once; keep it for step 3 and don't share it.

## 2. Install the app on the Echo

Either:

- **On the Echo:** open its browser, go to **kiosksatellite.com/download**, download the APK, open it and allow installs from that source when Android asks. Or
- **From a computer over ADB:** turn on **Developer options → Android debugging** and **ADB over network** on the Echo, then `adb connect <echo-ip>:5555` and `adb install -r <file>.apk`.

## 3. Set it up

Open **Kiosk Satellite**. In the first step turn on **Remote admin** and set a password, then finish the wizard from your computer at `http://<echo-ip>:2324`:

- **Home Assistant URL:** your Home Assistant address, for example `http://192.168.1.10:8123`.
- **Token:** the one from step 1.
- **Voice Satellite:** on, with the wake word you want.
- Allow every permission it asks for on the Echo.

Then on the Echo: **Settings → Apps → Default apps → Home app → Kiosk Satellite**, so the home button and a reboot land on the dashboard.

## 4. Add it to Home Assistant

**Settings → Devices & services** shows the Echo as **discovered** (ESPHome). Select **Add** and paste the encryption key from the remote admin page's **ESPHome** section. Choose its assistant.

✅ **Check:** say the wake word and ask something simple.

## 5. Echo Show View

Follow [INSTALL.md](INSTALL.md) from Part 2. On the setup page, section 2:

- **Kind of Echo:** *LineageOS Echo with the Kiosk Satellite app (recommended)*.
- **Echo Show:** your Echo (it's listed by its Kiosk Satellite voice satellite).

**Create everything** makes the helpers and automations, sets this dashboard as Kiosk Satellite's start dashboard, and reloads the page on the Echo. The automations use the Echo's own Kiosk Satellite entities: its voice satellite for "set a timer", "play …" and the timer alert, its **Reload page** button for recovery, its ambient light sensor for waking the screensaver, and its voice mute for the software mic mute.

## Moving an Echo from VACA to Kiosk Satellite

Your Echo keeps its short id, helpers, timers, backgrounds and share address.

1. Install and set up Kiosk Satellite (steps 1–4). Then stop VACA on the Echo (Settings → Apps → VACA → Force stop, then Disable), so two apps don't fight over the microphone.
2. Open the Echo's setup page (`/<dashboard>/setup`). Set **Kind of Echo** to **Kiosk Satellite**, pick the Echo, and select **Save changes**. The View Assist automations for this Echo are removed and the others are rewritten for Kiosk Satellite.
3. When every Echo has moved, you can remove View Assist and the VACA integration from Home Assistant.

## Good to know

- **Brightness:** leave Kiosk Satellite's adaptive brightness on; Echo Show View doesn't set the screen brightness itself on this kind of Echo.
- **Dashboard not answering:** the *Refresh after drop, restart, or if the dashboard stops answering* automation checks every 15 minutes, when the Echo reconnects and after Home Assistant restarts, and presses **Reload page** only if the dashboard doesn't answer.
- **Volume slider:** it controls the Echo's Music Assistant player.
