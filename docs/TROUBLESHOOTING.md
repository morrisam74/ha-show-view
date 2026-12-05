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
- Open the setup page (`/<your dashboard>/setup`), section **Backgrounds**, and tap **Check folder**. It says how many pictures it found.
- The folder can be anywhere Home Assistant can read: `/media/...`, `/config/www/...`, a NAS share or Google Drive mounted under `/media`. `{month}` and `{year}` in the path are filled in automatically.
- The gallery needs the Pyscript extras ([EXTRAS.md](EXTRAS.md)). Swipe down on the gallery to rescan.

### The daily picture doesn't change
Bing changes its picture at midnight US Pacific time. The script checks hourly at :05. Run `pyscript.echo_show_view_daily_refresh` to force a check.

### Screensaver never starts
- It waits for 5 minutes with no touches.
- It doesn't start on a recipe, the Camera face, or while a timer runs.
- If you added `wake_lights`, check none of them switches on and off by itself. A light that toggles constantly keeps waking the screensaver.

### "The Echo couldn't read this recipe" / "… won't let the Echo read it"
Some sites (Kroger, for example) block anything that isn't a regular phone or computer browser. Tap **Set up phone** on that screen and scan the code: it adds a **Send to Echo** button to the phone's browser, which sends the recipe the phone can already see.

### Phone sharing does nothing
- Sharing only works on your home Wi-Fi.
- If the phone shows an old version of the share page, scan the Echo's code again; each update changes the link.
- A **Send to Echo** bookmark must start with `javascript:`. If it opens the plain share page instead, its address was not replaced with the copied code.

### "Error loading the dashboard strategy" on the Echo
The Echo couldn't download the dashboard file in time, almost always because Wi-Fi is struggling. Fix the network, then refresh the Echo (swipe down, or press its **Refresh** button in Home Assistant).

### The Echo shows as unavailable after a router restart or Wi-Fi change
The VACA integration remembers the Echo by IP address. If the Echo gets a new address, Home Assistant can't reach it.
- Reserve the Echo's address in your router so it never changes.
- If it already changed: Settings → Devices & services → VACA → delete the Echo's entry, then add it again with the new address. Entity names stay the same, so the dashboard keeps working. Afterwards check the mic mute, wake word and volumes, which go back to defaults.
- On LineageOS, set the Wi-Fi network's **Privacy** to **Use device MAC**, so the router sees the same device every time.

### Very loud volumes or button clicks after a reboot
- Voice, music and alarm volumes are set from Home Assistant each time the Echo connects (the VACA device's **Voice/Music/Alarm volume**). Set them there, not on the Echo.
- The click on every tap is Android's **Touch sounds**: Echo Settings → Sound → turn it off.

### "This build was signed with public keys" (LineageOS Trust)
Normal for LineageOS builds made for the Echo Show. It doesn't affect anything; turn its alerts off in Settings → Security → Trust.

### Sonos speakers missing from the Speakers list
The list hides speakers Home Assistant marks unavailable, which can happen for a while after a network restart. Reload the Sonos integration (Settings → Devices & services → Sonos → ⋮ → Reload).

### Changing settings later
Open `/<your dashboard>/setup` on any computer and press **Save changes**. Everything except the short id can be changed.
