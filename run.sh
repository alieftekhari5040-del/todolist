#!/usr/bin/env bash
# ============================================================
#   نئوتسک v3 — «بات اجرا»
#   روی این فایل دوبار کلیک کنید تا سایت بالا بیاید و مرورگر باز شود.
# ============================================================
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

port_is_free() {
  (exec 3<>"/dev/tcp/127.0.0.1/$1") 2>/dev/null && { exec 3>&- 2>/dev/null; return 1; } || return 0
}

# پیدا کردن پورت آزاد از 8000 به بالا
PORT="${PORT:-8000}"
while [ "$PORT" -lt 8030 ]; do
  port_is_free "$PORT" && break
  PORT=$((PORT + 1))
done
export PORT

# انتخاب سرور (ارجحیت با Node)
if command -v node >/dev/null 2>&1; then
  node "$DIR/server/server.js" &
else
  python3 -m http.server "$PORT" --bind 127.0.0.1 &
fi
SERVER_PID=$!

URL="http://127.0.0.1:$PORT"

# صبر کردن تا سرور آماده شود
for _ in $(seq 1 40); do
  port_is_free "$PORT" || break
  sleep 0.2
done

echo "======================================================"
echo "  ✅ نئوتسک v3 در حال اجراست"
echo "     آدرس: $URL"
echo "     برای توقف، همین پنجره را ببندید یا Ctrl+C بزنید."
echo "======================================================"

# باز کردن خودکار مرورگر
( sleep 1; xdg-open "$URL" >/dev/null 2>&1 || true ) &

# توقف تمیز
trap 'echo; echo "توقف سرور..."; kill "$SERVER_PID" 2>/dev/null || true; exit 0' INT TERM

wait "$SERVER_PID"
