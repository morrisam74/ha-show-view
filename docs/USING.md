# Using Echo Show View

## Faces

Swipe left or right. The Echo always starts on the **Clock**, and the frosted **home** button (bottom left) brings you back to it.

The order is:
1. Wallpapers
2. **Clock**
3. Timers (only while a timer runs)
4. Camera
5. Now Playing
6. Weather
7. Calendar

After 1 minute untouched, the Echo returns to the Clock. It stays put on the Camera face, on the Timers face while a timer runs, and on a recipe.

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
| Clock: weather pill | Tap | Jumps to Weather. |
| Clock: timer capsule | Tap | Jumps to the Timer face. |
| Timer face: a timer | Tap | Shows Pause, +1 min and Cancel for 6 seconds. |
| Clock: top-left corner | Hold 3 seconds | Starts the screensaver (if `screensaver: true`). |
| Clock: top-right corner | Hold 3 seconds | Toggles the software mic mute (a red badge shows while muted). |
| Screensaver: right edge | Swipe up or down | Color wheel, which follows your finger. Tap a color while the wheel is showing to jump to it. |
| Screensaver: anywhere | Swipe left or right | Switches between color mode and photo mode. |
| Screensaver: anywhere | Tap | Wakes to the Clock. |
| Mini player: artwork or song name | Tap | Opens Now Playing. |

## Music, Pandora and Sonos

- **Pause on Pandora stations restarts the song.** Music Assistant plays a Pandora station as one continuous radio stream, so its pause is really a stop, and play starts the current song again. Skip and previous can't move within a station either, so they're dimmed while a Pandora station plays. Spotify, albums, playlists and songs from your library pause and resume in place and can be skipped.
- **Artwork stays while paused.** The music screens keep the song and artwork, with a play button, for 30 minutes after a pause.
- **Sonos (optional, `sonos_player`).** The Library gets a *Sonos* tab with your Sonos Favorites (save Pandora stations to *My Sonos* in the Sonos app). These play through Sonos's own Pandora, so pause resumes mid-song and skip works. While the Sonos is playing, the Echo's music screens show and control it, including its volume.
- **Echo + Sonos together (optional, `sonos_group`).** Create a *Universal group* in Music Assistant (Settings → Players → add group player) with the Echo and your Sonos speaker(s), and put its entity in `sonos_group`. The Library then shows *Play on: This Echo / your group*. Group playback goes through Music Assistant, so Pandora still restarts the song after a pause, and the rooms may be very slightly out of sync.

## Settings you can change anytime

- **24-hour clock:** turn on `input_boolean.echo_show_view_clock_24h`. The Clock face switches straight away (for example 14:05 instead of 2:05). Turn it off for 12-hour. The first-time choice comes from `clock_24h` in `my_settings.yaml`, and your later switches are kept.

## Things you can automate

- `input_button.echo_show_view_start_screensaver`: press it to start the screensaver.
- `input_button.echo_show_view_wake_screen`: press it to wake the screensaver from any automation.
- `input_button.echo_show_view_show_timers`: press it to jump to the Timer face.

## About the mic button

The Echo's physical mic button cuts power to the microphones. The View Assist Companion App (tested up to v0.14.1) doesn't reconnect afterwards, so the voice assistant stays deaf until the app restarts.

Use the **top-right hold** instead. It mutes through the app, and voice comes back the moment you unmute.
