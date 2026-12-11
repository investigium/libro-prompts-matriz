/* Enlace "Anótelo en la bitácora de IA" al final de cada paso de la Matriz.
   Abre la sección Declarar el uso de IA de la Ruta con la fase y la fecha marcadas. */
(function () {
  "use strict";
  var ultimo = {};
  document.querySelectorAll("section[id]").forEach(function (sec) {
    var n = sec.querySelector("h2 .n"); if (!n) return;
    var m = /^Paso\s+(\d[ab]?)/i.exec(n.textContent.trim()); if (m) ultimo[m[1].toLowerCase()] = sec;
  });
  Object.keys(ultimo).forEach(function (code) {
    var sec = ultimo[code], p = document.createElement("p");
    p.className = "anotar-ia"; p.style.cssText = "margin-top:18px;font-size:.95rem";
    p.innerHTML = '¿Usó IA en este paso? <a href="../ruta-investigacion-ia/?fase=' + code + '#declaracion-ia">Anótelo en la bitácora de IA ↗</a>: la fase y la fecha quedan marcadas.';
    var sig = sec.querySelector(":scope > .sig-ruta");
    if (sig) sec.insertBefore(p, sig); else sec.appendChild(p);
  });
})();
