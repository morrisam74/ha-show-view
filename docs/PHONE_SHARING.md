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

## Your own phones

None of these need the Home Assistant app. Each Echo has its own **share address**: open the Echo's setup page (**/your-dashboard/setup → 7. Sharing recipes**) and tap **Copy** next to "This Echo's share address". With several Echos, set up one per Echo ("Show on Kitchen Echo", "Show on Bedroom Echo") so a recipe only goes where you pick.

### iPhone: a Shortcut in the share sheet

1. Open **Shortcuts → + (new shortcut)**. Name it after the Echo, for example **Show on Kitchen Echo**.
2. Tap the **ⓘ** button. Turn on **Show in Share Sheet**, and set *Receive* to **URLs** and **Safari web pages**.
3. Add the action **Get Contents of URL**:
   - **URL:** paste the Echo's share address (it looks like `http://192.168.1.10:8123/api/webhook/echo-show-view-…`).
   - Tap **Show More**:
     - **Method:** POST
     - **Request Body:** JSON
   - Tap **Add new field → Text**:
     - **Key:** `url`
     - **Value:** tap the box and choose **Shortcut Input**
4. Save.

Using it: in Safari or Chrome, tap **Share → Show on Kitchen Echo**. To put it near the top of the share list, scroll to the bottom of the share sheet, tap **Edit Actions…**, add it to Favorites and drag it up.

**Chrome on iPhone** also sends an App Store link along with the page. The Echo ignores App Store, Play Store and "Get Chrome" links automatically.

#### Optional: read the recipe from Safari itself

Some sites build their recipe pages inside your browser or turn away automated readers. For those, let Safari read the recipe from the page you already have open and send it along:

1. Open the shortcut. Tap **ⓘ** and make sure *Receive* includes **Safari web pages**.
2. Add the action **Run JavaScript on Web Page** *above* **Get Contents of URL**, with its input set to **Shortcut Input**.
3. Replace its script with the contents of [`tools/safari_recipe_reader.js`](../tools/safari_recipe_reader.js).
4. In **Get Contents of URL**, add a second field: **Add new field → Text**, **Key** `payload`, **Value** = **JavaScript Result**.

Run it from **Safari** with **Share → Show on …**. The JavaScript step only runs on Safari pages; keep a copy of the shortcut without this step for sharing from Chrome.

### Android: the Echo's share page on your home screen

1. On the Echo, tap the corner **QR** button and scan the code (or open the link from the setup page's QR code).
2. In Chrome, tap **⋮ → Add to Home screen** and name it after the Echo, for example **Kitchen Echo**.
3. To send a recipe: in your browser, **Share → Copy link**, tap the **Kitchen Echo** icon on your home screen, paste and tap **Send**.

For one-tap sending, open **"Visit often? Add a one-tap recipe button"** on that same page and add the **Send to Echo** bookmark. It also sends recipes from sites that block the Echo's reader.

#### Optional: a real share-sheet entry with HTTP Shortcuts

If you'd like **Share → Show on Echo** like the iPhone, the free, open-source **HTTP Shortcuts** app can do it:

1. In HTTP Shortcuts, create a variable named `link` and turn on its option to receive values shared from other apps.
2. Create a shortcut named **Show on Kitchen Echo**: method **POST**, URL = the Echo's share address, request body **Custom text**, content type `application/json`, body `{"url": "{{link}}"}` (insert the variable with the variable button).
3. In Chrome, **Share → HTTP Shortcuts → Show on Kitchen Echo**.

### Already using the Home Assistant app on Android?

Its **Share → Home Assistant** works too, but it doesn't say which Echo. On each Echo's setup page, **Android "Share → Home Assistant" goes to this Echo** decides which one gets those shares (set Yes on one Echo and No on the rest).

## On the Echo

| Screen | What you can do |
|---|---|
| Cover | **Ingredients**, **Start Cooking**, ⟳ reload, 🌐 web page, ✕ close |
| Ingredients | Tap an item to tick it off. **Start Cooking** at the bottom. |
| Cooking | **Next ›** and **‹**, or swipe left or right. **Ingredients** opens the list mid-recipe, and your ticks are kept. |

You can also say "show my last recipe" or "close the recipe". To bring a recipe back by touch, tap the **QR** button: next to the code is a list of the last few recipes sent to that Echo (newest first); tap one to open it again. You can also add a **Last recipe** button to the Home page: setup → Home → Buttons.

## NFC tags (optional)

These need the Home Assistant app on the phone that taps the tag. Write either tag id to any NFC sticker with it:
- `echo-recipe-last` reopens the last recipe.
- `echo-recipe-close` closes it.

## When a recipe isn't found

The reader understands:
- schema.org recipe data, which most big recipe sites use
- common WordPress recipe plugins
- plain blog posts with "Ingredients" and "Instructions" headings

If a page has none of these, the Echo offers **Web page**. Some sites block being shown inside another app; in that case keep the recipe on your phone.

## Any phone browser: the one-tap recipe button

The Echo's share page (open it from the Echo's QR code) has **"Visit often? Add a one-tap recipe button"** at the bottom. It gives a **Send to Echo** bookmark for that Echo, with steps for iPhone, Android and computers. On a recipe page, tap the bookmark: it reads the recipe from the page your browser already shows, so sites that block the Echo's reader still arrive as a proper recipe.

(Manual installs can still build a bookmarklet with `python3 tools/make_bookmarklet.py http://<your-ha-ip>:8123`.)
