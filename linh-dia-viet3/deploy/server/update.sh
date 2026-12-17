#!/usr/bin/env bash
# Chạy sau mỗi lần git pull (gọi từ ~/deploy-kinhdich.sh): cài thư viện, sao lưu DB, tạo bảng + seed, restart pm2.
set -euo pipefail
APP="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$APP"
[ -d .venv ] || python3 -m venv .venv
.venv/bin/pip install -q --upgrade pip
.venv/bin/pip install -q -r server/requirements.txt
DATA="${TVV_DATA:-$HOME/linh-dia-viet3-data}"
mkdir -p "$DATA"
if [ -f "$DATA/tvv.db" ]; then
  mkdir -p "$HOME/backups"
  .venv/bin/python -c 'import sqlite3, sys; s = sqlite3.connect(sys.argv[1]); d = sqlite3.connect(sys.argv[2]); s.backup(d); d.close()' \
    "$DATA/tvv.db" "$HOME/backups/tvv-$(date +%Y%m%d-%H%M%S).db"
  ls -1t "$HOME"/backups/tvv-*.db 2>/dev/null | tail -n +16 | xargs -r rm -f
fi
if [ ! -f .env ]; then
  # Lần đầu: tạo .env với secret ngẫu nhiên (không commit)
  cat > .env <<ENV
ENV=prod
SECRET_KEY=$(.venv/bin/python -c 'import secrets; print(secrets.token_urlsafe(48))')
DATABASE_URL=sqlite:///$DATA/tvv.db
APP_PREFIX=/le-chua/v3
SESSION_HTTPS_ONLY=true
CORS_ORIGINS=https://tuandv.id.vn
ENV
  chmod 600 .env
fi
cd server
../.venv/bin/python -m app.seed
if pm2 describe linhdia3-api >/dev/null 2>&1; then
  pm2 restart linhdia3-api --update-env >/dev/null
else
  pm2 start "$APP/.venv/bin/uvicorn" --name linhdia3-api --cwd "$APP/server" --interpreter none -- \
    app.main:app --host 127.0.0.1 --port 8044 --proxy-headers --forwarded-allow-ips 127.0.0.1
  pm2 save >/dev/null
fi
echo "[deploy] linh-dia-viet3 done"
