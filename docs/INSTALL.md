# Installing Echo Show View

Install it from the Marketplace, open a blank dashboard, and answer the setup questions. The setup creates everything else for you: helpers and automations. Plan on about 10 minutes per Echo.

- [Part 1 – Before you start](#part-1--before-you-start)
- [Part 2 – Add Echo Show View from the Marketplace](#part-2--add-echo-show-view-from-the-marketplace)
- [Part 3 – Make a dashboard for the Echo](#part-3--make-a-dashboard-for-the-echo)
- [Part 4 – Answer the setup questions](#part-4--answer-the-setup-questions)
- [Part 5 – Check it on the Echo](#part-5--check-it-on-the-echo)
- [More than one Echo](#more-than-one-echo)
- [Changing settings later](#changing-settings-later)
- Optional: [Extras (recipes, background folders, daily picture)](EXTRAS.md)
- Optional: [recipe sharing from iPhone and Android](PHONE_SHARING.md)

---

## Part 1 – Before you start

You need Home Assistant **2026.11 or newer**. Community add-ons come from the **Marketplace** (**Settings → Marketplace**), which replaced HACS in that release. Anything you installed through HACS before upgrading moved over by itself.

| # | What | Where |
|---|---|---|
| 1 | The **Echo app**: **Kiosk Satellite** on a LineageOS Echo (recommended, see [KIOSK_SATELLITE.md](KIOSK_SATELLITE.md)). Stock Echo Shows use Silk instead ([STOCK_ECHO.md](STOCK_ECHO.md)). The View Assist Companion App (VACA) with View Assist still works but is legacy. | On the Echo, then Settings → Devices & services |
| 2 | **Music Assistant**, with the Echo showing up as a player | App + integration |
| 3 | A **weather** integration (Open-Meteo works well and needs no account) | Settings → Devices & services |
| 4 | Dashboard cards: **button-card**, **layout-card**, **swipe-card**, **card-mod** | Settings → Marketplace (Dashboard) |

The setup screen checks the four cards for you and tells you if one is missing.

✅ **Check:** say the wake word to the Echo and ask something simple.

---

## Part 2 – Add Echo Show View from the Marketplace

1. Go to **Settings → Marketplace**.
2. Select **Add from link** (top right).
3. Enter `morrisam74/ha-show-view` and choose the type **Dashboard**. If it asks you to connect GitHub, follow the prompts.
4. Open **Echo Show View** and select **Download**.
5. Reload the browser page (pull down on a phone, or Ctrl+F5 / Cmd+Shift+R on a computer).

---

## Part 3 – Make a dashboard for the Echo

Each Echo gets its own dashboard.

1. Go to **Settings → Dashboards → Add dashboard → New dashboard from scratch**.
2. Give it a name, like **Echo Kitchen**. Its address must contain a dash, like `echo-kitchen`. Select **Create**.
3. Open the new dashboard, then select **✏️ (Edit) → ⋮ → Raw configuration editor**.
4. Delete everything in the box and paste:
   ```yaml
   strategy:
     type: custom:echo-show-view
   ```
5. **Save**, close the editor and reload the page.

The **Echo Show View setup** screen appears.

> If you only see an error like "Unknown strategy", the download in Part 2 didn't load. Reload the page once more. If it's still there, check that **Settings → Dashboards → ⋮ → Resources** lists `/hacsfiles/ha-show-view/ha-show-view.js`.

---

## Part 4 – Answer the setup questions

| Section | What to pick |
|---|---|
| **1. Required cards** | Nothing to pick. Each card shows ✓ or ✗. Install any ✗ from the Marketplace and reload. It also says whether the optional [Extras](EXTRAS.md) are installed. |
| **2. Which Echo** | **Kind of Echo** (Kiosk Satellite, Stock Echo Show or legacy VACA), then your Echo. The name and short id fill in on their own. The short id goes into every helper and automation name (`…echo_show_view_kitchen_…`) and can't change after the first save. |
| **3. Music and weather** | The Echo's Music Assistant player, the music mode, and your weather entity. |
| **4. Cameras and calendars** | Tick the cameras you want to choose from on the camera page, and the calendars for the calendar face. |
| **5. Clock and screensaver** | Clock font and weight, 12- or 24-hour, the little characters, and the screensaver. You can also list lights, buttons or motion sensors that wake the screensaver. |
| **6. Backgrounds** | The folder your background pictures come from, and whether to use the daily picture. This needs the [Extras](EXTRAS.md). |

Select **Create everything**. The box at the bottom lists each step as it runs:

- the helpers for this Echo (timers, clock font, cameras, background and so on)
- a now-playing sensor
- this Echo's automations: voice timers, play music by voice, recipes, and refresh after a Wi-Fi drop
- Kiosk Satellite: this dashboard becomes the Echo's start dashboard and the page reloads (legacy VACA: View Assist is pointed at the dashboard)

When it says **All done**, the dashboard opens.

---

## Part 5 – Check it on the Echo

Recommended: set the **Echo's Home Assistant user** to a dark theme. That removes the brief blue flashes between screens. Do this under **Profile → Theme** while logged in as that user on the Echo.

| Try | Expected |
|---|---|
| Look at the Echo | It opens on the Clock. Swiping left and right moves between faces. |
| "Set a pasta timer for 2 minutes" | The Timer face appears, and a capsule shows at the bottom of the Clock. At zero the alert plays and **Stop** appears. |
| "Play some jazz" | Music starts. The mini player appears and Now Playing fills in. |
| Hold the clock | The clock font picker opens. |
| Hold the camera page | The camera layout picker opens. |

Something not right? See [TROUBLESHOOTING.md](TROUBLESHOOTING.md).

---

## More than one Echo

Repeat Parts 3 and 4 for each Echo, with a new dashboard each time. Every Echo gets its own helpers, timers, cameras, clock font and background. A timer set on one Echo rings only on that Echo, and voice commands are answered only by the Echo you spoke to.

---

## Changing settings later

Open the Echo's dashboard on a computer or phone, signed in as an administrator, and select the **gear (Setup)** tab at the top. You can also go straight to **/your-dashboard/setup** (for example `/echo-kitchen/setup`). Change anything and select **Save changes**. Only what you changed is updated.

The clock font, weight, 12/24-hour, cameras and layout can also be changed on the Echo itself: hold the clock, or hold the camera page.
