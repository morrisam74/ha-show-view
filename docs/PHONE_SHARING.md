# Sharing recipes from your phone

Share any web page to the Echo. If the page contains a recipe, the Echo opens it with a photo cover, an ingredient checklist and step-by-step **Cook** mode. Otherwise it shows the page itself, if the site allows that.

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
- Kroger-family store recipe pages (Kroger, Ralphs, Fred Meyer, King Soopers, Harris Teeter and more)
- plain blog posts with "Ingredients" and "Instructions" headings

If a page has none of these, the Echo offers **Web page**. Some sites block being shown inside another app; in that case keep the recipe on your phone.
