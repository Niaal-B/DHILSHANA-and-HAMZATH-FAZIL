#!/usr/bin/env bash
# Renders scripts/og/og.html with Google Chrome and saves public/og-image.jpg
# (the WhatsApp / social link-preview image). Needs google-chrome + ImageMagick.
set -euo pipefail
cd "$(dirname "$0")/.."
tmp=$(mktemp --suffix=.png)
google-chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,800 --virtual-time-budget=6000 \
  --screenshot="$tmp" "file://$PWD/scripts/og/og.html" 2>/dev/null
# WhatsApp is most reliable with previews under ~300 KB.
convert "$tmp" -crop 1200x630+0+0 +repage -strip -quality 84 -sampling-factor 4:2:0 public/og-image.jpg
rm -f "$tmp"
echo "public/og-image.jpg: $(( $(stat -c%s public/og-image.jpg) / 1024 )) KB"
