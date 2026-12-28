# Besucherzählung mit Matomo

Entscheidung von Niklas am 28. Dezember 2026: Matomo selbst gehostet, Zählung auf dem Server, kein Banner. Rechtliche Einordnung: `docs/rechtspruefung.md`, Abschnitt 4.

## Ablauf
1. `public/.htaccess` leitet Seitenadressen auf `api/seite.php`. Bilder, Schriften, CSS und Skripte gehen weiter direkt raus.
2. `api/seite.php` liefert die gebaute HTML-Datei aus und beendet die Antwort. Erst danach meldet `api/statistik.php` den Aufruf an Matomo. Fällt Matomo aus, merkt der Besucher nichts.
3. `api/kontakt.php` meldet nach einem erfolgreichen Versand das Ereignis „Kontakt“ mit „Anfrage“ oder „Rückruf“, ohne Inhalt. Verdachtsfälle zählen nicht.
4. `api/statistik-widerspruch.php` setzt oder löscht das Cookie `np-statistik=aus` (Knöpfe in der Datenschutzerklärung).

## Was gezählt wird und was nicht
- Gezählt werden nur Abrufe mit `Sec-Fetch-Dest: document`. Das hält viele Bots fern. Browser, die diese Angabe nicht senden (Safari vor 16.4), fehlen in der Statistik.
- Nicht gezählt: Widerspruch, „Do Not Track“, „Global Privacy Control“, Vorabladen, andere Hosts als `np-webdesign.de`.
- Nicht messbar: Klicks (auch auf die Telefonnummer), Scrolltiefe, Bildschirmgröße, Aufrufe aus dem Zurück-Speicher des Browsers.
- Die Kennung wechselt täglich. „Eindeutige Besucher“ stimmt daher nur je Tag; „Wiederkehrende Besucher“ hat keine Aussage.
- Besucher mit gleichem Browser, gleicher Sprache und ähnlicher IP-Adresse können als einer zählen.
- Das Land rät Matomo aus der Sprache, die IP-Adresse kennt es nicht.

## Matomo
- Adresse `https://statistik.np-webdesign.de`, Website-Nummer 1 (beides in `api/statistik.php`). Zugangsdaten braucht die Website nicht.
- **Eigene Website im hPanel, nicht im Ordner `public_html` der Hauptseite:** Laut [Hostinger](https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/) löscht jede Git-Auslieferung Dateien, die nicht im Repository sind. Eine normale Subdomain liegt [in `public_html`](https://www.hostinger.com/support/how-to-replace-your-main-website-at-hostinger-and-keep-your-subdomains/) und wäre betroffen.
- Pflicht nach der Installation: Rohdaten nach 180 Tagen löschen. Die Datenschutzerklärung sagt das zu.
- Cloud-Sperre im „Tracking Spam Prevention“ ausschalten: Alle Meldungen kommen vom eigenen Server, Matomo sieht nur dessen Adresse.

## Lokal testen
Die Umgebungsvariablen `NP_STATISTIK_MATOMO` und `NP_STATISTIK_HOST` lenken die Zählung auf ein Test-Matomo. Geprüft am 28. Dezember 2026 mit Apache, PHP 8.3 und Matomo 6.0.1; LiteSpeed und das CDN von Hostinger sind nicht geprüft.

## Nach dem Ausliefern prüfen
- `/`, `/leistungen`, eine 404-Seite und das Formular aufrufen.
- In Matomo unter Besucher → Besucher-Protokoll: Handy und Computer müssen als zwei Besucher erscheinen. Erscheinen alle als einer, kommt die Adresse des Besuchers nicht in `X-Forwarded-For` an (`np_statistik_ip_kurz`).
- Nach dem Widerspruch darf kein neuer Aufruf erscheinen.
