# Offene Punkte für Niklas

Stand: 23. November 2026 (Phase 3 des Arbeitsauftrags „Vertrauen, Leistungen, Welten kürzen“, Branch `claude/vertrauen-und-welten`). Erledigtes steht unten unter „Erledigt“. `main` enthält `claude/premium-feinschliff`; nach `main` kommt nur, was Niklas ausdrücklich freigibt (danach baut die GitHub Action den Branch `deploy`, den Hostinger übernimmt).

## 1. Kontaktformular (läuft, Rest offen)
- [ ] **Zugangsdaten sichern:** `np-config.php` einen Ordner **über** `public_html` anlegen (Vorlage `public/api/config.sample.php`, Block `smtp` für das IONOS-Postfach). Sie übersteht jedes Neuladen per Git oder ZIP; `api/config.php` bleibt als zweiter Ort möglich. Eine Kopie lokal aufbewahren, nie ins Repository, nie in den Chat.
- [ ] **Autofill-Test auf dem Live-Server** in Safari, Chrome und Firefox (Kontaktkarte mit Website-Eintrag): Mail muss ohne „[Spam-Verdacht]“ ankommen. Der Honeypot heißt jetzt `np_hp_field`; Verdachtsfälle werden nicht mehr verworfen, sondern im Betreff markiert.
- [ ] **Auffälligkeiten entscheiden** (Bericht vom 18. Oktober): globales Mengenlimit (jetzt 40 pro Stunde, gilt für alle zusammen), Absender gleich Empfänger, `config.sample.php` nicht auf den Server laden. (Das stille „Danke“ bei Links und Honeypot ist behoben.)
- [ ] **SPF, DKIM, DMARC** für np-webdesign.de prüfen (Werte aus der Hilfe von IONOS und Hostinger übernehmen).
- [ ] PHP-Version auf dem Server mindestens 8.0 prüfen.

## 2. Vor dem Livegang (Pflicht)
- [ ] **Platzhalter-Inventur:** `npm run build` listet am Ende jeden sichtbaren `[PLATZHALTER]` in `dist/`. `npm run check:platzhalter` bricht ab, solange einer offen ist (für die Freigabe vor dem Livegang).
- [ ] **AGB freigeben:** Neuer Entwurf vom 28. Dezember 2026 liegt in den Projektdateien (`recht/AGB_NP-Webdesign_Entwurf_2026-12-28.docx`), nicht im Repository. Lesen, dann jedem Angebot beilegen. Auch die Angebotsvorlage anpassen: Sie nennt noch 2 Korrekturschleifen und 1.799 € für fünf Unterseiten (Website: 3 und 1.899 €).
- [ ] **Texte prüfen und freigeben:** Über mich (Text von dir, nur sprachlich geglättet), Leistungen („Enthalten · Nicht enthalten · Danach“ in Alltagssprache), FAQ, Fallstudie 00. Niemand außer dir kann prüfen, ob alles stimmt.
- [ ] **Rückruf-Formular live testen** (Mail kommt als „Rückrufbitte über np-webdesign.de“ an) und **Autofill-Test** für das neue Feld „Ihre jetzige Website“ in Safari, Chrome und Firefox (Mail darf nicht als Spam-Verdacht markiert sein).
- [ ] **`.htaccess` auf dem echten Hostinger-Server testen:** HTTPS, HSTS, saubere Adressen (`/leistungen`), Sicherheits-Header, 404-Seite, `/api/kontakt.php`.
- [ ] **Cookie- und Speicherprüfung live** mit dem Web-Inspektor (Reiter „Speicher“ und „Netzwerk“) auf Start, `/welten` und `/datenschutz`. Befund lokal: keine Cookies, nur `np-calm` nach Klick auf „Ruhige Ansicht“, keine Fremd-Requests; der Live-Server ist nicht geprüft.
- [ ] **Markenrecherche:** Registersuche beim DPMA (nationale, Unions- und internationale Marken) am 28. Dezember 2026 gemacht, Bericht in den Projektdateien (`recht/Markenrecherche_2026-12-28.md`). Die fünf sichtbaren Studiennamen sind unauffällig. Vor dem Einblenden von Welt 09 den Namen Gut Weidenstein prüfen.
- [ ] **Rechtstexte:** am 28. Dezember 2026 von Claude gegen aktuelle Quellen geprüft (Ergebnis in `docs/rechtspruefung.md`). Das ist keine anwaltliche Prüfung; ob eine folgt, entscheidet Niklas.
- [ ] **IONOS:** Falls der Postfach-Vertrag vor dem 19. Juli 2022 geschlossen wurde, die Vereinbarung zur Auftragsverarbeitung im Kundenkonto abschließen (Mein Konto → Datenschutz & Privatsphäre). Bei neueren Verträgen ist sie Teil der AGB.
- [ ] **Werbeaussagen der Branchenseiten:** Kanzlei/Steuerberater (Berufsrecht), Physio (Heilmittelwerbung, Gesundheitsdaten bei echter Buchung) und Gastro/Hotel (Preisangaben, Allergene) prüfen lassen.
- [ ] **GitHub Pages abschalten** (Repository-Einstellungen → Pages), damit nichts Halbes veröffentlicht wird.

- [ ] **Matomo einrichten**, bevor dieser Stand ausgeliefert wird (`docs/statistik.md`): Subdomain als eigene Website, Installation, Löschfrist 180 Tage, Ziele. Danach live prüfen, ob Aufrufe ankommen und zwei Geräte als zwei Besucher zählen.

