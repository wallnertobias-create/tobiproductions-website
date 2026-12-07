/* =========================================================
   Projekt-Grid – baut die Streifen im Startseiten-Hero
   Jede Datei kommt genau EINMAL vor (keine doppelten Bilder).
   Neue Bilder/Videos: in bilder/grid/ legen und in eine Spalte eintragen.
   format: "quer" (16:10), "hoch" (2:3) oder "quadrat"
   typ "grafik": Kachel ohne Bild, nur Zahl + Text
   still(...): Screenshot aus einem Videoprojekt, Kachel zeigt "Video" statt "Foto"
   ========================================================= */
(function () {
  var B = "bilder/grid/";
  function foto(datei, format, titel, art)  { return { typ: "bild",  src: B + datei, format: format, titel: titel, art: art }; }
  function still(datei, format, titel, art) { return { typ: "bild",  src: B + datei, format: format, titel: titel, art: art, ausVideo: true }; } // Screenshot aus einem Videoprojekt
  function video(datei, format, titel, art) { return { typ: "video", src: B + datei, format: format, titel: titel, art: art }; }
  function grafik(nummer, text, hell)       { return { typ: "grafik", nummer: nummer, text: text, hell: hell, format: "quadrat" }; }

  // Eine Zeile = eine Spalte (läuft abwechselnd hoch / runter)
  var SPALTEN = [
    [foto("dramatisch-1.jpg", "hoch", "Portrait", "Studio"),  still("yt-gartencoach-laub.jpg", "quer", "Gartencoach", "YouTube"),   foto("sardinien-1.jpg", "hoch", "Paar", "Sardinien"), still("wallner-ad-warum.webp", "hoch", "Ad", "Ölmühle"), still("wallner-yt-XrSAaw6xPQU.webp", "quer", "The Fusion Lab", "YouTube")],
    [foto("parfum.jpg", "hoch", "Produkt", "Studio"),         still("opa-steg.jpg", "quer", "Animation", "Kurzfilm"), foto("garten-portrait.jpg", "hoch", "Portrait", "Outdoor"), still("yt-1.jpg", "quer", "YouTube", "Animation")],
    [foto("gegenlicht-1.jpg", "quer", "Landschaft", "Licht"), foto("studio-portrait.jpg", "hoch", "Portrait", "Schwarz-Weiß"), foto("motorrad-fahrt.jpg", "hoch", "Portrait", "Outdoor"), still("yt-doku.jpg", "quer", "Dokumentarfilm", "Film"), still("wallner-tt-786.webp", "hoch", "Volleyball-Edit", "TikTok")],
    [foto("katze.jpg", "hoch", "Tier", "Indoor"),             foto("dramatisch-2.jpg", "hoch", "Portrait", "Licht"), foto("airpower.jpg", "quer", "Airpower", "Event"), foto("turm.jpg", "hoch", "Stadt", "Weitwinkel"), still("wallner-ad-rohkost.webp", "hoch", "Ad", "Ölmühle")],
    [foto("sardinien-2.jpg", "hoch", "Fashion", "Sardinien"), still("yt-2.jpg", "quer", "YouTube", "Film"), foto("haare.jpg", "hoch", "Action", "Wasser"), foto("uv-painting.jpg", "hoch", "UV-Art", "Studio"), still("wallner-yt-MmnxqsyATnQ.webp", "quer", "UI-Animation", "YouTube")],
    [foto("strasse.jpg", "hoch", "Portrait", "Gegenlicht"), foto("sitzend.jpg", "hoch", "Portrait", "Stadt"), foto("lampe.jpg", "hoch", "Detail", "Natur"), foto("motorrad-schrauben.jpg", "hoch", "Portrait", "Oldtimer"), still("wallner-yt-DhHoqJD-jU4.webp", "quer", "3D-Animation", "YouTube")],
  ];
  var TEMPO = [120, 95, 135, 105, 125, 100]; // Sekunden pro Umlauf, je Spalte

  var ebene = document.getElementById("pg-ebene");
  var hero = document.querySelector(".pg-hero");
  if (!ebene || !hero) return;

  var alle = [].concat.apply([], SPALTEN);
  var z = document.getElementById("pg-zaehler");
  if (z) z.textContent = String(alle.filter(function (m) { return m.typ !== "grafik"; }).length).padStart(2, "0");

  var nr = 0;
  function kachel(m) {
    var k = document.createElement("figure");
    k.className = "pg-kachel " + m.format + (m.typ === "grafik" ? " grafik" + (m.hell ? " hell" : "") : "");
    if (m.typ === "grafik") {
      k.innerHTML = '<div class="pg-grafik-inhalt"><small>Tobi² Productions — ' + m.nummer + '</small>' +
        '<strong>' + m.nummer + '</strong><span>' + m.text + '</span></div>';
      return k;
    }
    var el;
    if (m.typ === "video") {
      el = document.createElement("video");
      el.muted = true; el.loop = true; el.playsInline = true; el.preload = "none";
      el.setAttribute("muted", ""); el.setAttribute("playsinline", "");
      el.dataset.src = m.src;            // wird erst geladen, wenn sichtbar
    } else {
      el = document.createElement("img");
      el.src = m.src; el.alt = ""; el.decoding = "async";
    }
    k.appendChild(el);
    var oben = document.createElement("div");
    oben.className = "pg-oben";
    oben.innerHTML = m.typ === "video" ? '<span class="pg-rec">Rec</span><span>4K</span>' : '<span>' + (m.ausVideo ? "Video" : "Foto") + '</span><span>' + String(m.nr).padStart(2, "0") + '</span>';
    k.appendChild(oben);
    var b = document.createElement("figcaption");
    b.className = "pg-beschriftung";
    b.innerHTML = '<span>' + m.titel + '</span><b>' + m.art + '</b>';
    k.appendChild(b);
    return k;
  }

  SPALTEN.forEach(function (liste, s) {
    liste.forEach(function (m) { if (m.typ === "bild") m.nr = ++nr; });
    var spalte = document.createElement("div");
    spalte.className = "pg-streifen";
    var band = document.createElement("div");
    band.className = "pg-band";
    band.dataset.anzahl = liste.length;
    band.style.setProperty("--dauer", TEMPO[s % TEMPO.length] + "s");
    band.style.setProperty("--richtung", s % 2 ? "reverse" : "normal");
    band.style.animationDelay = (-(s * 19.3) % 80) + "s";
    // Für die Endlosschleife wird die Spalte einmal wiederholt. Die Spalte ist
    // länger als der sichtbare Bereich, daher sieht man nie dasselbe Bild zweimal.
    liste.concat(liste).forEach(function (m) { band.appendChild(kachel(m)); });
    spalte.appendChild(band);
    ebene.appendChild(spalte);
  });

  /* Weg einer Schleife messen (erste Hälfte + Abstand) */
  function wegMessen() {
    ebene.querySelectorAll(".pg-band").forEach(function (band) {
      var n = +band.dataset.anzahl;
      band.style.setProperty("--weg", band.children[n].offsetTop - band.children[0].offsetTop);
    });
  }
  /* Keine Doppelten auf dem Bildschirm: Die Laufbewegung wird an 48 Stellen
     durchgespielt und gezählt, ob ein Bild zweimal gleichzeitig sichtbar ist.
     Wenn ja, wird die Ebene breiter (= Kacheln größer, Spalten länger), bis es passt. */
  function doppelteZaehlen() {
    var h = hero.getBoundingClientRect();
    var anis = ebene.getAnimations({ subtree: true });
    var alt = anis.map(function (a) { return a.currentTime; });
    var doppelt = 0;
    for (var t = 0; t < 48 && !doppelt; t++) {
      anis.forEach(function (a) { a.currentTime = a.effect.getTiming().duration * t / 48; });
      var gesehen = {};
      ebene.querySelectorAll(".pg-kachel").forEach(function (k) {
        var r = k.getBoundingClientRect();
        if (r.right > h.left && r.left < h.right && r.bottom > h.top && r.top < h.bottom) {
          var m = k.querySelector("img, video");
          var key = m ? (m.getAttribute("src") || m.dataset.src) : k.textContent;
          if (gesehen[key]) doppelt++; gesehen[key] = 1;
        }
      });
    }
    anis.forEach(function (a, i) { a.currentTime = alt[i]; });
    return doppelt;
  }
  function anpassen() {
    // Perspektive wächst mit der Hero-Höhe, damit die Neigung überall gleich wirkt
    ebene.parentNode.style.perspective = Math.round(hero.offsetHeight * 2.4) + "px";
    var breite = innerWidth < 760 ? 220 : 140;   // Startwert in % der Hero-Breite
    for (var i = 0; i < 25; i++) {
      ebene.style.width = breite + "%";
      ebene.style.left = -(breite - 100) / 2 + "%";
      wegMessen();
      if (!ebene.getAnimations || !doppelteZaehlen()) break;
      breite += 10;
    }
  }
  anpassen();
  var timer;
  window.addEventListener("resize", function () { clearTimeout(timer); timer = setTimeout(anpassen, 200); });

  /* Videos nur abspielen, wenn sie im Bild sind */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          if (!v.src) v.src = v.dataset.src;
          var p = v.play(); if (p) p.catch(function () {});
        } else { v.pause(); }
      });
    }, { rootMargin: "100px" });
    hero.querySelectorAll("video").forEach(function (v) { io.observe(v); });
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) return;
    hero.querySelectorAll("video").forEach(function (v) { if (v.src) { var p = v.play(); if (p) p.catch(function () {}); } });
  });

})();
