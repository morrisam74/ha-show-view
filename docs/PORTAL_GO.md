# Meta Portal Go and Portal+ (and other Portals) with Kiosk Satellite

Meta's Portal smart displays can run Kiosk Satellite and Echo Show View once ADB is turned on. No flashing or rooting is needed. These steps have been used on:

| Portal | Codename | Android | Screen | USB-C port |
|---|---|---|---|---|
| **Portal Go** | `terry` | 10 | 1280 x 800 | Under the handle, behind a rubber cover |
| **Portal+ (first generation)** | `aloha` | 9 | 1920 x 1080 | On the back, no cover |

The other Portal models, including the second-generation Portal+, also have the Debug menu and should work the same way, but they haven't been tested here. The scripts check the Android version and use the right commands for it.

Scripts for every step are in [`tools/portal`](../tools/portal). There's a `.cmd` for Windows (double-click it) and `portal.sh` for macOS/Linux. Each Windows script writes a `.log` file next to itself, so if something goes wrong there's a record to look at or paste into an issue.

## What you need

- A computer with Android **platform-tools** (`adb`) from <https://developer.android.com/tools/releases/platform-tools>. The Windows scripts find `adb.exe` on the PATH, next to the scripts, or in a `platform-tools` folder in Downloads.
- A **USB-C data cable**.

> **Where's the USB-C port on a Portal Go?** It's hidden **under the handle**: look inside the handle opening on the back for a small rubber cover. Pry the cover out with a flathead screwdriver or another thin, rigid tool, and push it back in when you're done. Meta's [Portal setup page](https://developers.meta.com/vr/documentation/android-apps/portal-setup/) has a photo of it under **Specific instructions for Portal Go**. The Portal Go normally charges on its round base, so this port is easy to miss.
>
> ![Back of a Portal Go: a flathead screwdriver prying out the white rubber cover along the lower edge of the handle opening, where the USB-C port is](images/portal-go-usb-c.jpg)
>
> *The cover sits along the bottom lip of the handle opening. Slide a flat screwdriver under its edge and lift it out.*
- The Portal set up on your Wi-Fi.

## 1. Turn on ADB

On the Portal, open **Settings → Debug**, tap **ADB Enabled**, and enter your PIN if it asks. Plug in the USB cable (on the Portal Go, under the handle, as above) and tap **Allow** when the Portal asks whether to trust the computer.

## 2. Install Kiosk Satellite

Run **`1-install-kiosk-satellite.cmd`** (or `./portal.sh install`).

It downloads the latest Kiosk Satellite build for the Portal's processor, installs it with its permissions granted, lets it install its own updates, and opens it. It also prints the Portal's Wi-Fi address and turns on Wi-Fi ADB until the next reboot.

## 3. Connect it to Home Assistant

In Kiosk Satellite on the Portal (or its **Remote Admin** page in a browser):

1. Enter your Home Assistant address and sign in.
2. Turn on the **Home Assistant (ESPHome) connection** and give the device a name, for example "Kitchen Portal".
3. In Home Assistant, add the new device under **Settings → Devices & services** (ESPHome). It shows up just like an Echo running Kiosk Satellite.

## 4. Make Kiosk Satellite the home screen

Out of the box, the Portal's home button and every reboot go to Meta's own launcher.

1. In Kiosk Satellite, turn on **Settings → Home Launcher**.
2. Run **`2-make-home-screen.cmd`** (or `./portal.sh home`).

Android 10 shows its "use as home app" dialog only twice. If it was dismissed, the option seems to disappear, and Meta's device manager won't let `cmd package set-home-activity` change it. The script gives Kiosk Satellite Android's **Home role** directly instead, which works. It then presses Home to check.

Android 9, on the first-generation Portal+, has no Home role. There, `cmd package set-home-activity` does work, and the script uses it instead.

## 5. Turn off WhatsApp (optional)

If the Portal was linked to your WhatsApp, unlink it on your phone first: **WhatsApp → Settings → Linked devices → the Portal → Log out**. The Portal's WhatsApp app will then keep asking you to reconnect. To stop that, run **`3-turn-off-whatsapp.cmd`** (or `./portal.sh whatsapp-off`). It switches the app off without deleting anything. To undo it, run `adb shell pm enable com.facebook.aloha.app.whatsapp`.

## 6. Settings to change in Home Assistant

Find these on the Portal's device page in Home Assistant:

| Setting | Set to | Why |
|---|---|---|
| `switch.<portal>_ha_kiosk_mode` | on | Hides Home Assistant's header and sidebar |
| `switch.<portal>_kiosk_mode` | on | Stops a left-to-right swipe from opening Kiosk Satellite's quick controls. Use Remote Admin (or Kiosk Satellite's exit gesture) to reach its settings afterwards |
| `select.<portal>_default_dashboard` and `select.<portal>_dashboard_view` | your Echo Show View dashboard | So it starts on the dashboard |
| `select.<portal>_assistant`, `select.<portal>_wake_word` | as you like | Voice assistant and wake word, the same as on the Echos |
| `switch.<portal>_adaptive_brightness` | on | The Portal has a light sensor, so the room-dimming automation from the Echos works on it too |

