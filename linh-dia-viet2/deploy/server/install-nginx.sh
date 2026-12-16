#!/usr/bin/env bash
# Chạy MỘT LẦN trên VPS (cần mật khẩu sudo): bash ~/KinhDich/linh-dia-viet2/deploy/server/install-nginx.sh
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
SITE=/etc/nginx/sites-enabled/tuandv.id.vn
sudo cp "$HERE/le-chua-v2.conf" /etc/nginx/snippets/le-chua-v2.conf
if ! sudo grep -q "snippets/le-chua-v2.conf" "$SITE"; then
  sudo cp "$SITE" "$HOME/tuandv.id.vn.nginx.bak-$(date +%Y%m%d%H%M%S)"
  sudo sed -i 's#^\(\s*\)include /etc/nginx/snippets/le-chua.conf;#&\n\1include /etc/nginx/snippets/le-chua-v2.conf;#' "$SITE"
fi
sudo nginx -t && sudo systemctl reload nginx
echo "Xong: https://tuandv.id.vn/le-chua/v2/"
