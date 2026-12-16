#!/bin/bash
# Hotfix: account pages hardcoded BG while header/footer follow locale cookie.
# Usage (on Coolice):
#   cd ~/domains/buy-software.evtinko-bg.com/public_html && bash FIX-I18N-ACCOUNT.sh

set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"
mkdir -p "$ROOT/public"

cat > "$ROOT/public/i18n-account-fix.js" <<'EOF'
(function () {
  if (typeof document === "undefined") return;
  if (!/^\/account(\/|$)/.test(location.pathname || "")) return;

  function readLocale() {
    var m = (document.cookie || "").match(/(?:^|; )evtinko_locale=([^;]*)/);
    return m && decodeURIComponent(m[1]) === "bg" ? "bg" : "en";
  }

  var pairs = [
    ["Моят акаунт", "My account"],
    ["Здравейте", "Hello"],
    ["Поръчки", "Orders"],
    ["История и статуси", "History and statuses"],
    ["Изтегляния", "Downloads"],
    ["Линкове и лицензи", "Links and licenses"],
    ["Любими / Wishlist", "Wishlist"],
    ["Любими", "Wishlist"],
    ["Запазени продукти", "Saved products"],
    ["Профил", "Profile"],
    ["Име, телефон, фирма", "Name, phone, company"],
    ["Смяна на парола", "Change password"],
    ["Сигурност на акаунта", "Account security"],
    ["Каталог", "Catalog"],
    ["Купи нов продукт", "Buy a new product"],
    ["Последни поръчки", "Recent orders"],
    ["Все още нямате поръчки.", "You have no orders yet."],
    ["Няма поръчки.", "No orders yet."],
    ["Към каталога", "Browse catalog"],
    ["← Акаунт", "← My account"],
    ["Акаунт", "Account"],
    ["Ключ:", "Key:"],
    ["Няма активни изтегляния.", "No active downloads."],
    ["Нямате любими продукти.", "No wishlist items yet."],
    ["Изтегли", "Download"],
    ["Виж", "View"],
    ["Продукт", "Product"],
    ["Поръчка ", "Order "],
    [" изтегляния", " downloads"],
    ["валиден до ", "valid until "],
    ["Имейл", "Email"],
    ["Име", "Name"],
    ["Телефон", "Phone"],
    ["Фирма", "Company"],
    ["Запази", "Save"],
    ["Запис...", "Saving..."],
    ["Запазено.", "Saved."],
    ["Грешка при запис.", "Could not save."],
    ["Паролите не съвпадат", "Passwords do not match"],
    ["Отвори админ панел", "Open admin panel"]
  ];

  function apply(locale) {
    var map = {};
    for (var i = 0; i < pairs.length; i++) {
      var bg = pairs[i][0];
      var en = pairs[i][1];
      if (locale === "en") map[bg] = en;
      else map[en] = bg;
    }
    var keys = Object.keys(map).sort(function (a, b) { return b.length - a.length; });
    function walk(node) {
      if (node.nodeType === 3) {
        var text = node.nodeValue;
        if (!text || !text.trim()) return;
        var next = text;
        for (var k = 0; k < keys.length; k++) {
          var from = keys[k];
          if (next.indexOf(from) !== -1) next = next.split(from).join(map[from]);
        }
        if (next !== text) node.nodeValue = next;
        return;
      }
      if (node.nodeType !== 1) return;
      var tag = (node.tagName || "").toLowerCase();
      if (tag === "script" || tag === "style" || tag === "noscript") return;
      var kids = node.childNodes;
      for (var j = 0; j < kids.length; j++) walk(kids[j]);
    }
    var main = document.querySelector("main") || document.body;
    if (main) walk(main);
  }

  function run() { apply(readLocale()); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  window.addEventListener("locale-updated", run);
})();
EOF

echo "wrote public/i18n-account-fix.js"

MARKER="i18n-account-fix.js"
INJECT='(function(){if(document.querySelector("script[data-i18n-account-fix]"))return;var s=document.createElement("script");s.src="/i18n-account-fix.js";s.defer=true;s.setAttribute("data-i18n-account-fix","1");(document.body||document.documentElement).appendChild(s);})();'

patched=0
for dir in \
  "$ROOT/.next/static/chunks" \
  "$ROOT/.next/standalone/.next/static/chunks"
do
  [ -d "$dir" ] || continue
  while IFS= read -r -d '' f; do
    if grep -q "$MARKER" "$f" 2>/dev/null; then
      continue
    fi
    if grep -qE 'Buy Software|evtinko_locale|Official digital store|Официален дигитален' "$f" 2>/dev/null; then
      printf '\n%s\n' "$INJECT" >> "$f"
      echo "patched chunk: $f"
      patched=$((patched+1))
    fi
  done < <(find "$dir" -type f -name '*.js' -print0 2>/dev/null)
done

python3 - <<'PY'
from pathlib import Path
repls = [
  ("Моят акаунт", "My account"),
  ("Здравейте", "Hello"),
  ("Поръчки", "Orders"),
  ("История и статуси", "History and statuses"),
  ("Изтегляния", "Downloads"),
  ("Линкове и лицензи", "Links and licenses"),
  ("Любими / Wishlist", "Wishlist"),
  ("Запазени продукти", "Saved products"),
  ("Профил", "Profile"),
  ("Име, телефон, фирма", "Name, phone, company"),
  ("Смяна на парола", "Change password"),
  ("Сигурност на акаунта", "Account security"),
  ("Купи нов продукт", "Buy a new product"),
  ("Последни поръчки", "Recent orders"),
  ("Все още нямате поръчки.", "You have no orders yet."),
  ("Няма поръчки.", "No orders yet."),
  ("Към каталога", "Browse catalog"),
  ("← Акаунт", "← My account"),
  ("Няма активни изтегляния.", "No active downloads."),
  ("Нямате любими продукти.", "No wishlist items yet."),
  ("Отвори админ панел", "Open admin panel"),
]
roots = [
  Path(".next/server/app/account"),
  Path(".next/standalone/.next/server/app/account"),
]
changed = 0
for root in roots:
  if not root.exists():
    continue
  for path in root.rglob("page.js"):
    raw = path.read_text(encoding="utf-8", errors="surrogateescape")
    new = raw
    for a, b in repls:
      new = new.replace(a, b)
    if new != raw:
      path.write_text(new, encoding="utf-8", errors="surrogateescape")
      print("string-patched", path)
      changed += 1
print("account pages patched:", changed)
PY

if [ -d "$ROOT/.next/standalone/public" ]; then
  cp -f "$ROOT/public/i18n-account-fix.js" "$ROOT/.next/standalone/public/i18n-account-fix.js"
  echo "copied to standalone/public"
elif [ -d "$ROOT/.next/standalone" ]; then
  mkdir -p "$ROOT/.next/standalone/public"
  cp -f "$ROOT/public/i18n-account-fix.js" "$ROOT/.next/standalone/public/i18n-account-fix.js"
  echo "created standalone/public + copied"
fi

if [ -f "$ROOT/RESTART.sh" ]; then
  bash "$ROOT/RESTART.sh" || true
fi

echo "OK — open /account, hard-refresh (Ctrl+F5). chunks_patched=$patched"
