#!/usr/bin/env bash
set -euo pipefail
PORT="${PORT:-9000}"
if command -v lsof >/dev/null 2>&1 && lsof -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
  echo "Port $PORT is already in use." >&2
  exit 1
fi
npm run dev
