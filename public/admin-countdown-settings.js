/**
 * Live hotfix: admin Settings form was built without countdown field.
 * Adds datetime-local for coming_soon_countdown_at and saves via existing PUT API.
 */
(function () {
  if (typeof location === "undefined") return;
  if (location.pathname.indexOf("/admin/settings") !== 0) return;

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  ready(function () {
    if (document.getElementById("cs-countdown-admin")) return;

    var form = document.querySelector("form");
    if (!form) return;

    var general =
      Array.prototype.find.call(form.querySelectorAll("h2"), function (h) {
        return /General site settings|Общи настройки/i.test(h.textContent || "");
      }) || null;
    var section = general ? general.closest("section") : null;
    var comingSection = section ? section.previousElementSibling : form.querySelector("section");
    if (!comingSection) comingSection = form;

    var box = document.createElement("div");
    box.id = "cs-countdown-admin";
    box.style.cssText = "margin-top:1rem;";
    box.innerHTML =
      '<label class="label" style="display:block;margin-bottom:0.35rem;font-size:0.875rem;font-weight:500">Countdown target (datetime-local) / Брояч</label>' +
      '<input id="cs-countdown-input" type="datetime-local" class="input" style="width:100%;max-width:28rem" />' +
      '<p style="margin-top:0.35rem;font-size:0.75rem;color:#64748b">Empty = no public countdown. Example: 2026-12-31T18:00. Shown on /coming-soon when Coming soon is ON.</p>' +
      '<button type="button" id="cs-countdown-save" class="btn-primary" style="margin-top:0.75rem">Save countdown</button>' +
      '<span id="cs-countdown-msg" style="margin-left:0.75rem;font-size:0.875rem"></span>';

    if (general && section && section.parentNode) {
      section.parentNode.insertBefore(box, section);
    } else {
      comingSection.appendChild(box);
    }

    var input = document.getElementById("cs-countdown-input");
    var msg = document.getElementById("cs-countdown-msg");

    // Prefill from public status (same DB key once API is patched)
    fetch("/api/public/site-status", { cache: "no-store" })
      .then(function (r) {
        return r.json();
      })
      .then(function (j) {
        if (!j || !j.countdownAt || !input) return;
        var v = String(j.countdownAt).trim();
        // datetime-local wants YYYY-MM-DDTHH:mm
        if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(v)) input.value = v.slice(0, 16);
      })
      .catch(function () {});

    document.getElementById("cs-countdown-save").addEventListener("click", function () {
      var val = (input && input.value) || "";
      msg.textContent = "Saving...";
      fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ coming_soon_countdown_at: val }),
      })
        .then(function (r) {
          msg.textContent = r.ok ? "Saved." : "Error";
          msg.style.color = r.ok ? "#0f766e" : "#dc2626";
        })
        .catch(function () {
          msg.textContent = "Error";
          msg.style.color = "#dc2626";
        });
    });
  });
})();
