# Using Echo Show View

## Faces

Swipe left or right. The Echo always starts on the **Clock**, and the frosted **home** button (bottom left) brings you back to it.

The order is:
1. Wallpapers
2. **Clock**
3. Timers (only while a timer runs)
4. Camera
5. Now Playing
6. Weather & Calendar (swipe up and down for Today, Calendar and Weather)

You can add another of your dashboards as an extra page on the far left, before the wallpapers: setup → Clock & screensaver → **Dashboard page**. The button at the bottom right of that page makes it the main page (the one the screen opens on and goes back to); tap it again to go back to the clock.

After 1 minute untouched, the Echo returns to the Clock. It stays put on the Camera face, on the Dashboard page (it has its own home button), on the Timers face while a timer runs, and on a recipe.

## Voice

| Say | Does |
|---|---|
| "Set a timer for 5 minutes" / "Set a pizza timer for 12 minutes" | Starts a timer, up to 3 at once. |
| "How much time is left" / "Show my timers" | Shows the Timer face. |
| "Cancel the pizza timer" / "Cancel all timers" | Cancels. |
| "Stop" (while ringing) | Silences the alert and resumes your music. |
| "Play *artist / station / playlist / album / song*" | Searches Music Assistant and plays on the Echo. |
| "Show the music player" | Opens Now Playing. |
| "Show my last recipe" / "Close the recipe" | Recipe screen. |

## Touch

| Where | Gesture | Does |
|---|---|---|
| Clock: time or date | Tap | Opens the calendar page of Weather & Calendar. |
| Clock: weather pill | Tap | Opens the weather page of Weather & Calendar. |
| Clock and Weather & Calendar | (watch) | Now and then little 3D characters, drawn as chunky cartoons with big googly eyes, eyebrows and rosy cheeks, walk in and do something, then wander off. They match the month: **New Year** in January (party-hat alarm clock, party popper, snowman, fireworks), **Valentine's Day** in February (heart, love letter, potted rose, bouncing candy hearts), **St. Patrick's Day** in March (shamrock, pot of gold, green hat, rainbow), **Easter** in April, or from March 18 when Easter falls in March (bunny, egg basket, bouncing eggs, a chick hatching), **Fourth of July** in July (star, firecracker, fireworks, bunting), plus a set for the week leading up to **Mother's Day** (bouquet, teacup, gift box, potted tulips), **Memorial Day** (parade drum, potted poppies, a soaring eagle, bunting), **Father's Day** (necktie, coffee mug, grill, toolbox) and **Labor Day** (hard hat, lunch box, sun in sunglasses, beach balls), **Halloween** in October (jack-o'-lantern, ghost, bats, dangling spiders), **Thanksgiving** in November (turkey, pumpkin, scarecrow with a crow, falling leaves) and **Christmas** in December (snowman, tree that decorates itself, wreath, bouncing ornaments, string of lights). Other months get the potted plants (African violet, orchid, spider plant, Christmas cactus) that water themselves or sprout a bud, and the birds that sing, hop in pairs or build a nest. Leave the **Echo Show View characters** helper on *Auto (by month)*, or pick any one of those sets, *Plants only*, *Birds only* or *Off*, and switch them back on whenever you like. To see every character and action without waiting, pick *Demo (play all)*: they play back to back, with a label at the top naming each one. The starting choice comes from `characters:` in `my_settings.yaml` (`auto`, `off`, or a set's name). |
| Weather & Calendar | Swipe up / down (or tap the dots on the right) | Moves between Today (date, analog clock, weather, up next), Calendar (month + up next) and Weather (current, hourly, 5-day). |
| Clock: timer capsule | Tap | Jumps to the Timer face. |
| Timer face: a timer | Tap | Shows Pause, +1 min and Cancel for 6 seconds. |
| Camera page | Hold about 1 second | Opens the camera picker. Pick a 1, 2, 3 or 4 camera layout, tap a spot, then tap a camera for it. |
| Clock: the big time | Hold about 1 second | Opens the clock font picker. Tap Thin, Regular or Bold, 12h or 24h, and a font to switch, then Done. |
| Clock: top-left corner | Hold 3 seconds | Starts the screensaver (if `screensaver: true`). |
| Clock: top-right corner | Hold 3 seconds | Toggles the software mic mute (a red badge shows while muted). |
| Screensaver: right edge | Swipe up or down | Color wheel, which follows your finger. Tap a color while the wheel is showing to jump to it. |
| Screensaver: anywhere | Swipe left or right | Switches between color mode and photo mode. |
| Screensaver: anywhere | Tap | Wakes to the Clock. |
| Mini player: artwork or song name | Tap | Opens Now Playing. |
| Mini player | Swipe left or right | Hides it until you press play again (it also hides by itself after 30 minutes paused). |
| Wallpapers face: title area (top of the screen) | Pull down, with the list scrolled to the top | Rescans the wallpaper folder so newly added images appear. Scrolling the images never triggers it. |

## Music, Pandora and Sonos

Set `music_mode` in `my_settings.yaml`.

### `music_mode: echo` (default)

Music plays on the Echo's own speaker through Music Assistant.

