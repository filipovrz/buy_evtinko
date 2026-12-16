#!/bin/bash
# Buy Software — Coolice Node + MySQL
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"

echo "========================================"
echo "Buy Software — SSH инсталация"
echo "========================================"

export NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=768}"

if [ -x "$HOME/.nvm/versions/node/v24.13.0/bin/node" ]; then
  export PATH="$HOME/.nvm/versions/node/v24.13.0/bin:$PATH"
fi

NODE_BIN="$(command -v node || true)"
NPM_BIN="$(command -v npm || true)"
NPX_BIN="$(command -v npx || true)"

if [ -z "$NODE_BIN" ] || [ ! -x "$NODE_BIN" ]; then
  echo "ГРЕШКА: няма Node.js"
  exit 1
fi
echo "Node: $($NODE_BIN -v)  ($NODE_BIN)"

PORT="${PORT:-3017}"
DB_HOST="${DB_HOST:-localhost}"
DB_SHORT="${DB_SHORT:-buysoftware}"
PREFIX="$(whoami)_"
DB_NAME="${DB_NAME:-${PREFIX}${DB_SHORT}}"
DB_USER="${DB_USER:-${PREFIX}${DB_SHORT}}"
DB_PASS="${DB_PASS:?Задай DB_PASS}"
BASE_URL="${BASE_URL:-https://buy-software.evtinko-bg.com}"
ADMIN_EMAIL="${ADMIN_EMAIL:-admin@evtinko-bg.com}"
ADMIN_PASS="${ADMIN_PASS:?Задай ADMIN_PASS}"
NEXTAUTH_SECRET="${NEXTAUTH_SECRET:?Задай NEXTAUTH_SECRET}"

# MySQL
if [ "${SKIP_MYSQL_SETUP:-0}" != "1" ] && [ -f "$ROOT/SETUP-MYSQL.sh" ]; then
  sed -i 's/\r$//' "$ROOT/SETUP-MYSQL.sh" 2>/dev/null || true
  DB_SHORT="$DB_SHORT" DB_PASS="$DB_PASS" bash "$ROOT/SETUP-MYSQL.sh" || true
fi

mkdir -p "$ROOT/data" "$ROOT/uploads" "$ROOT/logs" "$ROOT/tmp"
chmod 700 "$ROOT/data" "$ROOT/uploads" 2>/dev/null || true

# Prisma → MySQL
if [ -f "$ROOT/schema.prisma.mysql" ]; then
  cp -f "$ROOT/schema.prisma.mysql" "$ROOT/prisma/schema.prisma"
  echo "Prisma schema: MySQL"
fi

# .env (safe writer — no sed)
if [ ! -f "$ROOT/.env" ]; then
  if [ -f "$ROOT/.env.production.example" ]; then
    cp "$ROOT/.env.production.example" "$ROOT/.env"
  else
    touch "$ROOT/.env"
  fi
fi

DB_PASS_ENC="$("$NODE_BIN" -e "process.stdout.write(encodeURIComponent(process.argv[1]))" "$DB_PASS")"
DATABASE_URL="mysql://${DB_USER}:${DB_PASS_ENC}@${DB_HOST}:3306/${DB_NAME}"

"$NODE_BIN" "$ROOT/scripts/write-env.js" "$ROOT/.env" \
  "DATABASE_URL=${DATABASE_URL}" \
  "NEXTAUTH_URL=${BASE_URL}" \
  "NEXTAUTH_SECRET=${NEXTAUTH_SECRET}" \
  "NEXT_PUBLIC_SITE_URL=${BASE_URL}" \
  "NEXT_PUBLIC_DOMAIN=buy-software.evtinko-bg.com" \
  "ADMIN_EMAIL=${ADMIN_EMAIL}" \
  "ADMIN_PASSWORD=${ADMIN_PASS}" \
  "UPLOAD_DIR=./uploads" \
  "PORT=${PORT}" \
  "HOSTNAME=127.0.0.1" \
  "ENABLE_DEMO_PAYMENTS=true" \
  "NEXT_PUBLIC_ENABLE_DEMO=true"

chmod 600 "$ROOT/.env" 2>/dev/null || true

# .htaccess
cat > "$ROOT/.htaccess" <<EOF
# Buy Software — LiteSpeed / Coolice
<FilesMatch "(?i)^(\.env|\.env\..*|\.git|.*\.(sql|bak|pem|log))$">
  Require all denied
</FilesMatch>
RewriteEngine On
RewriteRule (^|/)\. - [F,L]
<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "DENY"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
</IfModule>
RewriteRule ^(.*)$ http://127.0.0.1:${PORT}/\$1 [P,L]
EOF

echo "npm install..."
"$NPM_BIN" install --no-audit --no-fund

echo "Prisma generate + db push..."
"$NPX_BIN" prisma generate
set +e
"$NPX_BIN" prisma db push
PUSH_RC=$?
set -e
if [ "$PUSH_RC" != "0" ]; then
  echo "========================================"
  echo "ГРЕШКА: prisma db push не успя (вероятно няма MySQL база)."
  echo "DB_NAME=$DB_NAME DB_USER=$DB_USER"
  echo "Ще спра тук — агентът ще даде следващата SSH/Coolice стъпка."
  echo "========================================"
  exit 2
fi

echo "Seed..."
export DATABASE_URL ADMIN_EMAIL
export ADMIN_PASSWORD="$ADMIN_PASS"
"$NPX_BIN" prisma db seed || echo "ПРЕДУПРЕЖДЕНИЕ: seed не успя"

if [ ! -f "$ROOT/.next/standalone/server.js" ]; then
  echo "next build..."
  "$NPM_BIN" run build
fi

if [ -d "$ROOT/.next/standalone" ]; then
  mkdir -p "$ROOT/.next/standalone/.next"
  rm -rf "$ROOT/.next/standalone/.next/static"
  cp -a "$ROOT/.next/static" "$ROOT/.next/standalone/.next/static"
  rm -rf "$ROOT/.next/standalone/public"
  cp -a "$ROOT/public" "$ROOT/.next/standalone/public"
  cp -f "$ROOT/.env" "$ROOT/.next/standalone/.env"
  chmod 600 "$ROOT/.next/standalone/.env" 2>/dev/null || true
fi

sed -i 's/\r$//' "$ROOT/RESTART.sh" 2>/dev/null || true
bash "$ROOT/RESTART.sh"

echo "========================================"
echo "Готово."
echo "Сайт: $BASE_URL"
echo "Health: $BASE_URL/api/health"
echo "Админ: $BASE_URL/admin  ($ADMIN_EMAIL)"
echo "========================================"
