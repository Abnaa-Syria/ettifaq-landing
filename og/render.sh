#!/usr/bin/env bash
# Renders og/og.html to public/og-image.png (1200x630) with headless Chrome.
set -e
cd "$(dirname "$0")"
CHROME="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
  --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=3000 \
  --screenshot="$(cd .. && pwd -W 2>/dev/null || pwd)/public/og-image.png" "file:///$(pwd -W 2>/dev/null || pwd)/og.html"
# JPEG keeps it small for WhatsApp previews.
python -c "from PIL import Image; Image.open('../public/og-image.png').convert('RGB').save('../public/og-image.jpg', quality=86, optimize=True, progressive=True)"
rm -f ../public/og-image.png
