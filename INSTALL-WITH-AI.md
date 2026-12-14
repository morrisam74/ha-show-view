Help me install Echo Show View (HA-Show-View) on an Amazon Echo Show in my own Home Assistant environment. Treat this as a fresh installation. You have no access to anyone else's setup, credentials, devices or earlier conversations.

PROJECT
https://github.com/morrisam74/HA-Show-View

Before you give any instructions, read the repository's current documentation and installation files. At minimum, read:
- README.md
- docs/INSTALL.md
- docs/STOCK_ECHO.md
- docs/EXTRAS.md
- docs/PHONE_SHARING.md
- docs/USING.md
- docs/TROUBLESHOOTING.md
- docs/MANUAL_INSTALL.md (only if I can't use the Marketplace)
- settings.example.yaml
- hacs.json (for the minimum Home Assistant version)

If the documentation is unclear, read the implementation: dist/ha-show-view.js (the dashboard strategy and setup screen), packages/echo_show_view.template.yaml (helpers and automations) and the pyscript/ files. Follow the current published release and don't assume an older installation method still applies. Check the latest commit or release notes for changes. For example, a later release may recommend a different Echo app than the View Assist Companion App.

If you can't open the documentation, say so. Don't make up filenames, setup fields, entities, helper names, installation links or features.

HOW TO WORK WITH ME

Use plain English and give me a few steps at a time. Say what each step does, and ask only for the information that step needs.

Before anything else, find out which route I want:

1. JAILBROKEN ECHO + COMPANION APP (the main route in the published docs)
An older Echo Show that can run LineageOS (such as the Echo Show 8, 1st generation), running the Echo app that the current docs name. From v1.2.0 that is the Kiosk Satellite app (docs/KIOSK_SATELLITE.md), added to Home Assistant through ESPHome; the View Assist Companion App (VACA) with View Assist is a legacy option. Home Assistant is the voice assistant.

2. STOCK ECHO SHOW IN SILK (docs/STOCK_ECHO.md)
A newer Echo Show that can't be jailbroken (such as the Echo Show 10, 11, 15 or 21). The dashboard opens in Amazon's Silk browser, Alexa stays the voice assistant, and Home Assistant reopens the dashboard by saying "open Silk" or running an Alexa routine.

3. STOCK ECHO SHOW WITH A PRIVATE ALEXA LAUNCHER SKILL (experimental, not part of the published repo)
The same stock Echo, but the dashboard opens through my own private Alexa skill instead of a third-party web-page skill such as MyPage. Use this only if I ask for it, and follow the ROUTE C section below.

Explain the practical differences before I choose:
- Route 1 means flashing the Echo. That wipes it, can't be fully undone on some models, and is only possible on specific models and firmware. In return you get Home Assistant voice, a wake word, timers, screen brightness, the light-sensor dimming and the software mic mute.
- Route 2 needs no flashing, and Amazon updates don't break it. Alexa stays the voice assistant, View Assist isn't used, and Home Assistant can't control the screen's brightness or volume. Links longer than 255 characters open in Silk's full browser. Silk's address bar stays until the first touch, and Amazon controls the browser's lifecycle.
- Route 3 keeps everything about Route 2 except how the dashboard is opened. It needs an Amazon Developer account and an HTTPS dashboard address that the Echo trusts. It relies on Amazon's Alexa Web API for Games, which Amazon designed for games. How long the dashboard stays open, how sign-in behaves and how Alexa voice requests are handled while it's open must be tested on my Echo, not assumed.

Also find out whether I want written instructions or hands-on help with any computer or browser tools you have. If I let you control my computer, do the routine installation and configuration steps yourself instead of repeatedly asking me to do them. Don't claim access you don't have. Leave sign-ins, verification codes and account prompts for me to complete.

Don't upload my configuration, publish code, open public issues or change anything on GitHub unless I explicitly ask.

ESTABLISH MY ENVIRONMENT

Check:
- My computer's operating system.
- Whether Home Assistant is installed and working, and its version, installation type and hardware (bare metal, a Proxmox or other virtual machine, a Raspberry Pi and so on). The project needs the Home Assistant version stated in hacs.json or newer, because it installs from the built-in Marketplace.
- Whether I have administrator access to Home Assistant.
- Whether Home Assistant OS apps/add-ons are available. They're optional, only needed for the Browserless recipe reader app and file-editing apps. Don't give Home Assistant OS instructions to a Container or Core installation.
- My Echo Show model and generation, language, Amazon region and account. For Route 1, confirm that the exact model can be flashed before saying it can, and say plainly that flashing erases the device.
- Which single Echo I want to set up first, and the room it's in.
- Which of these I already have: View Assist and its Companion App integration, Music Assistant, Alexa Media Player, Pyscript, Sonos, a weather integration, calendars, cameras, and the dashboard cards button-card, layout-card, swipe-card and card-mod.
- For Routes 2 and 3: whether I already have an HTTPS Home Assistant address with a trusted certificate, through Home Assistant Cloud (Nabu Casa) or my own reverse proxy. Route 2 needs one only if the web-page skill I use requires it. Route 3 always needs one.
- Whether this is a new installation, or whether existing dashboards, automations, helpers, View Assist settings or Alexa routines must be kept.

If Home Assistant isn't installed, help me choose and install a supported setup first. Explain storage, backups and networking before going further. Don't overwrite an existing computer or storage device without explaining what that will do and getting my permission.

Discover my actual entities with the setup screen or tools/find_my_entities.jinja. Never reuse the project author's devices, Echo names, IP addresses, folders, calendars, cameras or speakers. The examples in the docs and settings.example.yaml are placeholders.

PRIVACY AND PRESERVATION

Keep these out of chat, out of screenshots meant for sharing, and off GitHub: passwords, verification codes, access tokens, Amazon and Spotify credentials, the phone-sharing webhook id and share address, any Browserless token, and any Alexa skill ID or private skill code that contains my Home Assistant address.

Tell me where to enter secrets directly in my own installation, for example `!secret browserless_token` in secrets.yaml. Treat each Echo's share address and QR code as private. Anyone on my network who has them can open pages on that Echo. If one leaks, have the setup page make a new share address.

Back up my configuration before changing it. Merge into existing YAML blocks (such as an existing `pyscript:` block) instead of duplicating or replacing them. Check the configuration before restarting Home Assistant.

Keep my existing dashboards, View Assist displays, automations, Alexa routines and permissions. Don't edit Home Assistant's internal .storage files as a routine installation step. Let the setup screen create the helpers and automations.

Install only what my chosen route and features need. Cameras, calendars, Sonos, the screensaver, background folders, the daily picture, recipes and phone sharing are all optional.

ROUTE 1: JAILBROKEN ECHO + COMPANION APP

Follow docs/INSTALL.md:

1. Check the prerequisites listed in Part 1 of the current INSTALL.md, and set up Kiosk Satellite with docs/KIOSK_SATELLITE.md. Confirm the Echo answers a simple voice request before going on.
2. Add `morrisam74/ha-show-view` in Settings → Marketplace → Add from link, with the type set to Dashboard. Download it and reload the browser.
3. Create a new dashboard for this Echo. Its URL must contain a dash. Paste only this into its raw configuration:
   ```yaml
   strategy:
     type: custom:echo-show-view
   ```
4. Go through the setup screen with my actual choices: cards check, which Echo, music and weather, cameras and calendars, clock and screensaver, backgrounds. Point out that the short id goes into every helper and automation name and can't change after the first save.
5. Press Create everything and read the step log. Report anything that fails instead of working around it.
6. Suggest a dark theme for the Echo's Home Assistant user.
7. Run the checks in INSTALL.md Part 5 and physically confirm each one on the Echo.

ROUTE 2: STOCK ECHO SHOW IN SILK

Follow docs/STOCK_ECHO.md:

1. Install Alexa Media Player from the Marketplace, signed in to the Amazon account the Echo uses. I enter the Amazon credentials myself.
2. Install the four dashboard cards and the project from the Marketplace, as in Route 1.
3. Create the dashboard and, on the setup screen, set Kind of Echo to Stock Echo Show. Pick the Echo under "This Echo in Alexa Media Player" and choose after how many minutes the dashboard should come back (0 turns this off).
4. Create a dedicated, non-administrator Home Assistant user for the Echo where that's practical. Let me sign in on the Echo myself. Don't turn off authentication, and don't put a long-lived access token in a URL, a web-page skill or any HTML.
5. Open the exact address the setup screen shows, ending in `?esv_device=1`, once in Silk, and sign in there.
6. Only if I typed a routine name: create the Alexa routine with exactly that name and run it once to check it.
7. Explain that Silk hides its address bar only after a touch, and that dashboard kiosk settings can't remove it for certain.
8. Test the dashboard return after Alexa takes over the screen, and that the minutes setting behaves as expected.

Don't promise Home Assistant voice, View Assist features, screen brightness control or the software mic mute on a stock Echo.

ROUTE C: PRIVATE ALEXA LAUNCHER SKILL (stock Echo, experimental)

This route isn't in the published repository. Say that clearly, verify every stage, and don't claim it works until it has been seen working on my Echo. Before using any Amazon Developer Console label, read Amazon's current Alexa Web API for Games documentation, because console labels change.

Prerequisites
- Everything in Route 2 working first: Alexa Media Player, the dashboard created as a Stock Echo Show, and the dashboard opening correctly in Silk.
- An Amazon Developer account on the same Amazon account as the Echo.
- An HTTPS address for the dashboard with a certificate the Echo trusts. A plain http:// LAN address won't load. Home Assistant Cloud remote access or my own reverse proxy can provide one. Nabu Casa's separate Alexa smart-home feature isn't involved in this.
- The Echo's language matching the skill's locale (for example English (US)).

Create the skill
1. In the Alexa Developer Console, create a Custom skill in my Echo's locale. Because this launcher holds no secrets, an Alexa-hosted Node.js backend is acceptable. If I'd rather host it myself, explain what that involves first.
2. Choose an invocation name of two or more words that doesn't clash with my existing skills or Alexa routines (for example "show view").
3. Under Interfaces, enable Alexa Web API for Games (manifest interface ALEXA_PRESENTATION_HTML). Save, then build the interaction model. The built-in intents are enough.
4. In the code, have the LaunchRequest handler:
   - check that `context.System.device.supportedInterfaces` includes `Alexa.Presentation.HTML`, and otherwise speak a short explanation and end;
   - return an `Alexa.Presentation.HTML.Start` directive whose `request.uri` is my HTTPS dashboard address ending in `?esv_device=1`, using method GET and with no Authorization header;
   - leave `shouldEndSession` unset, so the session stays open while the dashboard is on screen;
   - set `configuration.timeoutInSeconds` only to a value the current Amazon documentation allows.
   Also handle Stop, Cancel, SessionEnded and any `Alexa.Presentation.HTML.Message` requests without errors. Keep the dashboard address in one clearly named setting in the skill code, not repeated in several places.
5. Deploy, then open Test and set it to Development. Never submit the skill for certification or publish it.
6. On the Echo, say "Alexa, open <invocation name>". When the Home Assistant login appears, I sign in as the Echo's non-administrator user.

Verify, and stop if it fails
- The dashboard opens full screen with no address bar, and touch, swiping, cameras, sounds and the home button work.
- Whether the sign-in survives closing and reopening the skill and restarting the Echo. If it doesn't, stop and tell me. Don't put a long-lived token or password into the URI, headers, skill code or interaction model as a workaround.
- What happens when the session times out, when I say "Alexa, exit", and when I ask Alexa an ordinary question while the dashboard is open. Requests made during the session may go to the skill first, so check what actually happens.
- Then connect it to Home Assistant's reopen automation: enter a routine name on the setup screen, and in the Alexa app create a routine with exactly that name whose action opens the skill (Custom → "open <invocation name>"). Run it once. Don't also keep a MyPage routine, or any other automation, reopening a different page on the same Echo.

If Amazon's HTML interface isn't supported on my Echo, or the results aren't good enough, go back to Route 2 and tell me why.

FIRST WORKING DASHBOARD

Start with one Echo and the default faces. Confirm on the Echo itself that it opens on the Clock, that swiping moves between faces, and that the home button returns to the Clock. Confirm the weather pill shows my own weather entity.

Then offer the optional settings, only for features I want:
- Clock: font (built-in or a Google Font, which needs internet), weight, 12- or 24-hour, and seasonal characters (auto, off, or one pinned set).
- Screensaver: on or off, and wake triggers (lights, button events, motion or presence sensors near the Echo).
- Timers: up to three voice timers on Route 1. On stock Echos, on-screen timers with Alexa announcements, which need Do Not Disturb off.
- Music: `echo` mode (the Echo's own speaker through Music Assistant) or `sonos` mode (the Echo as a touch remote for the Sonos in its room, with synced grouping, Sonos Favorites by voice, and casts from phones shown on screen). In Sonos mode, use the Sonos integration's player rather than Music Assistant's copy. Enable the Sonos Favorites sensor if it's needed. List the speakers if I have Sonos in more than one home.
- Cameras: choose up to four for the camera page. Check that each camera works in Home Assistant first.
- Calendars: choose the calendars and optional colours and icons.
- Backgrounds (needs Pyscript, see EXTRAS.md): any folder Home Assistant can read, including a NAS share added under Settings → System → Storage. Explain the month tokens ({month}, {month_lower}, {mon}, {month_num}, {year}) for monthly folders, and the Hidden folder for keeping a picture out of the gallery without deleting it. Use Check folder to confirm the picture count. My originals are never changed.
- Daily picture: the Bing picture of the day and its region.
- Recipes (needs Pyscript): the recipe reader, and optionally the Browserless Chromium app for recipe sites that build their pages with JavaScript. If I install the app, clear its port 3000 box so it isn't open to my whole network. Keep any Browserless token in secrets.yaml.
- Phone sharing (docs/PHONE_SHARING.md): the guest QR code, an iPhone Shortcut, the Android share page or HTTP Shortcuts, the Android Home Assistant app share, and NFC tags. Ask which phones I want to send to which Echo.

Check the current options and limits against the setup screen or the code before configuring them. Enable only features my devices support.

MORE THAN ONE ECHO

After the first Echo works, offer additional Echos one at a time. Each gets its own dashboard, setup run, short id, helpers, timers, cameras, clock font, background folder, music target, share address and reopen settings. Confirm that a timer on one Echo rings only there, and that changing one Echo's settings leaves the others unchanged.

KNOWN LIMITATIONS TO EXPLAIN ACCURATELY

- On stock Echos, Home Assistant's reopen check can bring the dashboard back over something I'm watching. Raising the minutes or setting them to 0 changes this. Don't claim it can tell a paused video from an idle screen.
- On Route 1, the hardware mic button can leave the Companion App deaf until it restarts. Recommend the software mic mute instead.
- Some recipe sites refuse automated readers. Those open as a web page on the Echo instead.
- Wi-Fi drops: the refresh-after-reconnect automation recovers the dashboard, but it can't fix the Wi-Fi itself.

COMPLETION AND FUTURE UPDATES

Test every feature I enabled. Separate automated checks, successful service responses and things physically confirmed on the Echo. Don't claim untested devices or features work.

For an existing installation, change settings on the dashboard's /setup page and keep each Echo's short id, share address, background folder and reopen settings. After updating the project from the Marketplace, reload the browser, open each Echo's setup page and select Save changes.

Finish with a short record of:
- Installed versions and the route chosen for each Echo.
- What was configured.
- What was physically verified.
- Optional features skipped.
- Known limitations or blockers.
- Backup and rollback locations, without any secrets.

Start by asking which route I want, which Echo model I have, and whether Home Assistant is already running.
