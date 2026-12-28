# Prüfliste für die rechtliche Prüfung (np-webdesign.de, Relaunch)

Stand: 13. November 2026 (Datenschutzerklärung und Prüfliste um Rückruf, Telefon, Website-Check und `np-calm`-Laufzeit ergänzt; Rest Stand 7. Oktober 2026) · Verantwortlicher: Niklas Prüfling, Einzelunternehmen, Lohstraße 10a, 92421 Schwandorf
Quelle der Texte: `src/content/impressum.html`, `src/content/datenschutz.html`, `src/components/*`, `public/api/kontakt.php`.
Diese Liste ist keine Rechtsberatung. Sie sagt, was die Seite tut, und fragt, was geprüft werden soll.

## 0. Ergebnis der Prüfung vom 28. Dezember 2026

Geprüft von Claude anhand der genannten Quellen, nicht von einem Anwalt. Die Abschnitte darunter sind der ältere Fragenkatalog; wo sie abweichen, gilt dieser Abschnitt.

| Punkt | Ergebnis | Quelle |
| --- | --- | --- |
| Speicherdauer Logfiles | bis zu 7 Tage, eingetragen | [Hostinger-Hilfe](https://www.hostinger.com/support/?p=25412) (geändert 7. Dezember 2026) |
| Vertragspartner Hostinger | Die Nutzungsbedingungen nennen für EU-Kunden Hostinger International Ltd. (Zypern), die Rechnung HOSTINGER operations, UAB. Der Text nennt beide. | [Nutzungsbedingungen](https://hostinger.com/legal/universal-terms-of-service-agreement), [DPA](https://hostinger.com/legal/dpa) |
| Auftragsverarbeitung Hostinger | Das DPA ist durch Verweis Teil der Nutzungsbedingungen, eine eigene Unterschrift ist nicht vorgesehen. Unterauftragnehmer in Anhang 3, Standardvertragsklauseln in Abschnitt 9. | [DPA](https://hostinger.com/legal/dpa) (Stand 27. November 2026) |
| Auftragsverarbeitung IONOS | seit 19. Juli 2022 Teil der AGB, bei älteren Verträgen im Kundenkonto abschließen | [IONOS-Hilfe](https://www.ionos.de/hilfe/index.php?id=3212) |
| Impressum | Name, Anschrift, E-Mail und Telefon vorhanden; eine vorhandene USt-IdNr. ist Pflicht und wurde ergänzt. Eine Wirtschafts-Identifikationsnummer ebenso, sobald sie zugeteilt ist. Die Steuernummer gehört nicht hinein. | [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html), [IHK Regensburg](https://www.ihk.de/regensburg/fachthemen/recht/online-recht-und-datenschutz/online-recht/pflichtangaben-im-internet-impressum-1394836) |
| Haftungsausschluss | entfernt: rechtlich nutzlos, einzelne Formulierungen wurden schon abgemahnt | [IT-Recht Kanzlei](https://www.it-recht-kanzlei.de/disclaimer-sinn-unsinn.html) (2019) |
| Verbraucherstreitbeilegung | Hinweis bei höchstens zehn Beschäftigten nicht vorgeschrieben, bleibt freiwillig stehen. Kein Link zur OS-Plattform (abgeschaltet). | [§ 36 VSBG](https://www.gesetze-im-internet.de/vsbg/__36.html) |
| Widerrufsbutton (seit 19. Juni 2026) | nicht nötig: Auf der Seite wird kein Vertrag geschlossen, und das Angebot richtet sich an Unternehmen (Satz auf `/leistungen` ergänzt) | [IHK Osnabrück](https://www.ihk.de/osnabrueck/recht-und-fair-play/recht/internetrecht/widerrufsbutton-ab-juni-2026-6975440) |
| Preise | Hinweis auf § 19 UStG richtig, nie „inkl. MwSt.“ schreiben | [IHK Osnabrück](https://www.ihk.de/osnabrueck/recht-und-fair-play/recht/internetrecht/preisangaben-bei-umsatzsteuer-befreiten-kleinunternehmern-1085390) |
| Barrierefreiheit (BFSG) | keine Pflicht: Dienstleister mit weniger als 10 Beschäftigten und höchstens 2 Mio. € Umsatz sind ausgenommen | [IHK Darmstadt](https://www.ihk.de/darmstadt/produktmarken/recht-und-fair-play/online-auftritt/barrierfreiheitsstaerkungsgesetz-6247610) |
| Digital Omnibus (DSGVO, Cookies) | noch nicht in Kraft, DSGVO und § 25 TDDDG gelten unverändert | [Stand 22. Dezember 2026](https://sp-unternehmerforum.de/digital-omnibus-ki-gesetz-aenderungen/) |
| Datenschutzerklärung | Widerspruchsrecht hervorgehoben (Art. 21 Abs. 4 DSGVO), Hinweis zur Bereitstellungspflicht und zu automatisierten Entscheidungen (Art. 13 Abs. 2 lit. e und f) und Telefonnummer ergänzt | DSGVO |
| Aussage „ohne Cookies und Fremdanfragen“ (FAQ) | galt nicht für das Premium-Paket mit externem Buchungsdienst, eingeschränkt | `src/config/site.js` |

**Restrisiko:**
- Namen: Die Registersuche beim DPMA und EUIPO ersetzt auch bei leerem Ergebnis keine Ähnlichkeitsprüfung.
- Drittlandübermittlung über Hostinger: Der Text gibt Hostingers Zusagen wieder; ob sie im Einzelfall genügen, ist nicht geprüft.
- Zusagen mit fester Frist („innerhalb von 2 Werktagen“, „spätestens am nächsten Werktag“, „innerhalb einer Woche“) müssen eingehalten werden, sonst sind sie irreführende Werbung.
- Werbung für Kanzleien, Physiotherapie und Coaching: Die Texte richten sich an Betriebe als Kunden; für deren eigene Websites gilt zusätzlich ihr Berufsrecht.

## 1. Was die Seite technisch tut (Grundlage der Prüfung)

| Vorgang | Daten | Empfänger | Stand |
| --- | --- | --- | --- |
| Seitenaufruf | IP-Adresse, Zeitpunkt, Seite, Browserkennung (Server-Logfiles) | HOSTINGER operations, UAB, Vilnius (Auftragsverarbeiter), dessen Unterauftragnehmer (u. a. AWS, Google Cloud) | läuft |
| Kontaktformular | Name, E-Mail, Nachricht (oder gewähltes Anliegen); freiwillig Unternehmen, Telefon, Adresse der jetzigen Website | Hostinger (Entgegennahme, Versand), IONOS SE (Postfach) | gebaut |
| Rückruf-Formular (neu 13. November 2026) | Name, Telefon; freiwillig Wunschzeit | Hostinger (Entgegennahme, Versand), IONOS SE (Postfach) | gebaut |
| Telefonnummer auf der Seite (neu) | nichts, solange niemand anruft (`tel:`-Link, keine Erfassung) | Telefonanbieter beim Anruf | läuft |
| Direkte E-Mail oder Anruf | was der Absender mitteilt | IONOS SE (Postfach), Telefonanbieter | läuft |
| „Ruhige Ansicht“ | ein Eintrag im Browser (localStorage `np-calm`), erst nach Klick | niemand, bleibt im Browser | läuft |
| Statistik (Matomo, eigener Webspace) | aufgerufene Seite, Zeitpunkt, Domain der verweisenden Seite, Browserkennung, Sprache, Tageskennung; keine IP-Adresse, kein Cookie, kein Skript | eigene Installation bei Hostinger | **gebaut, noch nicht live** (`docs/statistik.md`) |
| Einwilligungsbanner | entfällt, solange die Statistik nur auf dem Server zählt | niemand | nicht vorgesehen |
| Schriften, Skripte, Bilder, Logo, Partner-Badge | keine Übermittlung, alles vom eigenen Server | niemand | läuft |

Technisch abgesichert (Prüfskript `tools/check-site.cjs`): null Anfragen an fremde Hosts, keine Cookies, kein Browser-Speicher vor einer Handlung, strikte Content-Security-Policy ohne Inline-Code.

## 2. Impressum (`impressum.html`)

- [ ] Pflichtangaben nach § 5 DDG vollständig (Name, Anschrift, E-Mail, zweiter schneller Kontaktweg: Telefon im Impressum, Kontaktformular auf der Seite)?
- [ ] Telefonnummer im Impressum belassen oder genügt Formular plus E-Mail?
- [ ] Hinweis Kleinunternehmer § 19 UStG korrekt formuliert? Keine USt-IdNr. nötig?
- [ ] Verbraucherstreitbeilegung (§ 36 VSBG): Formulierung „nehme nicht teil“ passend, wenn nur Unternehmer als Kunden angesprochen werden?
- [ ] Haftungsausschluss und Urheberrechtstext: zeitgemäß, nichts Überflüssiges oder Abmahnträchtiges?
- [ ] Berufsrechtliche Angaben nötig? (Webdesign: voraussichtlich nein.)

## 3. Datenschutzerklärung (`datenschutz.html`)

**Hoster und Unterauftragnehmer**
- [ ] Vertragspartner: HOSTINGER operations, UAB, Švitrigailos str. 34, 03230 Vilnius, Litauen (laut Rechnung). Ist das der richtige Verantwortliche/Auftragsverarbeiter für das Webhosting?
- [ ] Auftragsverarbeitung nach Art. 28 DSGVO: Hostingers Data Processing Addendum ist Teil der Nutzungsbedingungen. Reicht das, oder ist ein gesondert unterzeichneter Vertrag nötig? Liegt eine Kopie vor?
- [ ] **Unterauftragnehmer:** Hostinger setzt u. a. Amazon Web Services und Google Cloud ein. Stimmt die Beschreibung im Text? Aktuelle Unterauftragnehmerliste von Hostinger abgleichen.
- [ ] **Drittlandübermittlung:** Der Text sagt, Übermittlungen außerhalb EU/EWR sind über EU-Standardvertragsklauseln abgesichert (Art. 46 Abs. 2 lit. c DSGVO). Genügt das ohne weitere Prüfung (Transfer Impact Assessment, Datenschutzrahmen EU–USA, Zugriff durch US-Anbieter auf Hostinger-Infrastruktur)?
- [ ] Der Text behauptet bewusst nicht, dass ausschließlich in Deutschland verarbeitet wird. Der Server steht in einem Rechenzentrum in Deutschland (im hPanel bestätigt). Ist die Formulierung ausreichend genau?
- [ ] **Logfiles:** Speicherdauer bei Hostinger ist offen (Anfrage beim Support läuft). Im Text steht ein sichtbarer Platzhalter `[PLATZHALTER: Speicherdauer Logfiles laut Hostinger]`. Vor dem Livegang ersetzen. Welche Dauer ist vertretbar (Blueprint: so kurz wie möglich, z. B. 7 Tage)?
- [ ] Rechtsgrundlage Logfiles Art. 6 Abs. 1 lit. f DSGVO: Begründung ausreichend?

**Kontaktformular und E-Mail**
- [ ] Rechtsgrundlage Art. 6 Abs. 1 lit. b DSGVO, hilfsweise lit. f: richtig, wenn auch Anfragen von Interessenten ohne konkreten Vertragswunsch eingehen?
- [ ] Information nach Art. 13 DSGVO am Formular: Der Hinweis „Ihre Angaben verwende ich nur, um Ihre Anfrage zu beantworten“ mit Link zur Erklärung. Keine Pflicht-Checkbox (so im Audit empfohlen). Reicht das?
- [ ] Postfach bei IONOS SE: Auftragsverarbeitungsvertrag vorhanden? Firmenname und Sitz im Text (IONOS SE, Montabaur) gegen den Vertrag abgleichen.
- [ ] Transportverschlüsselung: Formular per HTTPS; Versand entweder über den Mailserver von Hostinger (`mail()`) oder per authentifiziertem SMTP zum Postfach (`config.php`). Genügt das als technisch-organisatorische Maßnahme (Art. 32 DSGVO)? Empfehlung: SMTP über das IONOS-Postfach mit STARTTLS.
- [ ] Speicherdauer „bis zur abschließenden Bearbeitung, bei Auftrag gesetzliche Fristen“: konkret genug? Fristen für Geschäftsbriefe (§ 257 HGB, § 147 AO) richtig zugeordnet?
- [ ] Spamschutz ohne Personenbezug (Honeypot, Zeitprüfung mit übertragenem Zeitpunkt des Seitenaufrufs, Linkfilter, Zustellung mit Betreff-Markierung statt Verwerfen, Mengenbegrenzung nach Gesamtzahl pro Stunde, ohne IP-Speicherung): Darstellung im Text richtig und ausreichend?
- [ ] Hinweis, dass der Formularinhalt bis zum Absenden im Browser bleibt (Live-Vorschau lokal): sinnvoll oder überflüssig?

- [ ] **Rückruf** (neu): Name und Telefonnummer, Zeitwunsch freiwillig; gleicher Weg und gleiche Schutzmaßnahmen wie die Anfrage; Speicherdauer „bis zur Bearbeitung“. Hinweis am Formular („nur für den Rückruf“) ausreichend? Der Text sagt, ich rufe „falls ich Sie nicht erreiche, später noch einmal“ an: Ist das gedeckt?
- [ ] **Website-Check** (neu): Das Feld „Ihre jetzige Website“ ist freiwillig; die Adresse dient nur dem Website-Check (öffentliche Seite ansehen, Ergebnis per E-Mail). Einordnung als vorvertragliche Maßnahme tragfähig? Die Zusage „kostenlos, auch wenn daraus nichts wird“ und „innerhalb einer Woche“ ist verbindlich: wettbewerbsrechtlich unbedenklich?
- [ ] **Telefonnummer** (neu): Die Nummer steht auf der Seite, im Footer und im Menü. Der Text zur Erreichbarkeit („späten Nachmittag und abends“, „Rückruf spätestens am nächsten Werktag“) ist eine Zusage. Eher „in der Regel“?

**Browser-Speicher**
- [ ] „Ruhige Ansicht“ speichert erst nach Klick einen Eintrag im Browser und stützt sich auf § 25 Abs. 2 Nr. 2 TDDDG (unbedingt erforderlich für den vom Nutzer gewünschten Dienst). Trägt diese Einordnung? Die Laufzeit steht jetzt im Text („bleibt gespeichert, bis Sie ihn löschen“): genügt das?
- [ ] Opening-Animation merkt sich bewusst nicht, ob sie schon lief (kein Speichern ohne Handlung).

**Allgemeiner Teil**
- [ ] Verantwortlicher, Betroffenenrechte, Beschwerderecht (BayLDA, Ansbach), Löschung und Aufbewahrung, Rechtsgrundlagen: aktuell und vollständig?
- [ ] Der Text beschreibt nur, was die Seite tut. Keine Absätze über Dienste, die nicht laufen. Gegenprüfen nach jeder technischen Änderung (Pflegeregel).
- [ ] Verzeichnis von Verarbeitungstätigkeiten (Art. 30 DSGVO) vorhanden? Löschkonzept? Datenschutzbeauftragter nicht nötig (Einzelunternehmer, wenige Personen)?

## 4. Besucherzählung ohne Banner (Entscheidung Niklas, 28. Dezember 2026)

Der frühere Plan (Matomo mit Cookies und Banner) ist ersetzt: Gezählt wird auf dem Server, ohne Skript und ohne Cookie. Geprüft von Claude anhand der Quellen, nicht von einem Anwalt.

| Frage | Ergebnis | Quelle |
| --- | --- | --- |
| Reicht „ohne Cookies“, um den Banner wegzulassen? | Nein, nicht sicher. § 25 TDDDG erfasst jedes Auslesen des Geräts, auch per Skript. Eine Ausnahme für Reichweitenmessung gibt es in Deutschland nicht. | [DSK, Orientierungshilfe digitale Dienste 1.2, November 2024](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/publikationen/DSK/orientierungshilfen/2024_DSK-OH_Digitale-Dienste.pdf), Rz. 24 und 87 bis 90 |
| Zählung nur auf dem Server | § 25 TDDDG greift nach verbreiteter Ansicht nicht, weil nichts gespeichert oder ausgelesen wird | [Sartoris Consulting, 2026](https://www.dsb-datenschutz.de/web-compliance/wissen-matomo-ohne-cookiebanner/), [ratgeberrecht.eu, 23. November 2026](https://www.ratgeberrecht.eu/aktuell/matomo-ohne-cookies-einwilligung/) |
| Rechtsgrundlage nach DSGVO | berechtigtes Interesse (Art. 6 Abs. 1 lit. f), dafür Abwägung, Hinweis und Widerspruch nötig | wie oben |
| Neue EU-Regel für Reichweitenmessung | geplant, nicht in Kraft; eine Änderung von § 25 TDDDG vor 2028 gilt als unrealistisch | [Stand nach dem Ratsmandat vom 21. Oktober 2026](https://racoonmedia.de/ratgeber/digital-omnibus-dsgvo-cookies-ratsmandat/) |

**Interessenabwägung (Art. 6 Abs. 1 lit. f DSGVO):** Interesse: wissen, welche Seiten gelesen werden, woher Besucher kommen und ob Anfragen entstehen. Erforderlich: Ohne Zählung gibt es diese Zahlen nicht; verarbeitet wird nur, was der Browser ohnehin sendet. Eingriff gering: IP-Adresse gekürzt und nie an Matomo übergeben, Kennung gilt höchstens einen Tag, keine Weitergabe, keine Werbung, Löschung der Einzeldaten nach 180 Tagen, Widerspruch mit einem Klick, „Do Not Track“ und „Global Privacy Control“ werden beachtet.

**Restrisiko:**
- Der Europäische Datenschutzausschuss legt den Gerätezugriff weit aus und zählt in bestimmten Fällen schon die IP-Adresse dazu ([Leitlinien 2/2023](https://edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf), Rz. 54 und 55). Eine Behörde könnte die Zählung deshalb strenger sehen.
- Die Tageskennung ist pseudonym, nicht anonym. Der Text der Datenschutzerklärung sagt deshalb nirgends „anonym“.
- Die Löschfrist von 180 Tagen muss in Matomo wirklich eingestellt sein, sonst ist der Text falsch.

## 5. Hostinger-Partner-Badge und Werbung

- [ ] Das Badge (Hostinger-Partnerprogramm) liegt als Bilddatei auf dem eigenen Server, ohne Link und ohne Tracking. Ist es als Eigenwerbung/Vertrauenssiegel unbedenklich oder als Werbung zu kennzeichnen (§ 5a UWG, § 6 DDG)?
- [ ] Nutzungsbedingungen der Marke Hostinger für das Badge eingehalten (Größe, Abstand, Änderungsverbot)?
- [ ] Sollte später ein Empfehlungslink dazukommen: Kennzeichnung „Werbung“ und Anpassung der Datenschutzerklärung (Klick auf externen Link, ggf. Tracking durch Hostinger).

## 6. Inhalte und Wettbewerbsrecht

- [ ] **Studien-Welten:** Die Welten zeigen erfundene Unternehmen (Halmberg, Messingstuhl, Wittgenfeld Bau, geplant u. a. Haas & Sternfeld, Chromwerk, Jana Ahrens, TORQUEL, Praxis am Weiher, Gut Weidenstein; NP Labor entfällt seit 11. Oktober 2026). Sie sind als „Studie“ und „Demo“ gekennzeichnet. Reicht die Kennzeichnung? Markenrecherche (DPMAregister, EUIPO) macht Niklas selbst vor dem Livegang; Namen bleiben bis dahin. Ergebnis hier eintragen: ______
- [ ] **Demo-Daten:** Preise, Zeiten, Maße in den Welten sind erfunden und im Text als Demo bezeichnet (z. B. „Beispielpreise dieser Studie, nicht die Preise von NP Webdesign“). Ausreichend deutlich?
- [ ] **Preisangaben** auf `/leistungen` (Starter 999 €, Professional 2.500 €, Premium ab 5.000 €, jeweils „Endpreis gem. § 19 UStG“): Pflichtangaben nach PAngV, falls Verbraucher angesprochen werden; Zielgruppe ist überwiegend gewerblich.
- [ ] **Antwortzeit:** „Antwort innerhalb von 2 Werktagen“ ist eine verbindliche Zusage. Haftungs- oder Irreführungsrisiko? Eher „in der Regel“?
- [ ] **Werbeaussagen** („individuell, keine Standardvorlagen, keine Baukastensysteme“, „DSGVO-orientierte Umsetzung“, „schnelle Website“) belegbar und nicht irreführend (UWG)?
- [ ] **Branchenseite Bäckerei** (`/branchenloesungen/baeckerei`, neu geschrieben, mit Checkliste und drei FAQ): Aussagen wie „Ein Redaktionssystem gehört nicht zum Angebot“, „Bildrechte klären wir vorher“ und der Hinweis auf geprüfte Allergenangaben sachlich und rechtlich unbedenklich? Die drei anderen Branchenseiten sind wörtlich aus den vorhandenen Beispielkonzepten übernommen.
- [ ] **Werdegang** (Über mich, Text von Niklas): „gelernter Mechatroniker“, „Betriebs- und Wirtschaftsinformatik“, „hauptberuflich in der IT-Systemtechnik“, „bilde mich zum Technischen Betriebswirt weiter“, „höchstens zwei Projekte gleichzeitig“. Berufsbezeichnungen richtig verwendet? Die Fallstudie 00 (`/projekte/np-webdesign`) nennt Messwerte mit Methode und sagt offen, dass es noch kein Kundenprojekt gibt: Aussagen wie „ohne Cookies“ und „ohne Fremdanfragen“ sind belegbar (`tools/check-site.cjs`).
- [ ] **Porträtfoto (ruht):** „Über mich“ ist seit 13. November 2026 wieder auf der Startseite, aber ohne Bild (`SITE_FLAGS.portrait = false`). Das Porträt liegt in `assets-parked/ueber-mich/` und ist nicht im Build. Die Datenschutzerklärung nennt kein Porträt. Erst beim Einschalten klären: Rechte beim Fotografen/Urheber (falls nicht Selbstaufnahme), Datenschutzerklärung und Metadaten des Bildes prüfen.

## 7. Lizenzen Dritter

- [ ] Schriften (Archivo, IBM Plex Mono, Fraunces, Bodoni Moda, Barlow) stehen unter der SIL Open Font License. Lizenztexte liegen unter `public/fonts/LICENSE-*.txt`. Reicht die Beilage der Lizenztexte, und ist das Reduzieren der Schriften auf benutzte Zeichen (Subsetting) zulässig? Bei Fraunces/Bodoni ggf. Reserved Font Names prüfen.
- [ ] GSAP und Lenis (Animation, lokal ausgeliefert): Lizenzbedingungen für den gewerblichen Einsatz prüfen.
- [ ] Logo: Rechte liegen bei Niklas.

## 8. Barrierefreiheit

- [ ] Barrierefreiheitsstärkungsgesetz (BFSG): Gilt es für dieses Angebot (Kleinstunternehmen, keine Verbraucher-Dienstleistung per E-Commerce)? Ist eine Barrierefreiheitserklärung nötig?
- [ ] Stand: axe-core 0 Verstöße (WCAG 2.2 AA, drei Ansichten), Tastaturbedienung, „Ruhige Ansicht“, Bewegung reduzieren. Echte Screenreader-Tests (VoiceOver, NVDA) stehen noch aus.

## 9. Technische Schutzmaßnahmen (Art. 32 DSGVO)

In `public/.htaccess` hinterlegt (noch nicht auf dem Server getestet): HTTPS erzwungen, HSTS (6 Monate), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, `frame-ancestors 'none'`.
- [ ] Reichen diese Maßnahmen? Fehlt etwas Erwartbares?
- [ ] Zugangsdaten (SMTP-Passwort) liegen nur in `api/config.php` auf dem Server, nicht im Repository.

## 10. Offene Platzhalter und Entscheidungen vor dem Livegang

- [x] Speicherdauer Logfiles: bis zu 7 Tage (28. Dezember 2026).
- [x] Registersuche der Studiennamen am 28. Dezember 2026: sichtbare Namen unauffällig (Bericht in den Projektdateien).
- [x] Ergebnis der Prüfung vom 28. Dezember 2026 eingearbeitet, Datenschutzerklärung neu datiert.

## Fragen an den Prüfer (kurz)

1. Genügt Hostingers Data Processing Addendum samt Standardvertragsklauseln für ein Webhosting mit Unterauftragnehmern in den USA, oder braucht es zusätzliche Maßnahmen?
2. Trägt die Zählung auf dem Server ohne Einwilligung (Abschnitt 4)?
3. Kann die Zusage „innerhalb von 2 Werktagen“ so stehen bleiben?
4. Ist das Hostinger-Badge ohne Kennzeichnung zulässig?
5. Ist die Kennzeichnung der erfundenen Studien-Unternehmen ausreichend, um Verwechslungen zu vermeiden?

## Nachtrag Phase 2: Branchenseite Kanzlei und Steuerberatung (Welt 04)

- Die Seite `/branchenloesungen/kanzlei` spricht Rechtsanwälte und Steuerberater an. Für diese Berufe gelten berufsrechtliche Grenzen für Werbung. Bitte prüfen, ob Aussagen wie „Urteilsvermögen“, „Sorgfalt“ und „Mandate anbahnen“ in Text, Checkliste und FAQ unbedenklich sind.
- Die Studie Haas & Sternfeld ist fiktiv. Prüfen, ob der Name Verwechslungsgefahr mit einer bestehenden Kanzlei oder Steuerberatung birgt (Markenrecherche macht Niklas selbst vor dem Livegang, Namen bleiben vorerst).
- Beträge, Fristen und Gesetzesbezüge in der Studie sind Beispielwerte und ausdrücklich keine Rechtsauskunft; die Marginalie 1 sagt das. Bitte prüfen, ob der Hinweis ausreicht.

## Nachtrag Phase 2: Branchenseite Oldtimer-Werkstatt (Welt 05)

- Die Studie Chromwerk und das Beispielfahrzeug sind fiktiv; Fahrzeugdaten sind erfunden und nennen keinen Hersteller. Bitte prüfen, ob der Name Verwechslungsgefahr mit einem bestehenden Betrieb birgt (Markenrecherche macht Niklas selbst vor dem Livegang).
- Die Checkliste der Branchenseite nennt Fahrzeughalter-Zustimmung, unkenntlich gemachte Kennzeichen und Markenrechte an Emblemen. Bitte auf Vollständigkeit prüfen. Die Foto-Platzhalter schließen erkennbare Hersteller-Logos aus.

## Nachtrag Phase 2: Branchenseiten Beratung/Coaching (Welt 06) und Industrie (Welt 07)

- Welt 06 zeigt nur erfundene Haltungssätze einer fiktiven Beraterin, keine Kundenstimmen und keine Bewertungen. Bitte prüfen, ob die Kennzeichnung („Studie · erfundene Aussagen“) ausreicht. Die Texte der Branchenseite stammen unverändert aus Niklas’ Vorlage.
- Beratung und Coaching: Bitte prüfen, ob Aussagen zur Wirkung des Coachings (Selbsttest „Drei Fragen“) heilkundliche oder therapeutische Erwartungen wecken könnten. Der Selbsttest ist eine Demo, speichert nichts und trifft keine Aussage über Personen.
- Welt 07 (Industrie): Kennzahlen, Toleranzen und das Messprotokoll sind erfundene Beispielwerte und als solche gekennzeichnet. Bitte prüfen, ob die Kennzeichnung („Demo · Beispielwerte, erfundenes Teil“) genügt und ob die Aussagen der Branchenseite zu Zertifikaten und Normen unbedenklich sind (es werden keine genannt).
- Die Demo-Anfrage mit Dateiauswahl liest und überträgt keine Datei. Bei einer echten Umsetzung wäre der Upload von Zeichnungen (vertrauliche Unterlagen) in der Datenschutzerklärung zu beschreiben.
- Namen der Studien TORQUEL und Jana Ahrens: Markenrecherche macht Niklas selbst vor dem Livegang.

## Nachtrag Phase 2: Branchenseiten Physiotherapie (Welt 08) und Gastronomie/Hotel (Welt 09)

- Physiotherapie: Bitte prüfen, ob Behandlungsbeschreibungen („nach ärztlicher Verordnung“) und alle Aussagen der Branchenseite und der Checkliste mit dem Heilmittelwerbegesetz vereinbar sind. Die Studie macht keine Heilversprechen und nennt keine Erfolge.
- Die Terminbuchung der Studie ist eine Demo ohne Versand. Bei einer echten Umsetzung würde sie Gesundheitsdaten berühren (Art. 9 DSGVO): Rechtsgrundlage, Einwilligung und Datenschutzerklärung wären vorab zu klären. Die Branchenseite weist darauf hin.
- Gastronomie/Hotel: Beispielpreise sind als solche gekennzeichnet. Bitte prüfen, ob Preisangabenverordnung (Endpreise inklusive Umsatzsteuer, Hinweis auf Kurtaxe), Allergen- und Zusatzstoffkennzeichnung und die Hinweise auf der Branchenseite ausreichen.
- Fotos mit Personen (Hände bei der Behandlung, Gäste) nur mit schriftlicher Einwilligung; die Platzhalter beschreiben nur Motive ohne erkennbare Gesichter.
- Namen der Studien Praxis am Weiher und Gut Weidenstein: Markenrecherche macht Niklas selbst vor dem Livegang.
