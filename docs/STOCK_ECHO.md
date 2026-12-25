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
- Optional: an Alexa routine that opens the dashboard address with a web-page skill such as **MyPage** (some skills need an `https://` address). Without one, Home Assistant says **open Silk** to the Echo, which reopens the last page Silk showed.
- The dashboard cards from [INSTALL.md](INSTALL.md) (button-card, layout-card, swipe-card, card-mod).

## Steps

1. **Make the dashboard.** Settings → Dashboards → Add dashboard → New dashboard from scratch. Open it, ⋮ → Edit → ⋮ → Raw configuration editor, and paste:
   ```yaml
   strategy:
     type: custom:echo-show-view
   ```
   Save. The setup page opens.
2. **Setup page, Your Echo:** choose the **Stock Echo Show** tile. Pick the Echo under **This Echo in Alexa Media Player**. Under **Bring the dashboard back with**, choose **Say "open Silk"** (nothing else to set up) or **Alexa routine** and type your routine's name. Choose after how many minutes the dashboard should come back, fill in the rest and press **Create everything**.
3. **On the Echo:** open the **Dashboard address for Silk** shown on the setup page (it has a Copy button) once in Silk, or set your web-page skill to open it. It ends in `/echo-show?esv_device=1`. The `esv_device=1` part tells the dashboard it is on the Echo's own screen (for the screensaver, home button and QR button). Open it once and sign in to Home Assistant in Silk.
4. **Only if you typed a routine name:** in the Alexa app, create a routine with **exactly** that name. Its action opens the skill (for MyPage: Add action → Skills → MyPage, or Custom → `open my page`). Run it once to check the dashboard opens.
5. **Tap the screen once.** The dashboard hides Home Assistant's header and sidebar on the Echo by itself, but Silk only goes full screen (no address bar) after a touch. Any tap does it.

Home Assistant now checks every minute that the dashboard is still on screen. If Alexa has replaced it (an answer, a video, a timer) for longer than your chosen minutes, it refreshes the Alexa Media Player connection (it can go stale and drop commands), says "open Silk" (or runs your routine) and the dashboard comes back. Set the minutes to 0 on the setup page to turn this off.

### Room sensor and active hours (optional)

Amazon's photo screensaver can still take over an Echo that nobody is using. Two more fields under the minutes help:

- **Room sensor:** any occupancy or motion sensor in the room (a thermostat's room sensor, a motion sensor, a presence sensor). When someone walks in, and at the top of every hour while the room stays occupied, Home Assistant tells the Echo to open the dashboard. It skips this while a recipe is open, a timer is ringing, or the Echo or the music player is playing. This adds the automation *Echo Show View (name) - Reopen the dashboard when the room is occupied*.
- **Active from (weekdays / weekends) and Active until:** Home Assistant only reopens the dashboard between these times, both for the room sensor and after the minutes above, so the Echo is left alone at night. For example 06:00, 07:00 and 22:00. Leave all three empty to run at any time.

## Troubleshooting

- **The dashboard never comes back:** run the routine by voice. If that works, check the automation *Echo Show View (name) - Reopen the dashboard* is on, and that the routine name on the setup page matches the Alexa app exactly.
- **The dashboard keeps coming back while I watch something:** raise the minutes on the setup page.
- **The Echo says "Here's Silk" at night:** set **Active until** and the **Active from** times on the setup page.
- **No QR button or screensaver:** the dashboard was opened without `?esv_device=1`. Open the address from step 3 once. To make a browser stop counting as the Echo, open the dashboard with `?esv_device=0`.
- **Timer announcements are silent:** Alexa Media Player's announce needs the Echo's "Do Not Disturb" off.
