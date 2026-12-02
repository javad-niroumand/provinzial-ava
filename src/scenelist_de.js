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
      { text: 'Kristin: Parkrempler beim Ausparken', src: 'WhatsApp', workOverlay: 'wa:m2', work: 2200, overlay: 'wa:photos', hold: 1800 },
      { text: 'Kristin fragt nach Versicherung und Nummer', src: 'WhatsApp', work: 600, overlay: 'wa:m3', hold: TIMING.stay }
    ])
  },
  {
    id: 7, label: "Szene 3b · Kfz-Daten an Kristin", action: 'kfzdaten', context: 'claim',
    noPartnerAtAll: true,
    animatedSequence: buildSeq([
      { text: 'Kfz-Versicherung: Wave Insurance, Vers.-Nr. KH-2207-4471', src: 'Vertragsordner' },
      { text: 'Daten an Kristin gesendet', src: 'WhatsApp · gesendet von AVA', work: 900, overlay: 'wa:reply', hold: TIMING.stay }
    ], { pre: [
      { text: 'Neue Nachricht von Kristin', src: 'WhatsApp' },
      { text: 'Kristin: Parkrempler beim Ausparken', src: 'WhatsApp' },
      { text: 'Kristin fragt nach Versicherung und Nummer', src: 'WhatsApp' }
    ] })
  },

  /* ab hier Agent to Agent: eine Karte „Parkrempler“ mit acht Schritten */
  {
    id: 8, label: "Szene 3c · Meldung, Deckung, Haftung", action: 'schadenmeldung', context: 'claim',
    noPartnerAtAll: true,
    animatedSequence: cardSeq([['claim:meldung'], ['claim:deckung'], ['claim:haftung']])
  },
  {
    id: 9, label: "Szene 3d · Fotos und Betrugsprüfung", action: 'fotos', context: 'claim',
    noPartnerAtAll: true,
    animatedSequence: cardSeq([['claim:fotos', 3000], ['claim:pruefung']])
  },
  {
    id: 10, label: "Szene 3e · Kalkulation und Zustimmung", action: 'kalkulation', context: 'claim',
    noPartnerAtAll: true,
    animatedSequence: cardSeq([['claim:kalk', 4200], ['claim:kontroll', 5200], ['claim:zustimmung']])
  },
  {
    id: 11, label: "Szene 3f · Freigabe und Kundenportal", action: 'freigabe', context: 'claim',
    noPartnerAtAll: true,
    animatedSequence: cardSeq([['claim:zugestimmt', 1800], ['claim:freigabe', 3600], ['claim:link', 3600], ['kp:portal']])
  },
  {
    id: 13, label: "Szene 3g · Werkstatttermin (Vorschlag)", action: 'termin', context: 'claim',
    noPartnerAtAll: true,
    animatedSequence: cardSeq([['cal:proposal']])
  },
  {
    id: 14, label: "Szene 3h · Werkstatttermin (eingetragen)", action: 'termin confirmed', context: 'claim',
    noPartnerAtAll: true,
    animatedSequence: cardSeq([['cal:ok']])
  },

  /* ── Szene 4 · Schluss ──────────────────── */
  {
    id: 12, label: "Szene 4 · Berater", action: 'berater', context: 'advisor',
    noPartnerAtAll: true, isLast: true,
    /* short frame: the card stays, and the call ends TIMING.afterSummary later if no hang-up comes */
    animatedSequence: [{ steps: [], noPartner: true, overlay: 'advisor:card', duration: 800 }]
  }
];
