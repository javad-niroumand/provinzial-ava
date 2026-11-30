var scenes = [
  /* ── Szene 1 · AVA ruft an ───────────────── */
  {
    id: 1, label: "Szene 1 · Verträge", action: 'contracts', context: 'insurance',
    noPartnerAtAll: true,
    animatedSequence: buildSeq([
      { text: 'Verträge gefunden: Kfz, Krankenversicherung, Hausrat', src: 'Vertragsordner · freigegeben' },
      { text: 'Versicherer: Wave Insurance, Vitalis Health, Homeshield', src: 'Vertragsordner' },
      { text: 'Neue Adresse: Haus, 186 m² Wohnfläche', src: 'Kaufvertrag' },
      { text: 'Alte Wohnung: 94 m², Hausrat versichert mit 60.000 €', src: 'Vertragsordner' },
      { text: 'Gebäudeversicherung: keine vorhanden', src: 'Vertragsordner' }
    ])
  },

  /* ── Szene 2 · Versicherungen werden umgemeldet ─ */
  {
    id: 2, label: "Szene 2a · Stammdaten", action: 'masterdata', context: 'insurance',
    animatedSequence: buildSeq([
      { text: 'Adressänderung Wave Insurance (Kfz)', a2a: true, p: 'wave', src: 'Agent-to-Agent' },
      { text: 'Adressänderung Vitalis Health', a2a: true, p: 'vitalis', src: 'Agent-to-Agent' }
    ])
  },
  {
    id: 3, label: "Szene 2b · Hausrat", action: 'contents', context: 'insurance',
    animatedSequence: buildSeq([
      { text: 'Hausrat Homeshield: Wohnfläche 94 m² → 186 m²', a2a: true, p: 'homeshield', src: 'Agent-to-Agent' },
      { text: 'Hausrat Homeshield: Versicherungssumme 60.000 € → 120.000 €', a2a: true, p: 'homeshield', src: 'Agent-to-Agent · ca. 8 € mehr im Monat' }
    ])
  },
  {
    id: 31, label: "Szene 2b · Bestätigung per Mail", action: 'mail confirmation', context: 'insurance',
    noPartnerAtAll: true,
    animatedSequence: buildSeq([
      { text: 'Bestätigung von Homeshield im Postfach', src: 'E-Mail', workOverlay: 'mailc:notify', work: 2300, overlay: 'mailc:open', hold: TIMING.stay }
    ], { pre: [
      { text: 'Hausrat Homeshield: Versicherungssumme 60.000 € → 120.000 €', src: 'Agent-to-Agent', a2a: true }
    ] })
  },
  {
    id: 4, label: "Szene 2c · Gebäudeversicherung", action: 'offers', context: 'insurance',
    animatedSequence: buildSeq([
      { text: 'Gebäudeversicherung Meridian: 436 € / Jahr, Basisschutz', a2a: true, p: 'meridian', src: 'Agent-to-Agent' },
      { text: 'Gebäudeversicherung Sterling: 489 € / Jahr, mit Elementarschäden und Gartenhaus', a2a: true, p: 'sterling', src: 'Agent-to-Agent' },
      { text: 'Gebäudeversicherung Halcyon: 516 € / Jahr, mit Extras', a2a: true, p: 'halcyon', src: 'Agent-to-Agent' }
    ], { tail: [{ openCarousel: true, duration: TIMING.stay }] })
  },
  {
    id: 5, label: "Szene 2d · Weber und Segway", action: 'weber grill', context: 'insurance',
    animatedSequence: buildSeq([
      { text: 'Hausrat Homeshield: Weber-Grill und Segway-Mähroboter mitversichert', a2a: true, p: 'homeshield', src: 'Agent-to-Agent' },
      { text: 'Nebengebäude: Gartenhaus', src: 'Kaufvertrag' },
      { text: 'Hausrat Homeshield: Gartenhaus als Lagerort eingeschlossen', a2a: true, p: 'homeshield', src: 'Agent-to-Agent' }
    ], { tail: [{ openCarousel: true, focus: 1, duration: TIMING.stay }] })   // Angebote bleiben, Sterling im Fokus
  },

  /* ── Szene 3 · Der Parkrempler ───────────── */
  {
    id: 6, label: "Szene 3a · WhatsApp von Kristin", action: 'whatsapp', context: 'claim',
    noPartnerAtAll: true,
    animatedSequence: buildSeq([
      { text: 'Gebäudeversicherung Sterling: beauftragt', src: 'Agent-to-Agent · Sterling', work: 700, hold: 500 },
      { text: 'Neue Nachricht von Kristin', src: 'WhatsApp', workOverlay: 'wa:banner', work: 2600, overlay: 'wa:m1', hold: 2000 },
      { text: 'Kristin: Parkrempler beim Ausparken', src: 'WhatsApp', workOverlay: 'wa:m2', work: 2200, overlay: 'wa:m3', hold: 1800 },
      { text: '2 Fotos: Parkplatz und Delle', src: 'WhatsApp', work: 600, overlay: 'wa:photos', hold: TIMING.stay }
    ])
  },
  {
    id: 7, label: "Szene 3b · Kfz-Daten an Kristin", action: 'kfzdaten', context: 'claim',
    noPartnerAtAll: true,
    animatedSequence: buildSeq([
      { text: 'Kfz-Versicherung: Wave Insurance, Vers.-Nr. WI 4471 2190', src: 'Vertragsordner' },
      { text: 'Daten an Kristin gesendet', src: 'WhatsApp · über AVA', work: 900, overlay: 'wa:reply', hold: TIMING.stay }
    ], { pre: [
      { text: 'Neue Nachricht von Kristin', src: 'WhatsApp' },
      { text: 'Kristin: Parkrempler beim Ausparken', src: 'WhatsApp' },
      { text: '2 Fotos: Parkplatz und Delle', src: 'WhatsApp' }
    ] })
  },
  {
    id: 8, label: "Szene 3c · Schadenmeldung", action: 'schadenmeldung', context: 'claim',
    animatedSequence: buildSeq([
      { text: 'Schadenmeldung an Wave Insurance: Parkrempler, Fremdschaden', a2a: true, p: 'wave', src: 'Agent-to-Agent' },
      { text: 'Deckung geprüft: Kfz-Haftpflicht übernimmt den Fremdschaden', a2a: true, p: 'wave', src: 'Agent-to-Agent', hold: TIMING.stay }
    ], { pre: [
      { text: 'Daten an Kristin gesendet', src: 'WhatsApp · über AVA' }
    ] })
  },
  {
    id: 9, label: "Szene 3d · Fotos", action: 'fotos', context: 'claim',
    animatedSequence: buildSeq([
      { text: 'Fotos übermittelt: Parkplatz und Delle', a2a: true, p: 'wave', src: 'Agent-to-Agent', overlay: 'check:send', hold: 1200 },
      { text: 'Plausibilitätsprüfung: Ort, Zeit, Bildmerkmale', a2a: true, p: 'wave', src: 'Wave Insurance · Betrugserkennung', overlay: 'check:scan', hold: 1600 },
      { text: 'Keine Hinweise auf Manipulation', a2a: true, p: 'wave', src: 'Wave Insurance', overlay: 'check:ok', hold: TIMING.stay }
    ], { window: 2, pre: [
      { text: 'Schadenmeldung an Wave Insurance: Parkrempler, Fremdschaden', src: 'Agent-to-Agent', a2a: true },
      { text: 'Deckung geprüft: Kfz-Haftpflicht übernimmt den Fremdschaden', src: 'Agent-to-Agent', a2a: true }
    ] })
  },
  {
    id: 10, label: "Szene 3e · Kalkulation", action: 'kalkulation', context: 'claim',
    animatedSequence: buildSeq([
      { text: 'Kalkulation: rund 650 €, unter der Bagatellgrenze', a2a: true, p: 'wave', src: 'Wave Insurance · kein Gutachter nötig', overlay: 'calc:estimate', hold: 1400 },
      { text: 'Zweitprüfung durch zweiten Agenten: bestätigt', a2a: true, p: 'check', src: 'Agent-to-Agent', overlay: 'calc:second', hold: 1400 },
      { text: 'Zustimmung zur Schadenmeldung', src: 'Eugen', wait: true, status: 'wartet auf dich', overlay: 'calc:approve', hold: TIMING.stay }
    ], { window: 2, pre: [
      { text: 'Fotos übermittelt: Parkplatz und Delle', src: 'Agent-to-Agent', a2a: true },
      { text: 'Keine Hinweise auf Manipulation', src: 'Wave Insurance', a2a: true }
    ] })
  },
  {
    id: 11, label: "Szene 3f · Freigabe", action: 'freigabe', context: 'claim',
    animatedSequence: buildSeq([
      { text: 'Zustimmung erteilt', src: 'Eugen', work: 500, hold: 400 },
      { text: 'Wave Insurance: Schaden freigegeben', a2a: true, p: 'wave', src: 'Agent-to-Agent', overlay: 'done:case', hold: 1200 },
      { text: 'Link an den Halter: Werkstatt oder Auszahlung', src: 'Wave Insurance', hold: 900 },
      { text: 'Akte zum Vorfall im Kundenportal', src: 'Kundenportal', hold: TIMING.stay }
    ], { pre: [
      { text: 'Kalkulation: rund 650 €, unter der Bagatellgrenze', src: 'Wave Insurance', a2a: true },
      { text: 'Zweitprüfung durch zweiten Agenten: bestätigt', src: 'Agent-to-Agent', a2a: true }
    ] })
  },

  /* ── Szene 4 · Schluss ──────────────────── */
  {
    id: 12, label: "Szene 4 · Berater", action: 'berater', context: 'advisor',
    noPartnerAtAll: true, isLast: true,
    animatedSequence: buildSeq([
      { text: 'Berater vor Ort informiert: Herr Witzorek', src: 'Wave Insurance', overlay: 'advisor:card', hold: 800 }
    ], { pre: [
      { text: 'Wave Insurance: Schaden freigegeben', src: 'Agent-to-Agent', a2a: true },
      { text: 'Akte zum Vorfall im Kundenportal', src: 'Kundenportal' }
    ] })
  }
];
