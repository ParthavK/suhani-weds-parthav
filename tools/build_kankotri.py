"""Render kankotri/kankotri.html (bride's side) to an A5 PDF and a PNG preview with headless Chrome or Edge.

    python tools/build_kankotri.py

Needs an internet connection for the Google Fonts (Rasa for Gujarati).
"""
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "kankotri" / "kankotri.html"
OUT = ROOT / "kankotri"
NAME = "Suhani-weds-Parthav-Kankotri"

CANDIDATES = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "google-chrome", "chromium", "chromium-browser", "msedge",
]


def find_browser():
    for c in CANDIDATES:
        if Path(c).exists() or shutil.which(c):
            return c
    sys.exit("Chrome/Edge not found: add its path to CANDIDATES.")


def run(browser, *args):
    base = [browser, "--headless=new", "--disable-gpu", "--hide-scrollbars",
            "--allow-file-access-from-files", "--virtual-time-budget=15000"]
    subprocess.run(base + list(args) + [SRC.as_uri()], check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def main():
    browser = find_browser()
    pdf, png = OUT / f"{NAME}.pdf", OUT / f"{NAME}.png"
    run(browser, f"--print-to-pdf={pdf}", "--no-pdf-header-footer")
    # A5 at 96 dpi is 559 x 794 px; scale 2 for a sharp WhatsApp-friendly image.
    run(browser, f"--screenshot={png}", "--window-size=559,794", "--force-device-scale-factor=2")
    print(f"Wrote {pdf.relative_to(ROOT)} and {png.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
