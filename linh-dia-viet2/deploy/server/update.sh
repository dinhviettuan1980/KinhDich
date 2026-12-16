#!/usr/bin/env bash
# Chạy sau mỗi lần git pull (gọi từ ~/deploy-kinhdich.sh): cài thư viện, sao lưu DB, tạo bảng + seed, restart pm2.
set -euo pipefail
APP="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$APP"
[ -d .venv ] || python3 -m venv .venv
.venv/bin/pip install -q --upgrade pip
.venv/bin/pip install -q -r server/requirements.txt
DATA="${DAOMAU_DATA:-$HOME/linh-dia-viet2-data}"
mkdir -p "$DATA"
if [ -f "$DATA/daomau.db" ]; then
  mkdir -p "$HOME/backups"
  .venv/bin/python -c 'import sqlite3, sys; s = sqlite3.connect(sys.argv[1]); d = sqlite3.connect(sys.argv[2]); s.backup(d); d.close()' \
    "$DATA/daomau.db" "$HOME/backups/daomau-$(date +%Y%m%d-%H%M%S).db"
  ls -1t "$HOME"/backups/daomau-*.db 2>/dev/null | tail -n +16 | xargs -r rm -f
fi
cd server
../.venv/bin/python -m app.seed
if pm2 describe linhdia2-api >/dev/null 2>&1; then
  pm2 restart linhdia2-api --update-env >/dev/null
else
  pm2 start "$APP/.venv/bin/uvicorn" --name linhdia2-api --cwd "$APP/server" --interpreter none -- \
    app.main:app --host 127.0.0.1 --port 8043 --proxy-headers --forwarded-allow-ips 127.0.0.1
  pm2 save >/dev/null
fi
echo "[deploy] linh-dia-viet2 done"
