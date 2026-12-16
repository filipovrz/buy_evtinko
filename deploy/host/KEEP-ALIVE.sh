#!/bin/bash
# Coolice cron: държи Next.js буден (споделен хост често убива процеси)
# * * * * * bash /home/evtinkof/domains/buy-software.evtinko-bg.com/public_html/KEEP-ALIVE.sh

ROOT="$(cd "$(dirname "$0")" && pwd)"
PORT=3017
if [ -f "$ROOT/.env" ]; then
  ENV_PORT="$(grep -E '^PORT=' "$ROOT/.env" | head -1 | cut -d= -f2- | tr -d '"' | tr -d "'")"
  if [ -n "$ENV_PORT" ]; then PORT="$ENV_PORT"; fi
fi

CODE="$(curl -sS -m 3 -o /dev/null -w "%{http_code}" "http://127.0.0.1:${PORT}/api/health" 2>/dev/null || echo 000)"
if [ "$CODE" = "200" ]; then
  exit 0
fi

bash "$ROOT/RESTART.sh" >> "$ROOT/data/keepalive.log" 2>&1
