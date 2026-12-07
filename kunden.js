// Tobi² Productions – Kunden-Karten auf der Referenzen-Seite: Klick oder Enter/Leertaste dreht die Karte um
(function () {
  document.querySelectorAll(".kunde-flip").forEach(function (karte) {
    function drehen() {
      var gedreht = karte.classList.toggle("gedreht");
      karte.setAttribute("aria-pressed", gedreht ? "true" : "false");
    }
    karte.addEventListener("click", drehen);
    karte.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); drehen(); }
    });
  });
})();
