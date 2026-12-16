#!/bin/bash
# Създава MySQL база+потребител на Coolice (без ръчен панел)
set -e
DB_SHORT="${DB_SHORT:-buysoftware}"
DB_PASS="${DB_PASS:?Задай DB_PASS}"

echo "========================================"
echo "MySQL setup"
echo "========================================"

UAPI=""
for c in uapi /usr/local/cpanel/bin/uapi /usr/bin/uapi; do
  if command -v "$c" >/dev/null 2>&1; then UAPI="$(command -v "$c")"; break; fi
  if [ -x "$c" ]; then UAPI="$c"; break; fi
done

if [ -n "$UAPI" ]; then
  echo "uapi: $UAPI"
  "$UAPI" Mysql create_database name="$DB_SHORT" || echo "(базата може вече да съществува)"
  "$UAPI" Mysql create_user name="$DB_SHORT" password="$DB_PASS" || echo "(потребителят може вече да съществува)"
  "$UAPI" Mysql set_privileges_on_database user="$DB_SHORT" database="$DB_SHORT" privileges=ALL \
    || "$UAPI" Mysql set_privileges_on_database user="$DB_SHORT" database="$DB_SHORT" privileges='ALL PRIVILEGES' \
    || true
  "$UAPI" Mysql list_databases || true
  echo "MySQL през uapi — готово"
  exit 0
fi

echo "Няма uapi в PATH — опитвам mysql CLI..."

# Ако базата вече съществува и паролата съвпада — OK
PREFIX="$(whoami)_"
DB_NAME="${PREFIX}${DB_SHORT}"
DB_USER="${PREFIX}${DB_SHORT}"

if command -v mysql >/dev/null 2>&1; then
  if MYSQL_PWD="$DB_PASS" mysql -u "$DB_USER" -h localhost -e "SELECT 1" "$DB_NAME" 2>/dev/null; then
    echo "OK: вече има достъп до $DB_NAME"
    exit 0
  fi
fi

# Последен опит: cpapi2
CPAPI2=""
for c in cpapi2 /usr/local/cpanel/bin/cpapi2; do
  if [ -x "$c" ] || command -v "$c" >/dev/null 2>&1; then CPAPI2="$c"; break; fi
done
if [ -n "$CPAPI2" ]; then
  echo "cpapi2: $CPAPI2"
  $CPAPI2 Mysql adddb dbname="$DB_SHORT" || true
  $CPAPI2 Mysql adduser dbuser="$DB_SHORT" password="$DB_PASS" || true
  $CPAPI2 Mysql set_db_user_privileges db="$DB_SHORT" dbuser="$DB_SHORT" privileges=ALL || true
  echo "MySQL през cpapi2 — опитано"
  exit 0
fi

cat <<EOF
ГРЕШКА: не мога да създам MySQL автоматично (няма uapi/cpapi2).
Ще продължа INSTALL — ако db push се провали, агентът ще даде 1 команда за Coolice MySQL.
Очакван DB/USER: ${DB_NAME} / ${DB_USER}
EOF
exit 0
