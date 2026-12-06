# Echo Show View on a stock Echo Show (no jailbreak)

Newer Echo Shows (Echo Show 10, 11, 15, 21 and others) can't run LineageOS. They can still show Echo Show View: the dashboard opens in the Echo's own **Silk browser**, and Home Assistant brings it back whenever Alexa takes over the screen. Nothing on the Echo is rooted or flashed, so Amazon updates don't break it.

## What works and what doesn't

| Works | Doesn't work on a stock Echo |
|---|---|
| Clock, weather, calendar, backgrounds and seasonal characters | Home Assistant voice and wake word (Alexa stays the voice assistant) |
| Cameras, Sonos page, music controls (through Alexa Media Player or Music Assistant) | View Assist |
| Timers set on the screen (Alexa announces when they finish) | Screen brightness, volume and refresh from Home Assistant |
| Recipes and the guest QR code | Light-sensor dimming and the software mic mute |
| Screensaver and the home button | Recipe links longer than 255 characters |

## You need

- **Alexa Media Player** (Settings → Marketplace → Integrations), signed in to the Amazon account the Echo uses.
- A way to open a web page on the Echo from a voice command or routine. A skill that opens a web address in Silk works, for example **MyPage**. Some skills need an `https://` address (Home Assistant Cloud or your own certificate).
- The dashboard cards from [INSTALL.md](INSTALL.md) (button-card, layout-card, swipe-card, card-mod).

## Steps

1. **Make the dashboard.** Settings → Dashboards → Add dashboard → New dashboard from scratch. Open it, ⋮ → Edit → ⋮ → Raw configuration editor, and paste:
   ```yaml
   strategy:
     type: custom:echo-show-view
   ```
   Save. The setup page opens.
2. **Setup page, section 2:** set **Kind of Echo** to **Stock Echo Show**. Pick the Echo under **This Echo in Alexa Media Player**, type a name for the **Alexa routine that opens the dashboard** (for example `Open Echo dashboard`), and choose after how many minutes the dashboard should come back. Fill in the rest and press **Create everything**.
3. **On the Echo:** set the web-page skill to open the address shown on the setup page. It ends in `/echo-show?esv_device=1`. The `esv_device=1` part tells the dashboard it is on the Echo's own screen (for the screensaver, home button and QR button). Open it once and sign in to Home Assistant in Silk.
4. **In the Alexa app:** create a routine with **exactly** the name you typed in step 2. Its action opens the skill (for MyPage: Add action → Skills → MyPage, or Custom → `open my page`). Run it once to check the dashboard opens.

Home Assistant now checks every minute that the dashboard is still on screen. If Alexa has replaced it (an answer, a video, a timer) for longer than your chosen minutes, it runs the routine and the dashboard comes back. Set the minutes to 0 on the setup page to turn this off.

## Troubleshooting

- **The dashboard never comes back:** run the routine by voice. If that works, check the automation *Echo Show View (name) - Reopen the dashboard* is on, and that the routine name on the setup page matches the Alexa app exactly.
- **The dashboard keeps coming back while I watch something:** raise the minutes on the setup page.
- **No QR button or screensaver:** the dashboard was opened without `?esv_device=1`. Open the address from step 3 once. To make a browser stop counting as the Echo, open the dashboard with `?esv_device=0`.
- **Timer announcements are silent:** Alexa Media Player's announce needs the Echo's "Do Not Disturb" off.
