# Extras: recipes, background folders and the daily picture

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

### Hiding pictures

To keep a picture out of the gallery without deleting it, move it into a folder called `Hidden` inside the background folder. The `pyscript.echo_show_view_hide_wallpapers` action does this for you (`unhide: true` moves them back).

Every 10 minutes the folder is read again. Screen-sized copies and thumbnails go into `/config/www/echo-show-view/<short id>/`, which is where the Echo loads them from, so your originals are never changed. To read the folder right away, pull down on the Wallpapers face on the Echo.

`.jpg`, `.png`, `.webp`, `.gif` and `.bmp` pictures are used. Photos are turned the right way up automatically.
