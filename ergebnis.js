// Schickt ein Ergebnis an die Google-Tabelle „Ergebnisse Lernspiele“.
// Benutzt die Adresse aus einstellungen.js. Gibt ein Promise zurück (true = gesendet).
window.jetzt = function () {
  const d = new Date();
  return d.toLocaleDateString("de-DE") + " " + d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
};
window.sendeErgebnis = function (r) {
  try {
    const url = (window.SPIELE_EINSTELLUNGEN || {}).ergebnisAdresse;
    if (!url || !/^https?:$/.test(location.protocol)) return Promise.resolve(false);
    const daten = Object.assign({ status: "fertig", datum: window.jetzt() }, r);
    return fetch(url, { method: "POST", mode: "no-cors", body: new URLSearchParams(daten) })
      .then(() => true).catch(() => false);
  } catch (e) { return Promise.resolve(false); }
};
