// Tobi² Productions – Handy-Menü und ruhige Aufbau-Animationen beim Scrollen
(function () {
  var kopf = document.querySelector(".kopf");

  // ---------- Menü-Knopf fürs Handy ----------
  var knopf = document.createElement("button");
  knopf.className = "menue-knopf";
  knopf.type = "button";
  knopf.textContent = "Menü";
  knopf.setAttribute("aria-expanded", "false");
  knopf.addEventListener("click", function () {
    var offen = kopf.classList.toggle("offen");
    knopf.setAttribute("aria-expanded", offen);
    knopf.textContent = offen ? "Schließen" : "Menü";
  });
  kopf.querySelector(".wrap").appendChild(knopf);

  var wenigBewegung = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (wenigBewegung) return;

  document.documentElement.classList.add("animiert");

  // ---------- Welche Elemente wie erscheinen ----------
  var regeln = [
    ["section:not(.hero) h2, .banner h2", "a-zeile"],         // Überschriften gleiten aus einer Maske
    [".etikett", "a-blende"],
    [".unterzeile, .intro p, .text p, .banner p, .hinweis", "a-hoch"],
    [".karte, .schritt, .zahl, .tags li, .feld, .auswahl label, .bereiche-liste li", "a-hoch a-reihe"],
    [".platzhalter, .hero-bild", "a-bild"],                   // Bilder öffnen sich von unten
    [".box, .banner", "a-flaeche"],
    [".knopf, .liste li", "a-hoch"]
  ];
  var bereits = new Set();
  regeln.forEach(function (r) {
    document.querySelectorAll(r[0]).forEach(function (el) {
      if (bereits.has(el) || el.closest(".hero:not(.klein)") && !el.matches(".hero-bild")) return;
      bereits.add(el);
      r[1].split(" ").forEach(function (k) { el.classList.add(k); });
    });
  });

  // Elemente in einer Reihe nacheinander erscheinen lassen
  document.querySelectorAll(".a-reihe").forEach(function (el) {
    var geschwister = Array.prototype.filter.call(el.parentNode.children, function (k) { return k.classList.contains("a-reihe"); });
    el.style.setProperty("--verz", Math.min(geschwister.indexOf(el), 6) * 90 + "ms");
  });

  // ---------- Zahlen hochzählen ----------
  function zaehlen(el) {
    var original = el.textContent;
    var teile = original.split(/(\d+(?:,\d+)?)/);
    var start = null, dauer = 1400;
    function schritt(zeit) {
      if (!start) start = zeit;
      var t = Math.min((zeit - start) / dauer, 1);
      var e = 1 - Math.pow(1 - t, 3);
      el.textContent = teile.map(function (teil, i) {
        if (i % 2 === 0) return teil;
        var nachkomma = (teil.split(",")[1] || "").length;
        var wert = parseFloat(teil.replace(",", ".")) * e;
        return wert.toFixed(nachkomma).replace(".", ",");
      }).join("");
      if (t < 1) requestAnimationFrame(schritt); else el.textContent = original;
    }
    requestAnimationFrame(schritt);
  }

  // ---------- Handy: Aufbau-Animation und leichte 3D-Drehung beim Scrollen ----------
  var dreh = document.querySelector(".handy-dreh");
  if (dreh) {
    var drehen = function () {
      var r = dreh.getBoundingClientRect();
      var t = ((r.top + r.height / 2) / window.innerHeight - 0.5) * 2;   // -1 oben … +1 unten
      t = Math.max(-1, Math.min(1, t));
      dreh.style.setProperty("--ry", (-13 * t).toFixed(2) + "deg");
      dreh.style.setProperty("--rx", (7 * t).toFixed(2) + "deg");
      if (!dreh.classList.contains("da") && r.top < window.innerHeight * 0.8 && r.bottom > 0) {
        dreh.classList.add("da");
        setTimeout(function () { dreh.classList.add("fertig"); }, 1800);
      }
    };
    window.addEventListener("scroll", drehen, { passive: true });
    window.addEventListener("resize", drehen);
    drehen();
  }

  // ---------- Prüfen, was im Bild ist, und auslösen ----------
  var offen = Array.prototype.slice.call(document.querySelectorAll(".a-zeile, .a-blende, .a-hoch, .a-bild, .a-flaeche"));
  var geplant = false;
  function pruefen() {
    geplant = false;
    var grenze = window.innerHeight * 0.9;
    offen = offen.filter(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < grenze && r.bottom > 0) {
        el.classList.add("da");
        if (el.classList.contains("zahl")) zaehlen(el.querySelector("strong"));
        return false;
      }
      return true;
    });
    if (!offen.length) window.removeEventListener("scroll", planen);
  }
  function planen() { pruefen(); }
  window.addEventListener("scroll", planen, { passive: true });
  window.addEventListener("resize", planen);
  pruefen();
  setTimeout(pruefen, 300);
})();
