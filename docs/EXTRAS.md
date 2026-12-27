# Extras: recipes, background folders, online albums and the daily picture

These three features need small Python scripts that run inside Home Assistant through **Pyscript**. A dashboard download can't install those, so they're a separate, optional step. Everything else works without them.

| Extra | What it adds |
|---|---|
| Recipe reader | Share a recipe page from your phone and the Echo shows the cover, ingredients and cooking steps. |
| Background folder | Your own pictures on the Wallpapers face, from any folder Home Assistant can read. |
| Daily picture | The Bing picture of the day as the "Auto" background. |

## Install

1. Install **Pyscript** from **Settings → Marketplace** (integration), then add it under **Settings → Devices & services → Add integration → Pyscript**.
2. Add this to `configuration.yaml` (skip it if you already have a `pyscript:` block with `allow_all_imports: true`):
   ```yaml
   pyscript:
     allow_all_imports: true
   ```
3. Copy these two files from the repository's [`pyscript/`](../pyscript) folder into your Home Assistant `/config/pyscript/` folder (the File editor or Studio Code Server app works for this):
   - `echo_show_view_recipe.py`
   - `echo_show_view_wallpapers.py`
4. Restart Home Assistant.
5. Open each Echo's setup page (`/your-dashboard/setup`) and select **Save changes**. The setup now shows "✓ Pyscript extras found" and adds the background automation.

## Background folder

Each Echo has its own **Background folder** on its setup page. Any folder Home Assistant can read works:

| Where the pictures are | Folder to enter |
|---|---|
| Inside Home Assistant's config | `/config/www/echo-show-view/wallpapers` (the default) |
| Home Assistant's media folder | `/media/echo-backgrounds` |
| A NAS share | Add the share under **Settings → System → Storage → Add network storage** (usage: Media), then enter `/media/<share name>/<folder>` |
| Google Drive | Sync the Drive folder to your NAS and use that share as above, or mount Drive under `/media` with an rclone app |

### Pictures that change with the month

Put these in the folder path and they're filled in each time the folder is read:

| Write | Becomes (in December 2026) |
|---|---|
| `{month}` | December |
| `{month_lower}` | december |
| `{mon}` | Dec |
| `{month_num}` | 12 |
| `{year}` | 2026 |

For example `/config/www/{month}` reads `/config/www/December` now and `/config/www/January` from the 1st. `/media/photos/{year}/{month}` works the same way. Use **Check folder** on the setup page to see how many pictures it finds.

**Seasons and holidays.** When the folder ends in a month, folders next to it named for the season or a holiday coming up are mixed in automatically. With `/media/{month}`, on December 20 the Echo shows `/media/December`, `/media/Winter` and `/media/Christmas` together.

| Folder | Shown |
|---|---|
| `Winter`, `Spring`, `Summer`, `Fall` (or `Autumn`) | Dec–Feb, Mar–May, Jun–Aug, Sep–Nov |
| `New-Year` | Dec 26 – Jan 7 |
| `Valentines` | Feb 1–14 |
| `St-Patricks` | Mar 10–17 |
| `Easter` | the two weeks before Easter |
| `Mothers-Day`, `Fathers-Day` | the week before |
| `Memorial-Day`, `Labor-Day` | the 5 days before |
| `Fourth-of-July` | Jun 27 – Jul 5 |
| `Halloween` | all of October |
| `Thanksgiving` | Nov 1 to the day after Thanksgiving |
| `Christmas` | Nov 27 – Dec 26 |
| `Anytime` (or `All-Year`) | all year |

Names can use spaces, dashes or no separator, in any case (`Fourth of July`, `fourth-of-july`, `FourthOfJuly`). Folders you don't have are simply skipped.

### Hiding pictures

To keep a picture out of the gallery without deleting it, move it into a folder called `Hidden` inside the background folder. The `pyscript.echo_show_view_hide_wallpapers` action does this for you (`unhide: true` moves them back).

Every 10 minutes the folder is read again. Screen-sized copies and thumbnails go into `/config/www/echo-show-view/<short id>/`, which is where the Echo loads them from, so your originals are never changed. To read the folder right away, pull down on the Wallpapers face on the Echo.

`.jpg`, `.png`, `.webp`, `.gif` and `.bmp` pictures are used. Photos are turned the right way up automatically.

## Online album (Google Photos or Dropbox)

Below the background folder there's an **Online album** box. Paste a share link and the album's pictures are shown together with the folder's (leave the folder at its default if you only want the album):

| Service | Link to paste |
|---|---|
| Google Photos | Open the album, **Share → Create link**, and paste the `https://photos.app.goo.gl/…` link |
| Dropbox | Right-click the folder, **Share → Copy link** (anyone with the link can view), and paste the `https://www.dropbox.com/scl/fo/…` link |

Use **Check album** on the setup page to see how many pictures it finds.

- The album is downloaded about once an hour (and when Home Assistant starts), so pictures you add show up and pictures you take out go away. Up to 300 pictures.
- The downloads are kept in `/config/echo-show-view/albums/<short id>/`. If the internet drops or the link stops working, the Echo keeps showing the last pictures downloaded.
- Until the first download works there are no album pictures, and **Auto** shows the daily Bing picture. If the picture an Echo is showing is no longer in the folder or album, it goes back to the daily picture too.
- To keep an album picture off the Echo, move it into a `Hidden` folder inside `/config/echo-show-view/albums/<short id>/` (for Dropbox you can also put it in a `Hidden` folder inside the shared folder).
- Google Photos has no official way to read shared albums any more, so this reads the album's public page. If Google changes that page it may stop finding pictures until Echo Show View is updated; the pictures already downloaded keep showing. Dropbox links are more dependable.

## Optional: read recipe pages that are built by JavaScript

Some recipe sites send an almost empty page and build the recipe in the browser afterwards, so the recipe reader finds nothing. With a **Browserless** headless-browser server, the reader can open those pages like a browser and read the finished page, so no phone Shortcut or bookmark is needed for them.

It's only used when a page downloads fine but has no recipe in it. Sites that refuse automated readers still refuse it (the browser isn't disguised), and those open as the web page on the Echo.

**Easiest: the Browserless Chromium add-on.** No configuration needed.

1. **Settings → Add-ons → Add-on store → ⋮ → Repositories**, add `https://github.com/alexbelgium/hassio-addons`.
2. Install **Browserless Chromium** and start it (it uses about 300 MB of RAM). Turn on **Start on boot**.
3. Optional but recommended: under its **Configuration → Network**, clear the port 3000 box. Home Assistant reaches it internally, and leaving the port open lets anything on your network use it.

The recipe reader finds the add-on by itself.

**Or run Browserless elsewhere** (for example Docker on another machine: `docker run -d -p 3000:3000 -e TOKEN=pick-a-token ghcr.io/browserless/chromium`) and tell the reader where it is in `configuration.yaml`:

```yaml
pyscript:
  allow_all_imports: true
  apps:
    echo_show_view:
      render_url: http://192.168.1.20:3000
      render_token: !secret browserless_token
```

Then reload Pyscript (**Developer tools → YAML → Pyscript**) or restart. Set `render_url: false` to turn the fallback off.

While it's reading, the Echo shows "Opening the page in the recipe browser…". If the server can't be reached, the reader carries on as before.
