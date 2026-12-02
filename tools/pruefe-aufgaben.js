#!/usr/bin/env node
/* Prüft die Aufgabendaten der Lernseite. Aufruf im Repository-Ordner:  node tools/pruefe-aufgaben.js
   1. Jede Rechenaufgabe wird unabhängig nachgerechnet (Tabelle EXAKT unten) und mit der hinterlegten Lösung verglichen.
   2. Kein typischer Fehlwert (ERRS) darf mit der richtigen Lösung zusammenfallen, jeder ERRS-Schlüssel muss zu einer Aufgabe gehören.
   3. Aufgabenkennungen sind je Station eindeutig, jede Station hat Basisaufgaben.
   4. index.html ist aus src/lernseite.html gebaut (sonst ./build.sh ausführen).
   Wer eine Aufgabe ändert oder neu anlegt, trägt hier den exakten Rechenausdruck ein. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(root, "src/lernseite.html"), "utf8");
const a = src.indexOf("var CONTENT = {"), b = src.indexOf("/* ---------- Speicher");
const sandbox = {};
vm.runInNewContext(src.slice(a, b) + ";this.CONTENT = CONTENT; this.ERRS = ERRS;", sandbox);
const { CONTENT, ERRS } = sandbox, P = Math.PI;

const EXAKT = {
  "1-umfang": 8 * P, "1-durchmesser": 15.7 / P, "1-fahrrad": Math.floor(100000 / (P * 70)), "1-seil": 100 / P / 2, "1-laufbahn": 2 * P * 1.22,
  "2-flaeche": 25 * P, "2-radius": Math.sqrt(50 / P), "2-pizza": P * 225 - 2 * P * 100, "2-ring": 20 * P, "2-teig": (1 - P / 4) * 100,
  "3-bogen": 2 * P, "3-ausschnitt": 6 * P, "3-winkel": 10 / (16 * P) * 360, "3-wischer": 110 / 360 * P * 2100, "3-turmuhr": 150 / 360 * P * 2.25,
  "4-oberflaeche": 78 * P, "4-hoehe": 200 / (8 * P), "4-etikett": (P * 7.5 + 1) * 11, "4-litfass": P * 1.4 * 3, "4-hgleichr": Math.sqrt(100 / (4 * P)),
  "5-volumen": 300 * P, "5-literdose": 1000 / (16 * P), "5-regentonne": P * 900 * 90 / 1000, "5-rohr": P * 9 * 200, "5-optdose": Math.cbrt(500 / P),
  "6-pyr-o": 96, "6-kegel-o": 30 * P, "6-mantellinie": 60 / (4 * P), "6-turmdach": 260, "6-schultuete": Math.sqrt(75),
  "6-seitenkante": Math.sqrt(36 + 32), "6-neigung": Math.atan(12 / 5) * 180 / P,
  "7-cheops": 230 * 230 * 147 / 3, "7-kegel-v": 48 * P, "7-kegelhoehe": 300 / (9 * P), "7-sandhaufen": 2 * P, "7-saftglas": 12.5,
  "7-seitenkante-v": 12 * Math.sqrt(63), "7-schuettwinkel": Math.atan(1.5 / 2) * 180 / P,
  "8-kugel-v": 288 * P, "8-fussball": 4 / 3 * P * 1331 / 1000, "8-kugelradius": Math.cbrt(3000 / (4 * P)), "8-gastank": 4 / 3 * P * 1000, "8-tennis": 100 / 3,
  "9-kugel-o": 100 * P, "9-radius": Math.sqrt(200 / (4 * P)), "9-erde": 4 * P * 6371 * 6371 / 1e6, "9-kuppel": 200 * P, "9-ballon": (Math.cbrt(4) - 1) * 100,
  "10-silo-v": 108 * P, "10-silo-o": 87 * P, "10-eiswaffel": P * 6.25 * 10 / 3 + 2 / 3 * P * 15.625, "10-bohrung": 1000 - 40 * P
};

let fehler = 0, n = 0;
const melde = (m) => { fehler++; console.log("FEHLER: " + m); };
const step = (r) => r === "volle" ? 1 : Math.pow(10, -r);
const keys = new Set();
for (const id of Object.keys(CONTENT)) {
  const pr = CONTENT[id].protocol || [];
  const ids = pr.map((t) => t.id);
  if (pr.length && new Set(ids).size !== ids.length) melde("Station " + id + ": doppelte Aufgabenkennung");
  if (pr.length && !pr.some((t) => t.basis)) melde("Station " + id + ": keine Basisaufgabe");
  for (const t of pr) {
    if (!t.id) { melde("Station " + id + ": Aufgabe ohne id"); continue; }
    const k = id + "-" + t.id; keys.add(k);
    if (t.text) continue;
    n++;
    if (!(k in EXAKT)) { melde(k + ": kein exakter Wert in EXAKT eingetragen"); continue; }
    const e = EXAKT[k], soll = t.round === "volle" ? e : +e.toFixed(t.round);
    if (Math.abs(soll - t.ans) > 1e-9) melde(k + ": hinterlegt " + t.ans + ", nachgerechnet " + soll);
    for (const [w, txt] of ERRS[k] || []) if (Math.abs(w - t.ans) <= 0.6 * step(t.round)) melde(k + ": Fehlwert " + w + " fällt mit der Lösung zusammen (" + txt.slice(0, 40) + "…)");
  }
}
for (const k of Object.keys(ERRS)) if (!keys.has(k)) melde("ERRS-Schlüssel " + k + " gehört zu keiner Aufgabe");

const built = fs.readFileSync(path.join(root, "index.html"), "utf8");
const body = src.split(/<\/style>/)[1];
if (!built.includes(body.trim().slice(0, 2000)) || !built.includes(body.trim().slice(-2000))) melde("index.html ist nicht aktuell. Führe ./build.sh aus.");

console.log(n + " Rechenaufgaben geprüft, " + Object.keys(ERRS).length + " Aufgaben mit typischen Fehlwerten. " + (fehler ? fehler + " Fehler." : "Alles in Ordnung."));
process.exit(fehler ? 1 : 0);
