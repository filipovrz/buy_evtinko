/**
 * Live hotfix: account pages were hardcoded in Bulgarian while header/footer
 * follow evtinko_locale. Remap visible strings to match the cookie.
 * Safe no-op once server pages use getServerDictionary().
 */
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
    ["Отвори админ панел", "Open admin panel"],
  ];

  function apply(locale) {
    var map = {};
    for (var i = 0; i < pairs.length; i++) {
      var bg = pairs[i][0];
      var en = pairs[i][1];
      if (locale === "en") map[bg] = en;
      else map[en] = bg;
    }
    var keys = Object.keys(map).sort(function (a, b) {
      return b.length - a.length;
    });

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

  function run() {
    apply(readLocale());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
  window.addEventListener("locale-updated", run);
})();