Then point an Echo Show View dashboard at it as usual, or let it share an Echo's dashboard. Version 1.4.7 and later allow more finger wobble on a tap, so the Portal's slightly jittery touchscreen doesn't swipe pages or cancel buttons.

## Updating Kiosk Satellite

Out of the box, two things on the Portal stop Kiosk Satellite's own update button from working. The install script fixes both:

- **Install unknown apps:** the Portal has no settings screen for it, so the script grants it (`adb shell appops set me.jxl.kiosk_satellite REQUEST_INSTALL_PACKAGES allow`).
- **Meta's package verifier:** it rejects any app update not signed by Meta, so an update starts and stops a second later. In Home Assistant the update looks like it stopped, and Kiosk Satellite's log shows `INSTALL_FAILED_VERIFICATION_FAILURE`. The script turns the verifier off (`adb shell settings put global package_verifier_enable 0`); this survives reboots. Turn it back on with `... package_verifier_enable 1`.

It also starts Kiosk Satellite's **update helper**, so updates install without tapping **Install** on the Portal's screen. The helper stops when the Portal reboots; after that, updates still work but need that one tap. To start it again: `adb shell "content read --uri content://me.jxl.kiosk_satellite.update-helper/start | sh"`.

After that, updates install from the Portal itself, over Wi-Fi, with no cable, including from Home Assistant's update entity. A Portal set up before these steps were in the script: run **`1-install-kiosk-satellite.cmd`** again. It installs the latest release over the current one, keeps your settings and applies both fixes.

## Wi-Fi ADB and reboots

The Portal turns Wi-Fi ADB off when it reboots. For later changes, plug the cable in for a moment and run **`4-wifi-adb.cmd`** (or `./portal.sh wifi <ip>`). You don't need ADB for everyday use: Kiosk Satellite updates itself, and Home Assistant controls the Portal over Wi-Fi.

Home Assistant only offers **Restart app** for a Portal. To restart the whole device, run **`5-reboot.cmd`**, or hold the power button.

## More than one Portal

The scripts always use the Portal plugged in by USB, so others on Wi-Fi ADB are left alone. With no cable, pass the address of the one you want, for example `4-wifi-adb.cmd -Ip 192.168.x.x`. Give each Portal its own name in Kiosk Satellite so their entities don't clash in Home Assistant.

## Undo

**`9-undo.cmd`** (or `./portal.sh undo`) gives the home screen back to Meta's launcher and switches WhatsApp back on. Kiosk Satellite stays installed. Remove it with `adb uninstall me.jxl.kiosk_satellite`.

## Going further (optional)

The Kiosk Satellite author's [portal-root-kiosk-satellite](https://github.com/jxlarrea/portal-root-kiosk-satellite) provisioner adds deeper changes. It turns off the Portal's hardware echo cancellation, which helps wake-word pickup during music. It can also keep Wi-Fi ADB on through reboots, block Meta firmware updates and remove Meta accounts.

It uses a temporary root exploit, needs a Linux computer, and only runs on firmware builds it has verified, so a newer Portal build may be refused. Some of its changes can't be undone automatically. Read its README before using it. Nothing in this guide needs it.
