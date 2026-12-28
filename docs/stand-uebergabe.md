# Stand der Website np-webdesign.de (Übergabe)

Stand: 13. November 2026 (nach Phase 2 des Auftrags „Vertrauen, Leistungen, Welten kürzen“, Branch `claude/vertrauen-und-welten`) · Inhaber: Niklas Prüfling, NP Webdesign, Schwandorf · `main` enthält `claude/premium-feinschliff` (Commit `9f0cfe9`) und, sobald Niklas sie mergt, Phase 1 und 2.
Der ausführliche Verlauf bis zum 13. November steht unverändert in `docs/archiv/stand-uebergabe-2026-10-bis-11-13.md` (enthält teils Überholtes: zehn Welten, „Lighthouse nie gelaufen“, Welt 10). Maßgebend für Aufträge ist `docs/ist-analyse-2026-11-13.md` zusammen mit diesem Blatt.

## 1. Was die Seite ist
Statische Astro-Seite (Astro 7, GSAP 3.15 mit ScrollTrigger, Lenis nur Desktop), gehostet bei Hostinger, Postfach bei IONOS. Zwei Seiten tragen die Reise:
- **`/` Startseite „Maßarbeit“:** Hero · Warum (drei Sätze) · Der Kunden-Test (Umschalter Barbershop | Handwerk; Handwerk = Notdienst am Handy, Texte in `src/content/kundentest-handwerk.js`) · Beispiele · Über mich (Text ohne Bild) · Zusammenarbeit (Faden endet im NP-Logo) · Kontakt (Telefon, Rückruf, Anfrageformular) · FAQ · Footer. Zwei Übergänge mit Staffelstab: N-Blende (Warum → Kunden-Test) und P-Iris (Zusammenarbeit → Kontakt).
- **`/welten`:** Opening, Werkplan (4×2 mit Platz „Ihr Betrieb“), fünf sichtbare Studien-Welten, Finale. Sichtbar (`built: true` in `journey.js`): 02 Messingstuhl, 03 Wittgenfeld Bau, 04 Haas & Sternfeld, 06 Jana Ahrens, 07 TORQUEL. Ausgeblendet, Code bleibt: 01 Halmberg (bis zwei Brotfotos da sind), 05 Chromwerk, 08 Praxis am Weiher, 09 Gut Weidenstein. Die Branchenseiten der ausgeblendeten Welten werden nicht gebaut; `public/.htaccess` leitet sie vorläufig (302) auf `/`. Welt 04 und 07 haben keine Bildflächen mehr. Erfundene Betriebe, überall als „Studie · fiktives Unternehmen“ und „Demo“ gekennzeichnet.
- Weiter: `/leistungen` (Starter 999 €, Professional 1.899 €, Premium ab 2.999 €, Endpreise nach § 19 UStG; je Paket „Enthalten · Nicht enthalten · Danach“), `/projekte/np-webdesign` (Fallstudie 00: Eigenprojekt mit Messwerten aus `src/content/messwerte.js`), `/impressum`, `/datenschutz`, 404, fünf Branchenseiten unter `/branchenloesungen/` (Friseur & Barber, Handwerker, Beratung & Coaching, Kanzlei, Industrie).
- **„Über mich“** steht auf der Startseite zwischen Beispiele und Zusammenarbeit, bis das Porträt da ist ohne Bild. `SITE_FLAGS.portrait = true` schaltet das Bild zu, sobald die Dateien aus `assets-parked/ueber-mich/` in `public/images/` liegen.
- **Telefon** (`SITE.phone`) steht im Kontaktbereich, im Footer, im Menü und in der mobilen Leiste („Anrufen“ und „Projekt anfragen“). Zeiten und Fristen: `SITE` und `SERVICE` in `src/config/site.js`.

## 2. Quellen der Wahrheit
- `src/config/site.js`: Kontaktdaten, Preise, Schritte, FAQ, Schalter. Preise, Fristen, Telefon, Kapazität stehen nur dort.
- `src/config/journey.js`: Reihenfolge, Längen, Paletten, Übergangsvarianten, Welten-Sichtbarkeit.
- `src/content/fotos.js`: Foto-Briefings (nie ausliefern), `docs/fotoliste.md`: Liste für Niklas.
- `src/home/*.astro` und `src/motion/home/` (Startseite), `src/worlds/NN-name/` (Welten), `src/motion/` (Szenen, Übergänge), `src/styles/` (Stile).

## 3. Betriebsarten
`desktop` (ab 1024 px, Maus), `mobile`, `calm` (Bewegung reduzieren oder Schalter „Ruhige Ansicht“, speichert erst nach Klick `np-calm` im localStorage), ohne JavaScript = vollständige, ruhige Seite.

