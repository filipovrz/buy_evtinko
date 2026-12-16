/**
 * Public countdown on /coming-soon. Reads coming_soon_countdown_at via /api/public/site-status.
 */
(function () {
  if (typeof location === "undefined") return;
  if (location.pathname.indexOf("/coming-soon") !== 0) return;

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function mount(targetIso) {
    var target = Date.parse(targetIso);
    if (!isFinite(target)) return;
    var host = document.querySelector("main") || document.body;
    var box = document.getElementById("cs-countdown");
    if (!box) {
      box = document.createElement("div");
      box.id = "cs-countdown";
      box.style.cssText =
        "width:100%;max-width:32rem;margin:2rem auto 0;padding:0 1rem;box-sizing:border-box;";
      var anchor = host.querySelector("form") || host;
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor);
      else host.appendChild(box);
    }
    var locale = "en";
    var sel = document.querySelector('select[aria-label="Language"]');
    if ((sel && sel.value === "bg") || (document.cookie || "").indexOf("evtinko_locale=bg") >= 0) {
      locale = "bg";
    }
    var labels =
      locale === "bg"
        ? { d: "дни", h: "часа", m: "мин", s: "сек", live: "Стартираме!" }
        : { d: "days", h: "hours", m: "min", s: "sec", live: "We are live!" };

    function tick() {
      var diff = Math.max(0, target - Date.now());
      if (diff <= 0) {
        box.innerHTML =
          '<p style="text-align:center;font-size:14px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#7dd3c0">' +
          labels.live +
          "</p>";
        return;
      }
      var total = Math.floor(diff / 1000);
      var days = Math.floor(total / 86400);
      var hours = Math.floor((total % 86400) / 3600);
      var mins = Math.floor((total % 3600) / 60);
      var secs = total % 60;
      var cells = [
        [days, labels.d],
        [hours, labels.h],
        [mins, labels.m],
        [secs, labels.s],
      ];
      box.innerHTML =
        '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">' +
        cells
          .map(function (c) {
            return (
              '<div style="border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.05);border-radius:12px;padding:12px 8px;text-align:center;backdrop-filter:blur(6px)">' +
              '<div style="font-size:28px;font-weight:600;font-variant-numeric:tabular-nums">' +
              pad(c[0]) +
              "</div>" +
              '<div style="margin-top:4px;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#94a3b8">' +
              c[1] +
              "</div></div>"
            );
          })
          .join("") +
        "</div>";
    }
    tick();
    setInterval(tick, 1000);
  }

  fetch("/api/public/site-status", { cache: "no-store" })
    .then(function (r) {
      return r.json();
    })
    .then(function (j) {
      if (j && j.countdownAt) mount(j.countdownAt);
    })
    .catch(function () {});
})();