- **Pause on Pandora stations restarts the song.** Music Assistant plays a Pandora station as one continuous radio stream, so its pause is really a stop and play starts the current song again. Skip and previous can't move within a station, so they're dimmed while one plays. Spotify, albums, playlists and library songs pause and resume in place and can be skipped.
- **Artwork stays while paused**, with a play button, for 30 minutes.
- **Optional `sonos_player`** adds a Sonos tab to the Library with your Sonos Favorites, played through Sonos itself.
- **Optional `sonos_group`** (a Music Assistant *Universal group* of the Echo plus Sonos) adds *Play on: This Echo / your group*. Universal groups aren't sample-synced, so use it for speakers in different rooms.

### `music_mode: sonos` (Echo as a Sonos remote)

Music plays on your Sonos speakers, in perfect sync, and the Echo is the touch remote.

- **Now Playing and the mini player** show and control the Sonos in the Echo's room (`sonos_player`), or whichever room you picked. Volume buttons move the whole group together.
- **Speakers button** (on Now Playing, next to Library): every Sonos speaker with its volume. Tap *+ Group* to add a room, *Grouped* to drop it, *Group all* / *Ungroup* for everything, and tap a speaker's name to control that room instead.
- **Library** opens on *Sonos Favorites*: save Pandora stations, playlists and radio to *My Sonos* in the Sonos app and they appear here. They play through Sonos's own service, so pause resumes mid-song and skip works. The Music Assistant tabs still work and play on the Sonos too.
- **Voice:** "play *Yacht Rock*" plays the matching Sonos Favorite on the room's Sonos (needs the *Sonos Favorites* sensor enabled, see `sonos_favorites_sensor`); if nothing matches it searches Music Assistant and plays that on the Sonos. A ringing timer pauses the Sonos and resumes it afterwards.
- **Phone apps:** anything you AirPlay or cast to the Sonos (Libby, Spotify, Apple Music…) shows up on the Echo with its artwork and can be paused.
- `sonos_speakers` limits the Speakers list (useful if you have Sonos in more than one home).

### Song progress

Now Playing and the mini player show a progress bar with elapsed and remaining time. When the player does not report a position (for example a Pandora station from Music Assistant), the time is worked out from when the song started, using Home Assistant history.

## Settings you can change anytime

- **24-hour clock:** turn on `input_boolean.echo_show_view_clock_24h`. The Clock face switches straight away (for example 14:05 instead of 2:05). Turn it off for 12-hour. The first-time choice comes from `clock_24h` in `my_settings.yaml`, and your later switches are kept.

## Things you can automate

- `input_select.echo_show_view_camera_layout` and `input_text.echo_show_view_cameras`: the camera page layout (1-4) and which cameras fill it, in order. Set by the camera picker; `camera_choices` in `my_settings.yaml` limits the list it offers.
- `input_select.echo_show_view_clock_weight`: Thin, Regular or Bold for the clock font (`clock_font_weight` in `my_settings.yaml` sets the starting weight).
- `input_select.echo_show_view_clock_font`: changes the font of the big clock, the screensaver numbers and the small analog clock right away. Built in: System, Rounded, Condensed, Block, Digital, Elegant, Modern and Retro (these work offline). Set the starting font with `clock_font` in `my_settings.yaml`, which can also name any Google Font.
- `input_boolean.echo_show_view_auto_screensaver`: turn it on or off to choose whether the screensaver starts by itself after 5 minutes without a touch.
- `input_button.echo_show_view_start_screensaver`: press it to start the screensaver (works even when the automatic screensaver is turned off with `screensaver: false`).
- `input_button.echo_show_view_wake_screen`: press it to wake the screensaver from any automation.
- `input_button.echo_show_view_show_timers`: press it to jump to the Timer face.

## Recovering from Wi-Fi drops

Two safety nets keep the screen from getting stuck blank:

- The automation **Echo Show - Refresh after connection drop or HA restart** refreshes the dashboard when the Echo comes back after being offline more than 20 seconds, and one minute after Home Assistant restarts.
- The dashboard has its own watchdog. If the page is blank or has lost its connection to Home Assistant for over a minute, it reloads itself as soon as Home Assistant is reachable again (at most once every 5 minutes). Each time it does, it writes a warning from `echo.watchdog` to the Home Assistant log.

If either one fires often, the Echo's Wi-Fi signal is the thing to fix.

## About the mic button

The Echo's physical mic button cuts power to the microphones. The View Assist Companion App (tested up to v0.14.1) doesn't reconnect afterwards, so the voice assistant stays deaf until the app restarts.

Use the **top-right hold** instead. It mutes through the app, and voice comes back the moment you unmute.

## Timers while cooking

On a recipe, tap any orange cook time (for example "bake 30 minutes") to start a timer named after that step. Running timers show as pills at the top of the Recipe page: tap one to pause, resume, add a minute or cancel it. When a timer goes off, a red **Stop** button appears there too, so you never have to leave the recipe.

## Sharing a recipe from a guest's phone

Tap the small **QR** button in the bottom-right corner (or the QR button at the top of the Recipe page), or say **"show the recipe code"**. Guests scan it with their camera, paste a recipe link and tap Send. See [PHONE_SHARING.md](PHONE_SHARING.md#guests-scan-a-qr-code-no-app-no-setup).

## Hidden corners on the Clock

- **Top-left corner, hold 3 seconds:** start the screensaver.
- **Top-right corner, hold:** turn the microphone off or on.
- Holding the clock digits anywhere else opens the clock font picker.