## 4. Bauen und prüfen
- `npm ci && npm run build` (Ausgabe `dist`; am Ende listet die Platzhalter-Inventur alle sichtbaren `[PLATZHALTER: …]`, `npm run check:platzhalter` bricht dann ab).
- Abnahme: `node tools/check-site.cjs dist`, `AXE=<Pfad zu axe.min.js> node tools/axe-check.cjs`, bei geänderten Übergängen `node tools/check-transitions.cjs --path /` (und `--path /welten`). Alles mit `NODE_PATH=$(npm root -g)` (Playwright, Chromium). Aufnahmen: `scripts/home-shots.cjs`, `scripts/screenshots.cjs`, `scripts/kundentest-shots.cjs`, `scripts/kundentest-handwerk-shots.cjs` (prüft auch Zähler, Pause und Umschalter).
- CI: `.github/workflows/vorschau.yml` baut jeden `claude/**`-Branch, misst Lighthouse (Median aus drei Läufen) und legt das Ergebnis im Branch `vorschau-build` ab. `deploy.yml` baut bei jedem Push auf `main` den Branch `deploy` (der Inhalt gehört direkt ins Hauptverzeichnis des Webspace).

## 5. Gemessene Werte (23. November 2026, Commit `07872f6` und Nachfolger, CI-Vorschau und eigene Läufe)
- Lighthouse mobil (Median aus 3, CI): Startseite 98, Leistungen 100, `/welten` 95, Branchenseite Handwerker 99; Accessibility, Best Practices, SEO je 100.
- Länge am Handy (390×844): `/welten` 29,9 Bildschirmhöhen (vorher 64,6), Startseite 18,3 (Phase 2 hat sie von 16,6 verlängert). Desktop (1440×900): `/welten` 31,1, Startseite 17,8.
- Abstand zwischen Weltende und Weltanfang (= 100 + Länge, in svh): `/welten` Desktop 1,3 (vorher 1,6), Handy 1,1 (vorher 1,4); Startseite N-Blende 1,4/1,2 (vorher 1,8/1,3), P-Iris 1,5/1,3 (vorher 2,0/1,5). Mit der Bauart (klebende Bühne von 100 svh) liegt das Minimum bei 1,0; die Zielwerte 0,6/0,8/1,0 aus dem Auftrag gehen nur mit anderer Bauart.
- axe 0 Verstöße, kein horizontaler Überlauf ab 320 px, `check-site` und `check-transitions` (`/welten` Desktop, Handy, schmal; Startseite) ohne Befund.

## 6. Formular und Server
`public/api/kontakt.php` (PHP ab 8.1): zwei Arten, Anfrage (Name, E-Mail, Chip oder Text mindestens 10 Zeichen; freiwillig Unternehmen, Telefon, jetzige Website) und Rückruf (`art=rueckruf`, nur Name und Telefon Pflicht, Wunschzeit freiwillig; ohne JavaScript landet man auf `#rueckruf-erhalten` bzw. `#rueckruf-fehler`). Schutz: Honeypot `np_hp_field`, Zeitprüfung (unter 3 s), Linkfilter, Herkunftsprüfung, Stundenlimit (40, nur Zeitpunkte, ohne IP), Verdacht wird zugestellt und im Betreff markiert, kein Inhalt in Logs. Versand per SMTP über das IONOS-Postfach (oder `mail()` ohne Konfiguration). Zugangsdaten stehen nur auf dem Server in `np-config.php` (Ordner über `public_html`) oder `api/config.php`; nie lesen, nie committen. `public/.htaccess`: HTTPS, HSTS, Header, saubere Adressen.

## 7. Entscheidungen von Niklas (verbindlich)
- Repository ist der maßgebliche Stand. E-Mail `kontakt@np-webdesign.de`. Antwortzeit „innerhalb von 2 Werktagen“.
- Hostinger (Vertragspartner laut Rechnung: HOSTINGER operations, UAB, Vilnius), Rechenzentrum Deutschland, Hostinger-Partner-Badge ohne Link. Postfach bei IONOS.
- NP hat noch kein Kundenprojekt abgeschlossen: kein Text darf Erfahrung mit Kundenprojekten behaupten. Nichts erfinden (keine Kunden, Bewertungen, Kennzahlen, Preise, Fristen).
- Nichts auf `main` ohne ausdrückliches Okay von Niklas.

## 8. Offen
Die gepflegte Liste für Niklas steht in `docs/offen-niklas.md`. Wichtigste Punkte: Logfile-Speicherdauer bei Hostinger (Platzhalter in `datenschutz.html`), Porträtfoto, Fotos laut Fotoliste, Markenrecherche, Rechtsprüfung, Tests auf echten Geräten, VoiceOver, `.htaccess` und Mailversand auf dem Live-Server, AGB an Korrekturschleifen (2/3/3) und zwei Wochen Betreuung angleichen. Orange ist entschieden: überall `--np-orange` `#CE5D17`.

## 9. Einschränkungen (ehrlich)
Geprüft wird nur in Headless-Chromium; keine echten Geräte, kein Safari und Firefox, keine Screenreader-Tests. Rechtstexte sind nicht anwaltlich geprüft. Die Doku `docs/BLUEPRINT.md` ist lang (1.493 Zeilen) und teils überholt; ihre Abschnitte B–T sind laut Kurskorrektur „in diesem Sinn zu lesen“.
