# Cartoon-3D character frames

The walking characters are small three.js models (`chars.js`, helpers in `lib.js`) rendered
ahead of time into webp sprite strips, because the Echo Show's GPU is too slow for live 3D.
The finished frames ship in `www/critters3d/`; you only need this folder to change a character.

To re-render:

```
npm install three@0.170.0 playwright && npx playwright install chromium
python3 -m http.server 8765 &        # from this folder
python3 render_all.py ../../www/critters3d            # all characters
python3 render_all.py ../../www/critters3d turkey,tree  # just some
```

`cfg.py` lists each character's animations and frame counts; keep it in step with the `SPR`
table in the dashboard's characters code.
