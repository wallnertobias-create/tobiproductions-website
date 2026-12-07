/* Videos in den Referenzen: Vorschaubild liegt lokal, YouTube/Instagram wird erst nach Klick geladen (Datenschutz). */
(function () {
  var fenster = document.createElement("div");
  fenster.className = "video-fenster";
  fenster.hidden = true;
  fenster.setAttribute("role", "dialog");
  fenster.setAttribute("aria-modal", "true");
  fenster.innerHTML = '<button class="zu" type="button" aria-label="Video schließen">×</button><div class="rahmen"></div>';
  document.body.appendChild(fenster);
  var rahmen = fenster.querySelector(".rahmen"), zuletzt = null;

  function quelle(knopf) {
    var id = knopf.dataset.id;
    if (knopf.dataset.quelle === "instagram") return "https://www.instagram.com/p/" + id + "/embed/";
    return "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
  }
  function auf(knopf) {
    zuletzt = knopf;
    rahmen.className = "rahmen" + (knopf.dataset.quelle === "instagram" ? " hochkant" : "");
    rahmen.innerHTML = '<iframe src="' + quelle(knopf) + '" title="' + (knopf.getAttribute("aria-label") || "Video") +
      '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    fenster.hidden = false;
    document.body.style.overflow = "hidden";
    fenster.querySelector(".zu").focus();
  }
  function zu() {
    if (fenster.hidden) return;
    rahmen.innerHTML = "";
    fenster.hidden = true;
    document.body.style.overflow = "";
    if (zuletzt) zuletzt.focus();
  }
  document.querySelectorAll(".video-vorschau").forEach(function (k) {
    k.addEventListener("click", function () { auf(k); });
  });
  fenster.addEventListener("click", function (e) { if (e.target === fenster || e.target.classList.contains("zu")) zu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") zu(); });
})();
