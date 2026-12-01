/* Agregar el próximo partido al calendario (Google Calendar o archivo .ics para Apple, Outlook y Android).
   Funciones puras, sin depender de la página, para poder probarlas con Node. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) { module.exports = api; } else { root.CalendarioPartido = api; }
})(this, function () {
  var ZONA = "America/Mazatlan";
  var OFFSET_UTC = -7;        // Mazatlán va en UTC-7 todo el año (sin horario de verano)
  var DURACION_MIN = 60;      // duración que se asigna al evento

  function dos(n) { return (n < 10 ? "0" : "") + n; }

  /* Fecha "AAAA-MM-DD" y hora opcional "HH:MM" -> partes numéricas (hora null = todo el día). */
  function partes(fecha, hora) {
    var f = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha || "");
    if (!f) { return null; }
    var h = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(hora || "");
    return { y: +f[1], m: +f[2], d: +f[3], h: h ? +h[1] : null, mi: h ? +h[2] : null };
  }

  /* Suma minutos o días a una fecha local sin salir de "hora de pared" (usa UTC solo para la aritmética). */
  function sumar(p, minutos, dias) {
    var t = new Date(Date.UTC(p.y, p.m - 1, p.d + (dias || 0), p.h || 0, (p.mi || 0) + (minutos || 0)));
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), h: t.getUTCHours(), mi: t.getUTCMinutes() };
  }

  function fechaCompacta(p) { return p.y + dos(p.m) + dos(p.d); }
  function fechaHoraLocal(p) { return fechaCompacta(p) + "T" + dos(p.h) + dos(p.mi) + "00"; }
  function fechaHoraUtc(p) {
    var t = new Date(Date.UTC(p.y, p.m - 1, p.d, p.h - OFFSET_UTC, p.mi));
    return t.getUTCFullYear() + dos(t.getUTCMonth() + 1) + dos(t.getUTCDate()) + "T" + dos(t.getUTCHours()) + dos(t.getUTCMinutes()) + "00Z";
  }
  function sello(ahora) {
    return ahora.getUTCFullYear() + dos(ahora.getUTCMonth() + 1) + dos(ahora.getUTCDate()) + "T" +
      dos(ahora.getUTCHours()) + dos(ahora.getUTCMinutes()) + dos(ahora.getUTCSeconds()) + "Z";
  }

  function slug(texto) {
    return String(texto || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  /* Datos del partido -> evento listo para convertir.
     partido: { fecha, hora, rival, jornada, liga }   opciones: { club, lugar, mapa, url } */
  function crearEvento(partido, opciones) {
    var o = opciones || {};
    var club = o.club || "Fundación MAC CF";
    var inicio = partes(partido.fecha, partido.hora);
    if (!inicio) { return null; }
    var titulo = club + (partido.rival ? " vs " + partido.rival : (partido.jornada ? " · " + partido.jornada : ""));
    var lineas = [];
    var detalle = [partido.jornada, partido.liga].filter(Boolean).join(" · ");
    if (detalle) { lineas.push(detalle); }
    if (partido.rival) { lineas.push("Rival: " + partido.rival); }
    lineas.push(inicio.h === null ? "Hora: por confirmar" : "Hora: " + dos(inicio.h) + ":" + dos(inicio.mi) + " h (hora de Mazatlán)");
    if (o.lugar) { lineas.push("Lugar: " + o.lugar); }
    if (o.mapa) { lineas.push("Cómo llegar: " + o.mapa); }
    if (o.url) { lineas.push("Más información: " + o.url); }
    return {
      titulo: titulo,
      descripcion: lineas.join("\n"),
      lugar: o.lugar || "",
      inicio: inicio,
      fin: inicio.h === null ? sumar(inicio, 0, 1) : sumar(inicio, DURACION_MIN, 0),
      todoElDia: inicio.h === null,
      uid: slug([partido.fecha, partido.hora, partido.rival || partido.jornada].join(" ")) + "@fundacion-mac-cf"
    };
  }

  function urlGoogle(ev) {
    var fechas = ev.todoElDia
      ? fechaCompacta(ev.inicio) + "/" + fechaCompacta(ev.fin)
      : fechaHoraLocal(ev.inicio) + "/" + fechaHoraLocal(ev.fin);
    var q = [
      ["action", "TEMPLATE"], ["text", ev.titulo], ["dates", fechas],
      ["details", ev.descripcion], ["location", ev.lugar], ["ctz", ZONA]
    ].map(function (par) { return par[0] + "=" + encodeURIComponent(par[1]); }).join("&");
    return "https://calendar.google.com/calendar/render?" + q;
  }

  function escapar(texto) {
    return String(texto).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  }

  /* Las líneas de un .ics miden máximo 75 bytes; las largas se parten con un espacio al inicio. */
  function doblar(linea) {
    var enc = new TextEncoder();
    var salida = [], actual = "", bytes = 0, limite = 75;
    Array.from(linea).forEach(function (c) {
      var n = enc.encode(c).length;
      if (bytes + n > limite) { salida.push(actual); actual = " "; bytes = 1; limite = 75; }
      actual += c; bytes += n;
    });
    salida.push(actual);
    return salida.join("\r\n");
  }

  function textoIcs(ev, ahora) {
    var l = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Fundacion MAC CF//Calendario//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:" + ev.uid,
      "DTSTAMP:" + sello(ahora || new Date())
    ];
    if (ev.todoElDia) {
      l.push("DTSTART;VALUE=DATE:" + fechaCompacta(ev.inicio), "DTEND;VALUE=DATE:" + fechaCompacta(ev.fin));
    } else {
      l.push("DTSTART:" + fechaHoraUtc(ev.inicio), "DTEND:" + fechaHoraUtc(ev.fin));
    }
    l.push("SUMMARY:" + escapar(ev.titulo), "DESCRIPTION:" + escapar(ev.descripcion));
    if (ev.lugar) { l.push("LOCATION:" + escapar(ev.lugar)); }
    if (!ev.todoElDia) {
      l.push("BEGIN:VALARM", "TRIGGER:-PT60M", "ACTION:DISPLAY", "DESCRIPTION:" + escapar(ev.titulo), "END:VALARM");
    }
    l.push("END:VEVENT", "END:VCALENDAR");
    return l.map(doblar).join("\r\n") + "\r\n";
  }

  function nombreArchivo(ev) { return "partido-" + fechaCompacta(ev.inicio) + ".ics"; }

  return { crearEvento: crearEvento, urlGoogle: urlGoogle, textoIcs: textoIcs, nombreArchivo: nombreArchivo, ZONA: ZONA, DURACION_MIN: DURACION_MIN };
});
