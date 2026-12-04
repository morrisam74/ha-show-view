# Troubleshooting

### Red "Custom element doesn't exist" cards
A Marketplace dashboard card is missing: **button-card**, **layout-card**, **swipe-card** or **card-mod**. Install it from **Settings → Marketplace**, then reload the Echo with its Refresh button.

### Brief blue flashes between screens
Set the Echo user's Home Assistant theme to a dark one (Profile → Theme, on the Echo).

### The Echo stops listening after the physical mic button
This is a View Assist Companion App limitation. Restart the app or the Echo once. From then on, mute with the 3-second hold on the top-right corner of the Clock.

### Timer alert is silent
- Check the files are in `/media/echo-show-view/`.
- In **Developer tools → Actions**, run `assist_satellite.announce` on the Echo, with `media_id: media-source://media_source/local/echo-show-view/echo_timer_alert_b.wav`.

### Wallpaper gallery is empty
- The images go in `/config/www/echo-show-view/wallpapers/`, not `/media`.
- Run `pyscript.echo_show_view_scan_wallpapers`.
- Thumbnails need Pillow, which Home Assistant includes.

### The daily picture doesn't change
Bing changes its picture at midnight US Pacific time. The script checks hourly at :05. Run `pyscript.echo_show_view_daily_refresh` to force a check.

### Screensaver never starts
- It waits for 5 minutes with no touches.
- It doesn't start on a recipe, the Camera face, or while a timer runs.
- If you added `wake_lights`, check none of them switches on and off by itself. A light that toggles constantly keeps waking the screensaver.

### "No recipe found on this page"
The page has no machine-readable recipe. Tap **Web page** to see it as-is.

### Phone sharing does nothing on iPhone
- The webhook only answers on your home network, so the phone must be on Wi-Fi.
- Check the URL in the Shortcut ends with your exact `webhook_id`.

### I changed my_settings.yaml
Run `python3 tools/configure.py` again. Then copy `build/` over the old files, and paste the dashboard again.
