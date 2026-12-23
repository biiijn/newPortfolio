"""Optional local helper to generate public/portrait-cutout.png using rembg.

Requires: pip install "rembg[cpu]" pillow
If rembg is not installed, upload assets/profile.jpg to https://www.remove.bg
and save the resulting transparent PNG as public/portrait-cutout.png, then run:
  npm run optimize:images
"""

from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "profile.jpg"
OUT = ROOT / "public" / "portrait-cutout.png"

try:
    from rembg import remove
except ImportError:
    print(
        "rembg is not installed. Either run `pip install \"rembg[cpu]\"` or upload "
        "assets/profile.jpg to https://www.remove.bg and save as public/portrait-cutout.png.",
        file=sys.stderr,
    )
    sys.exit(1)

if not SRC.exists():
    print(f"Missing source portrait: {SRC}", file=sys.stderr)
    sys.exit(1)

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_bytes(remove(SRC.read_bytes()))
print(f"Saved transparent portrait cutout to {OUT}. Run `npm run optimize:images` next.")
