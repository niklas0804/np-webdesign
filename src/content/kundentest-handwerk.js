/**
 * Kunden-Test, zweiter Fall „Handwerk“: alle Texte und Zahlen der Simulation (Storyboard docs/storyboard-kunden-test-handwerk.md, freigegeben am 28. Dezember 2026).
 * Der Betrieb ist erfunden und trägt bewusst keinen Namen. Telefonnummern sind erkennbar ausgedacht, Zeiten stehen nur in der Simulation.
 * Die Zahlen (Taps, Scrollen) beschreiben nur diese beiden Demo-Fassungen; kundentest.js zählt im Ablauf genau bis zu diesen Werten.
 */
export const HANDWERK = {
  betrieb: 'Heizung & Sanitär · Studie',
  sim: 'Simulation · Heizung & Sanitär · Studie',
  titel: ['Gleicher Heizungsbauer.', 'Ein Kunde mit kalter Heizung.'],
  sub: 'Samstag, 18:40. Notdienst anrufen. Wie lange dauert das?',
  beschreibung: 'Simulierter Ablauf mit einem erfundenen Betrieb für Heizung und Sanitär. Samstagabend, die Heizung ist kalt. Auf der Baukasten-Seite sind es fünf Taps und viermal Scrollen, bis der Kunde die Notdienstnummer klein am Seitenende findet. Bei der Maßarbeit ist es ein Tipp auf „Notdienst anrufen“.',
  hinweis: 'Demo · simulierter Ablauf mit einem erfundenen Betrieb (Heizung & Sanitär · Studie)',
  zahlen: { baseTaps: 5, baseScroll: 4, massTaps: 1, massScroll: 0 },
  schluss: 'Wer bei kalter Heizung sucht, ruft den an, bei dem die Nummer sofort da ist.',
  schlussHinweis: 'Alle Zahlen beschreiben nur diese beiden Demo-Fassungen.',
  baukasten: {
    label: 'Nummer erst nach fünf Schritten.',
    logo: 'Heizung & Sanitär Muster',
    start: { titel: 'Willkommen bei Ihrem Meisterbetrieb', text: 'Wir freuen uns, Sie auf unserer Website begrüßen zu dürfen.', kacheln: ['Bad', 'Heizung', 'Solar', 'Wartung'] },
    cookie: { text: 'Wir verwenden Cookies, um Ihnen das beste Erlebnis zu bieten.', ja: 'Alle akzeptieren', mehr: 'Einstellungen' },
    menue: ['Startseite', 'Über uns', 'Leistungen', 'Service', 'Aktuelles', 'Kontakt'],
    service: { titel: 'Service', text: 'Unser Service für Sie im Überblick.', punkte: ['Wartungsvertrag', 'Ersatzteile', 'Notfall', 'Downloads'] },
    notfall: {
      titel: 'Notfall', text: 'Im Notfall sind wir gerne für Sie da. Bitte beachten Sie die folgenden Hinweise.',
      hinweise: ['Prüfen Sie zuerst, ob Ihr Gerät eingeschaltet ist.', 'Halten Sie Ihre Kundennummer bereit.', 'Beschreiben Sie die Störung möglichst genau.'],
      formTitel: 'Störung melden', felder: ['Name', 'Kundennummer', 'E-Mail', 'Beschreibung'], senden: 'Absenden',
      kontaktTitel: 'Kontakt', buero: 'Büro: Mo–Fr 8–16 Uhr', tel: 'Telefon 01234 567890', notdienst: 'Notdienstnummer: 01234 000000',
      fuss: ['Impressum', 'Datenschutz', 'AGB', 'Cookie-Einstellungen'],
    },
  },
  massarbeit: {
    label: 'Ein Tipp. Ein Anruf.',
    titel: 'Heizung kalt? Wir sind da.',
    text: 'Notdienst auch am Wochenende, Rückmeldung in Minuten.',
    klein: 'Simulation, keine echten Zeiten.',
    knopf: 'Notdienst anrufen',
  },
};
