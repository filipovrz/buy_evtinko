/**
 * When Coming soon is disabled in admin, /coming-soon must not stay as a public "closed" page.
 */
(function () {
  if (typeof location === "undefined") return;
  if (location.pathname.indexOf("/coming-soon") !== 0) return;
  fetch("/api/public/site-status", { cache: "no-store" })
    .then(function (r) {
      return r.json();
    })
    .then(function (j) {
      if (j && j.comingSoon === false) {
        location.replace("/");
      }
    })
    .catch(function () {});
})();
