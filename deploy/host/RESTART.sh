#!/bin/bash
# Сигурен рестарт на Buy Software (Next.js) на Coolice
# Ползване: cd ~/domains/buy-software.evtinko-bg.com/public_html && bash RESTART.sh

ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"
mkdir -p "$ROOT/data" "$ROOT/logs" "$ROOT/tmp" "$ROOT/uploads"

PORT="${PORT:-3017}"
if [ -f "$ROOT/.env" ]; then
  ENV_PORT="$(grep -E '^PORT=' "$ROOT/.env" | head -1 | cut -d= -f2- | tr -d '"' | tr -d "'")"
  if [ -n "$ENV_PORT" ]; then PORT="$ENV_PORT"; fi
fi

NODE_BIN="$HOME/.nvm/versions/node/v24.13.0/bin/node"
if [ ! -x "$NODE_BIN" ]; then
  NODE_BIN="$(command -v node 2>/dev/null || true)"
fi
if [ -z "$NODE_BIN" ] || [ ! -x "$NODE_BIN" ]; then
  echo "ГРЕШКА: няма node. Провери nvm."
  exit 1
fi

# Prefer standalone server
SERVER_JS=""
if [ -f "$ROOT/.next/standalone/server.js" ]; then
  SERVER_JS="$ROOT/.next/standalone/server.js"
  SERVER_CWD="$ROOT/.next/standalone"
elif [ -f "$ROOT/server.js" ]; then
  SERVER_JS="$ROOT/server.js"
  SERVER_CWD="$ROOT"
elif [ -f "$ROOT/node_modules/next/dist/bin/next" ]; then
  SERVER_JS="next-start"
  SERVER_CWD="$ROOT"
else
  echo "ГРЕШКА: няма build (.next/standalone/server.js). Пусни INSTALL.sh или npm run build."
  exit 1
fi

echo "Спирам стар процес на порт $PORT..."
pkill -f "buy-software.*PORT=$PORT" 2>/dev/null || true
pkill -f "$ROOT/.next/standalone/server.js" 2>/dev/null || true
if command -v fuser >/dev/null 2>&1; then
  fuser -k "${PORT}/tcp" 2>/dev/null || true
fi
sleep 2

LOG="$ROOT/data/node.log"
PIDFILE="$ROOT/data/node.pid"

echo "Пускам на 127.0.0.1:$PORT ..."
if [ "$SERVER_JS" = "next-start" ]; then
  nohup env HOSTNAME=127.0.0.1 HOST=127.0.0.1 PORT="$PORT" \
    "$NODE_BIN" "$ROOT/node_modules/next/dist/bin/next" start -H 127.0.0.1 -p "$PORT" \
    >> "$LOG" 2>&1 &
else
  nohup env HOSTNAME=127.0.0.1 HOST=127.0.0.1 PORT="$PORT" \
    "$NODE_BIN" "$SERVER_JS" \
    >> "$LOG" 2>&1 &
fi
echo $! > "$PIDFILE"
sleep 3

CODE="$(curl -sS -m 5 -o /dev/null -w "%{http_code}" "http://127.0.0.1:${PORT}/api/health" 2>/dev/null || echo 000)"
echo "health=$CODE  PID=$(cat "$PIDFILE" 2>/dev/null)  port=$PORT"
if [ "$CODE" != "200" ]; then
  # fallback: home page
  CODE2="$(curl -sS -m 5 -o /dev/null -w "%{http_code}" "http://127.0.0.1:${PORT}/" 2>/dev/null || echo 000)"
  echo "home=$CODE2"
  if [ "$CODE2" != "200" ] && [ "$CODE2" != "307" ] && [ "$CODE2" != "308" ]; then
    echo "НЕ СТАРТИРА. Последни редове от лога:"
    tail -n 40 "$LOG" 2>/dev/null || true
    exit 1
  fi
fi

echo "OK — https://buy-software.evtinko-bg.com"
ps -p "$(cat "$PIDFILE")" -o pid,cmd 2>/dev/null || true
