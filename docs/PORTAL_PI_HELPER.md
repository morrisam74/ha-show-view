# Hands-free Portal updates with a Raspberry Pi

Kiosk Satellite can update itself from Home Assistant with no tap on the Portal's screen, but only while its **update helper** is running. The helper stops every time the Portal restarts, and starting it again takes a USB cable and a computer.

A small Raspberry Pi that stays plugged into the Portal can do that part. After a restart or a power cut, it starts the helper again by itself.

**Tested on:** a first-generation Portal+ (Android 9) with a Raspberry Pi. After a restart, the dashboard and the helper were back in under a minute with nobody touching the screen, and an update from Home Assistant installed without a tap. That test used an earlier version of this script made for one Portal. Other Portals should work the same way, but haven't been tested.

## What you need

- A Raspberry Pi with Raspberry Pi OS and a free USB port. It can keep doing another job, such as running a dashboard, and doesn't need a screen.
- A USB **data** cable from the Pi to the Portal's USB-C port.
- Kiosk Satellite already set up on the Portal ([Portal Go](PORTAL_GO.md) or [Portal+](PORTAL_PLUS.md)).

## 1. Make USB debugging survive a restart

The **ADB Enabled** switch in the Portal's own Settings can turn itself off at every restart. On our Portal+, USB debugging stayed on after we turned on Android's own **Developer options**:

1. In Kiosk Satellite, turn on **App Launcher** and add the **Settings** apps. There are two: the Portal's own and Android's.
2. Open Android's Settings. In its About section, tap **Build number** seven times to turn on Developer options.
3. In Developer options, turn on **USB debugging**.

## 2. Install the helper on the Pi

Copy [`tools/portal/pi-helper-install.sh`](../tools/portal/pi-helper-install.sh) to the Pi and run:

```bash
bash pi-helper-install.sh
```

Plug the cable from the Pi into the Portal. On the Portal, tick **Always allow** and tap **Allow**. You only do this once.

Check it with `journalctl -u portal-helper -f`. It should say `helper running`.

## 3. Test it

Restart the Portal and leave it alone. When the log says `helper running` again, you're done: from now on, press **Update** in Home Assistant like for anything else.

If the Portal is `not found on USB` after a restart, USB debugging turned itself off, and this won't be hands-free on that Portal.

## Get told when something is wrong (optional)

Create an automation in Home Assistant, using a long random webhook ID of your own:

```yaml
alias: Portal helper needs a hand
triggers:
  - trigger: webhook
    webhook_id: CHANGE-ME-to-something-long-and-random
    allowed_methods: [POST]
    local_only: true
conditions:
  - "{{ trigger.json.state == 'problem' }}"
actions:
  - action: notify.notify
    data:
      title: Portal needs a hand
      message: "{{ trigger.json.detail }}"
mode: queued
```

Then run the installer again with its address:

```bash
bash pi-helper-install.sh http://homeassistant.local:8123/api/webhook/CHANGE-ME-to-something-long-and-random
```

You get one message when a problem has lasted 5 minutes. The Pi also reports when it's fine again (`state` is `ok`).

## Good to know

- **Security:** whoever controls the Pi controls the Portal, so keep the Pi updated and use a strong password.
- **More than one Portal:** one Pi can look after several, as long as each is plugged into it.
- **Other Android devices** plugged into the Pi are left alone.
- **To remove it:** `bash pi-helper-install.sh remove`