## 3. Inhalte und Bilder
- [ ] **Porträtfoto** liefern (schaltet `SITE_FLAGS.portrait` frei) und **zwei Brotfotos für Welt 01**. Bis dahin zeigen die Flächen nur „Foto folgt“, ohne Bauanleitung.
- [ ] **Fotos:** Die sichtbaren Welten (02, 03, 04, 06, 07) brauchen keine Fotos mehr; Platzhalterflächen gibt es auf keiner öffentlichen Seite. Offen sind nur Fotos für ausgeblendete Welten (`docs/fotoliste.md`, 17 Einträge, davon zwei Brotfotos für Welt 01, die diese Welt zurückbringen).
- [ ] **Branchenseiten** Kanzlei sowie Industrie inhaltlich lesen und freigeben; sie sind nicht aus deinen Vorlagen. Die Seiten Bäckerei, Kfz-Werkstatt, Physiotherapie und Gastronomie/Hotel werden nicht mehr gebaut; `public/.htaccess` leitet ihre Adressen vorläufig (302) auf `/`.
- [ ] **Werdegang** („Ich komme aus der Technik …“) nach eigener Prüfung anpassen. Wird erst gebraucht, wenn „Über mich“ zurückkommt.
- [ ] **Social-Vorschaubilder** ansehen (`public/images/social/`).

## 4. Tests, die nur Niklas machen kann
- [ ] Echte Geräte (iPhone, Android, Tablet): Adressleiste und `svh`/`lvh` beim Scrollen, Kunden-Test „Der Unterschied“ (beide Fälle, Barbershop und Handwerk: Handy-Szenen, Daumenzone, Pause), Musterkoffer.
- [ ] **Lighthouse mobil** (Ziel ≥ 90) auf `/` und `/welten`. Lokal nicht gelaufen. Die Ladewerte (LCP ≤ 2,0 s, INP ≤ 150 ms, CLS ≤ 0,05, erste Ansicht ≤ 350 KB) sind nicht gemessen.
- [ ] VoiceOver (iOS/macOS), NVDA (Windows), Tastatur-Runde, 200 % Zoom.
- [ ] Testversion auf einer Subdomain hochladen und durchklicken (`docs/testversion-hostinger.md`).
- [ ] **Rundes beiges Element im Kontakt:** sehr wahrscheinlich gefunden (2. November 2026): Die P-Iris blieb im Übergang Zusammenarbeit → Kontakt auf 0,9 R hinter dem Logo stehen und las sich als beige Scheibe. Sie öffnet jetzt in einem Zug mit einer orangen Maßlinie am Rand. Bitte am Handy ansehen; taucht die Scheibe noch auf, Browser und Fenstergröße melden.
- [ ] **Leistungen „Anfragen“:** führt jetzt ins Formular der Startseite und trägt das Paket in die Nachricht ein (vorher `mailto:`). Bitte einmal durchklicken und bestätigen.
- [ ] **Welt 02 Messingstuhl:** Die Wartemarke steht jetzt über dem Namen (vorher deckte die fliegende Marke beim Hereinscrollen „Messingstuhl“ zu). Bitte ansehen, ob dir der Kopf so gefällt.

## 5. Hinweise
- **Über mich** steht ohne Bild auf der Startseite. Das Porträt liegt in `assets-parked/ueber-mich/` und geht nicht an Hostinger. Kommt das Bild (`SITE_FLAGS.portrait`): Rechte am Foto und Datenschutzerklärung neu prüfen.
- **Kein Einwilligungsbanner nötig**, solange nichts außer `np-calm` gespeichert wird und keine Fremddienste eingebunden werden. Die Besucherzählung (Matomo, `docs/statistik.md`) läuft nur auf dem Server und setzt beim Besucher nichts. Ein Skript oder Cookie für Statistik bräuchte einen Banner.
- **Bei jeder Änderung neu prüfen:** Cookies, Speicher, Fremd-Requests (Vorschlag: Prüfskript `tools/inventur.cjs`, optional automatisch nach jedem Deploy).

## Erledigt
- [x] Kunden-Test, Fall „Handwerk“ (3.7): Storyboard freigegeben und umgesetzt (28. Dezember 2026).
- [x] Speicherdauer der Logfiles eingetragen: bis zu 7 Tage laut Hostinger-Hilfe (28. Dezember 2026). Kein sichtbarer `[PLATZHALTER]` mehr aus der Datenschutzerklärung.
- [x] Impressum: USt-IdNr. ergänzt (Pflicht nach § 5 Abs. 1 Nr. 6 DDG, sobald vorhanden), Haftungsausschluss und Urheberrechtstext entfernt (28. Dezember 2026).
- [x] Welt 01: Laib-Zeichnung durch Foto-Platzhalter ersetzt (9. Oktober 2026).
- [x] Name Welt 07 bleibt TORQUEL (9. Oktober 2026).
- [x] Demo-Code der Welten 02, 03 und 06 liegt nicht vor, die Welten bleiben Entwürfe nach der Blueprint (9. Oktober 2026).
- [x] Hostinger-Partner-Badge liegt als SVG selbst gehostet unter `public/images/`.
- [x] Orange festgelegt: überall `--np-orange` `#CE5D17`, auch im Logo (13. November 2026).
- [x] Datenschutzerklärung nennt die Laufzeit von `np-calm`, Rückruf, Telefon und Website-Check (13. November 2026; Rechtsprüfung steht noch aus).
- [x] Mail-Zustellung des Formulars läuft (18. Oktober 2026, von Niklas bestätigt).
