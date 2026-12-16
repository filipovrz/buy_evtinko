#!/bin/bash
# Buy Software — Coolice / Node + MySQL инсталация
# Папка: ~/domains/buy-software.evtinko-bg.com/public_html
set -e
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"

echo "========================================"
echo "Buy Software — SSH инсталация"
echo "========================================"

NODE_BIN=""
NPM_BIN=""
NPX_BIN=""
if [ -x "$HOME/.nvm/versions/node/v24.13.0/bin/node" ]; then
  NODE_BIN="$HOME/.nvm/versions/node/v24.13.0/bin/node"
  NPM_BIN="$HOME/.nvm/versions/node/v24.13.0/bin/npm"
  NPX_BIN="$HOME/.nvm/versions/node/v24.13.0/bin/npx"
elif command -v node >/dev/null 2>&1; then
  NODE_BIN="$(command -v node)"
  NPM_BIN="$(command -v npm || true)"
  NPX_BIN="$(command -v npx || true)"
fi

if [ -z "$NODE_BIN" ] || [ ! -x "$NODE_BIN" ]; then
  echo "ГРЕШКА: няма Node.js (очаква се nvm v24.13.0)"
  exit 1
fi
echo "Node: $($NODE_BIN -v)"

PORT="${PORT:-3017}"
DB_HOST="${DB_HOST:-localhost}"
DB_NAME="${DB_NAME:-evtinkof_buysoftware}"
DB_USER="${DB_USER:-evtinkof_buysoftware}"
DB_PASS="${DB_PASS:?Задай DB_PASS (паролата на MySQL потребителя от Coolice)}"
BASE_URL="${BASE_URL:-https://buy-software.evtinko-bg.com}"
ADMIN_EMAIL="${ADMIN_EMAIL:-admin@evtinko-bg.com}"
ADMIN_PASS="${ADMIN_PASS:?Задай ADMIN_PASS (нова силна парола за суперадмин)}"
NEXTAUTH_SECRET="${NEXTAUTH_SECRET:?Задай NEXTAUTH_SECRET (дълъг случаен низ)}"

mkdir -p "$ROOT/data" "$ROOT/uploads" "$ROOT/logs" "$ROOT/tmp"

# Prisma schema → MySQL
if [ -f "$ROOT/deploy/host/schema.prisma.mysql" ]; then
  cp "$ROOT/deploy/host/schema.prisma.mysql" "$ROOT/prisma/schema.prisma"
  echo "Prisma schema: MySQL"
elif [ -f "$ROOT/schema.prisma.mysql" ]; then
  cp "$ROOT/schema.prisma.mysql" "$ROOT/prisma/schema.prisma"
  echo "Prisma schema: MySQL (root copy)"
fi

# .env (не презаписваме ако вече има пълно .env — само ако липсва)
if [ ! -f "$ROOT/.env" ]; then
  if [ -f "$ROOT/.env.production.example" ]; then
    cp "$ROOT/.env.production.example" "$ROOT/.env"
  else
    touch "$ROOT/.env"
  fi
fi

# Обновяваме ключовите редове в .env
upsert_env() {
  local key="$1"
  local val="$2"
  local file="$ROOT/.env"
  if grep -q "^${key}=" "$file" 2>/dev/null; then
    # escape for sed
    local esc
    esc=$(printf '%s' "$val" | sed -e 's/[\/&]/g')
    sed -i "s|^${key}=.*|${key}=\"${esc}\"|" "$file"
  else
    printf '%s="%s"\n' "$key" "$val" >> "$file"
  fi
}

upsert_env "DATABASE_URL" "mysql://${DB_USER}:${DB_PASS}@${DB_HOST}:3306/${DB_NAME}"
upsert_env "NEXTAUTH_URL" "$BASE_URL"
upsert_env "NEXTAUTH_SECRET" "$NEXTAUTH_SECRET"
upsert_env "NEXT_PUBLIC_SITE_URL" "$BASE_URL"
upsert_env "NEXT_PUBLIC_DOMAIN" "buy-software.evtinko-bg.com"
upsert_env "ADMIN_EMAIL" "$ADMIN_EMAIL"
upsert_env "ADMIN_PASSWORD" "$ADMIN_PASS"
upsert_env "UPLOAD_DIR" "./uploads"
upsert_env "PORT" "$PORT"
upsert_env "HOSTNAME" "127.0.0.1"
# Докато няма реални Stripe/PayPal ключове — демо плащане е включено
if ! grep -q '^ENABLE_DEMO_PAYMENTS=' "$ROOT/.env"; then
  upsert_env "ENABLE_DEMO_PAYMENTS" "true"
fi
if ! grep -q '^NEXT_PUBLIC_ENABLE_DEMO=' "$ROOT/.env"; then
  upsert_env "NEXT_PUBLIC_ENABLE_DEMO" "true"
fi

echo "Пиша .htaccess (прокси към 127.0.0.1:$PORT)..."
cat > "$ROOT/.htaccess" <<EOF
RewriteEngine On
RewriteRule ^(.*)$ http://127.0.0.1:${PORT}/\$1 [P,L]
EOF

echo "npm install..."
# prisma + tsx са в dependencies (нужни за generate/seed/build на хоста)
"$NPM_BIN" install --no-audit --no-fund

echo "Prisma generate + db push..."
"$NPX_BIN" prisma generate
"$NPX_BIN" prisma db push

echo "Seed (админ + примерни продукти)..."
export DATABASE_URL="mysql://${DB_USER}:${DB_PASS}@${DB_HOST}:3306/${DB_NAME}"
export ADMIN_EMAIL
export ADMIN_PASSWORD="$ADMIN_PASS"
if ! "$NPX_BIN" prisma db seed; then
  echo "ПРЕДУПРЕЖДЕНИЕ: seed не успя — провери логовете; можеш да пуснеш после: npx prisma db seed"
fi

NEED_BUILD=1
if [ -f "$ROOT/.next/standalone/server.js" ] || [ -f "$ROOT/server.js" ]; then
  NEED_BUILD=0
  echo "Намерен готов standalone build — пропускам build."
fi

if [ "$NEED_BUILD" = "1" ]; then
  echo "next build (може да отнеме няколко минути)..."
  "$NPM_BIN" run build
fi

# Standalone layout: копирай static + public до standalone ако трябва
if [ -d "$ROOT/.next/standalone" ]; then
  mkdir -p "$ROOT/.next/standalone/.next"
  if [ -d "$ROOT/.next/static" ]; then
    rm -rf "$ROOT/.next/standalone/.next/static"
    cp -a "$ROOT/.next/static" "$ROOT/.next/standalone/.next/static"
  fi
  if [ -d "$ROOT/public" ]; then
    cp -a "$ROOT/public" "$ROOT/.next/standalone/public"
  fi
  # .env достъпен за standalone
  cp -f "$ROOT/.env" "$ROOT/.next/standalone/.env" 2>/dev/null || true
fi

echo "Стартирам приложението..."
bash "$ROOT/RESTART.sh"

echo "========================================"
echo "Готово."
echo "Сайт: $BASE_URL"
echo "Health: $BASE_URL/api/health"
echo "Админ: $BASE_URL/admin"
echo "Имейл: $ADMIN_EMAIL"
echo "Демо плащане: виж ENABLE_DEMO_PAYMENTS в .env"
echo "========================================"
