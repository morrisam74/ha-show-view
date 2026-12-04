# Sharing recipes from your phone

Share any web page to the Echo. If the page contains a recipe, the Echo opens it with a photo cover, an ingredient checklist and step-by-step **Cook** mode. Otherwise it shows the page itself, if the site allows that.


## Guests: scan a QR code (no app, no setup)

Anyone on your home Wi-Fi can send a recipe to an Echo without installing anything:

1. On the Echo, tap the small **QR** button in the bottom-right corner (on a recipe it's at the top), or say **"show the recipe code"**.
2. They scan the code with their phone's camera. A small "Send a recipe" page opens.
3. They copy the recipe's link in their browser, paste it on that page and tap **Send**. It opens on that Echo.

Each Echo has its own code, so the recipe goes to the Echo whose code was scanned. You can also print an Echo's code from its setup page (**/your-dashboard/setup → 7. Sharing recipes → Print this code**) and keep it on the fridge.

**Sites that block the Echo's recipe reader** (some big brand sites do) open as the plain web page on the Echo instead, with a note saying why.

**For regular visitors and family:** at the bottom of the share page, **"Visit often? Add a one-tap recipe button"** gives a bookmark that reads the recipe from the page their browser already shows and sends it to that Echo, so even sites that block the reader arrive as a proper recipe. It's optional and set up once per browser (instructions for iPhone, Android and computers are on that page).

Things to know:
- Guests must be on a network that can reach Home Assistant. A Deco or router **guest network** that's isolated from your main network won't work.
- Open the setup page at your Home Assistant's **IP address** (for example `http://192.168.1.10:8123`) when you save, so the code uses an address every phone can open. Many Android phones can't open `.local` addresses.
- Anyone who scans the code can send web pages to that Echo while they're on your Wi-Fi. That's the point; if you ever want to stop an old printed code working, tell the setup page to make a new share address (or delete `webhook_id` from the dashboard's raw configuration and save the setup again).

## Several Echos

Each Echo has its own share address and QR code. For iPhone, make one Shortcut per Echo ("Show on Kitchen Echo", "Show on Bedroom Echo") using the address shown on that Echo's setup page. Android's **Share → Home Assistant** doesn't say which Echo, so on each setup page choose whether Android shares go to that Echo (usually only one).

## Android (Home Assistant app)

1. Install the Home Assistant Companion app and sign in.
2. In Chrome, open a recipe and tap **Share → Home Assistant**.

That's all. The app sends a `mobile_app.share` event, and the "Echo Show - Show shared web page" automation picks it up.

## iPhone (Shortcuts)

The iPhone Home Assistant app has no share target for this. A short Shortcut does the same job over your home Wi-Fi.

1. Open **Shortcuts → + (new shortcut)**. Name it **Show on Echo**.
2. Tap the **ⓘ** button. Turn on **Show in Share Sheet**, and set *Receive* to **URLs** and **Safari web pages**.
3. Add the action **Get Contents of URL**:
   - **URL:** `http://homeassistant.local:8123/api/webhook/YOUR_WEBHOOK_ID`
     - Use your own Home Assistant address.
     - `YOUR_WEBHOOK_ID` is the `webhook_id` that `configure.py` printed. It's also saved in `my_settings.yaml`.
   - Tap **Show More**:
     - **Method:** POST
     - **Request Body:** JSON
   - Tap **Add new field → Text**:
     - **Key:** `url`
     - **Value:** tap the box and choose **Shortcut Input**
4. Save.

Using it: in Safari or Chrome, tap **Share → Show on Echo**.

To put it near the top of the share list, scroll to the bottom of the share sheet, tap **Edit Actions…**, add **Show on Echo** to Favorites and drag it up.

**Chrome on iPhone** also sends an App Store link along with the page. The automation ignores App Store, Play Store and "Get Chrome" links automatically.

### Optional: read the recipe from Safari itself

Some sites, Kroger for example, build their recipe pages inside your browser and turn away automated readers like Home Assistant. For those, let Safari read the recipe from the page you already have open, the same text you see on screen, and send it along:

1. Open your **Show on Echo** shortcut. Tap **ⓘ** and make sure *Receive* includes **Safari web pages**.
2. Add the action **Run JavaScript on Web Page** *above* **Get Contents of URL**, with its input set to **Shortcut Input**.
3. Replace its script with the contents of [`tools/safari_recipe_reader.js`](../tools/safari_recipe_reader.js).
4. In **Get Contents of URL**, add a second field: **Add new field → Text**, **Key** `payload`, **Value** = **JavaScript Result**.

Run it from **Safari** with **Share → Show on Echo**. Safari is required, because the JavaScript step only runs on Safari pages; keep a copy of the original shortcut, without this step, for sharing from Chrome. On ordinary recipe sites both versions give the same result.

## On the Echo

| Screen | What you can do |
|---|---|
| Cover | **Ingredients**, **Start Cooking**, ⟳ reload, 🌐 web page, ✕ close |
| Ingredients | Tap an item to tick it off. **Start Cooking** at the bottom. |
| Cooking | **Next ›** and **‹**, or swipe left or right. **Ingredients** opens the list mid-recipe, and your ticks are kept. |

You can also say "show my last recipe" or "close the recipe".

## NFC tags (optional)

Write either tag id to any NFC sticker using the Home Assistant app:
- `echo-recipe-last` reopens the last recipe.
- `echo-recipe-close` closes it.

## When a recipe isn't found

The reader understands:
- schema.org recipe data, which most big recipe sites use
- common WordPress recipe plugins
- plain blog posts with "Ingredients" and "Instructions" headings

If a page has none of these, the Echo offers **Web page**. Some sites block being shown inside another app; in that case keep the recipe on your phone.

## Any phone browser: the "Echo recipe" bookmarklet

For sites the Echo can't read on its own (Kroger, for example), a bookmarklet reads the recipe from the page you have open and sends it to the Echo. It works in Chrome, Edge and Samsung Internet on Android, and in Safari or Chrome on iPhone. The phone must be on your home Wi-Fi.

**Make it (on a computer):**
```bash
python3 tools/make_bookmarklet.py http://homeassistant.local:8123
```
This writes `build/bookmarklet.txt`, plus `build/bookmarklet_qr.png` if `qrcode[pil]` is installed.

**Put it on your phone:**
1. Scan the QR code with the phone's camera or Google Lens, and tap **Copy text**. Or send yourself `bookmarklet.txt`.
2. In Chrome, open any page, tap **⋮ → ☆** to bookmark it, then tap **Edit**.
3. Set the **Name** to `Echo recipe`. Replace the **URL** with the copied text, which starts with `javascript:`. Save.

**Use it:**
1. Open a recipe page. Tap the address bar and type `Echo recipe`.
2. Tap the bookmark when it appears in the suggestions. Chrome only runs bookmarklets from the address bar, not from the bookmarks list.
3. The recipe opens on the Echo. Your phone shows a blank page; tap **back**.

If nothing happens, your phone may not recognise `homeassistant.local`. Rebuild the bookmarklet with Home Assistant's IP address instead, for example `http://192.168.1.50:8123`.
