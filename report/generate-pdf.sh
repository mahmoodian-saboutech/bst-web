#!/usr/bin/env bash
# Rebuild خلاصه-پروژه.pdf from index.html (Chrome headless).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
PORT="${REPORT_PORT:-8765}"
OUT="$ROOT/خلاصه-پروژه.pdf"
URL="http://127.0.0.1:${PORT}/index.html"

cd "$ROOT"
python3 -m http.server "$PORT" >/tmp/bst-report-http.log 2>&1 &
SERVER_PID=$!
cleanup() {
  kill "$SERVER_PID" >/dev/null 2>&1 || true
}
trap cleanup EXIT

for _ in $(seq 1 30); do
  if curl -fsS "$URL" >/dev/null 2>&1; then
    break
  fi
  sleep 0.1
done

timeout 45 google-chrome \
  --headless=new \
  --disable-gpu \
  --no-pdf-header-footer \
  --virtual-time-budget=5000 \
  --print-to-pdf="$OUT" \
  "$URL" >/tmp/bst-report-chrome.log 2>&1

echo "Wrote $OUT ($(wc -c < "$OUT") bytes)"
