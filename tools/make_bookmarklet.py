#!/usr/bin/env python3
"""Build the "Echo recipe" bookmarklet (and a QR code of it) for your phone.

    python3 tools/make_bookmarklet.py http://homeassistant.local:8123

Uses webhook_id from my_settings.yaml. Writes build/bookmarklet.txt and, if the
`qrcode` package is installed (pip install "qrcode[pil]"), build/bookmarklet_qr.png.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def minify(js):
    out = []
    for line in js.splitlines():
        s = line.strip()
        if not s or s.startswith("//"):
            continue
        out.append(s)
    js = " ".join(out)
    return re.sub(r"\s*([{}();,=:+<>?|&!])\s*", r"\1", js)


def main():
    if len(sys.argv) < 2:
        sys.exit("usage: make_bookmarklet.py http://YOUR-HOME-ASSISTANT:8123")
    base = sys.argv[1].rstrip("/")
    hook = None
    settings = ROOT / "my_settings.yaml"
    if settings.exists():
        m = re.search(r"^webhook_id:\s*([A-Za-z0-9_-]+)", settings.read_text(), re.M)
        hook = m.group(1) if m else None
    if not hook:
        sys.exit("No webhook_id in my_settings.yaml - run tools/configure.py first.")
    src = (ROOT / "tools" / "recipe_bookmarklet.src.js").read_text()
    js = "javascript:" + minify(src).replace("__HOOK_URL__", f"{base}/api/webhook/{hook}")
    out = ROOT / "build"
    out.mkdir(exist_ok=True)
    (out / "bookmarklet.txt").write_text(js)
    print(f"build/bookmarklet.txt  ({len(js)} characters)")
    try:
        import qrcode
        qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_L, box_size=6, border=4)
        qr.add_data(js)
        qr.make(fit=True)
        qr.make_image().save(out / "bookmarklet_qr.png")
        print("build/bookmarklet_qr.png  (scan it with your phone camera, then Copy)")
    except ImportError:
        print('Install "qrcode[pil]" for a QR code, or send bookmarklet.txt to your phone.')


if __name__ == "__main__":
    main()
