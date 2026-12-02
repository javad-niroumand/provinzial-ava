
/* ═══ Provinzial overlays: WhatsApp, Fotoprüfung, Kalkulation, Freigabe, Berater ═══ */

/* WhatsApp banner (iOS style, slides in from the top) */
var waBannerTimer = null;
function showWaBanner() {
  var co = document.getElementById('co'); if (!co) return;
  var b = document.getElementById('waBanner');
  if (!b) {
    b = document.createElement('div'); b.id = 'waBanner';
    b.innerHTML = '<img class="wb-ico" src="wa-whatsapp-icon.webp" alt="">' +
      '<div class="mb-body"><div class="mb-top"><b>Kristin</b><span>jetzt</span></div>' +
      '<div class="mb-txt">' + WA_MSG[0] + '</div></div>';
    co.appendChild(b);
  }
  void b.offsetWidth;
  b.classList.add('show');
  playMailTone();
  clearTimeout(waBannerTimer);
  waBannerTimer = setTimeout(hideWaBanner, 4000);
}
function hideWaBanner() {
  clearTimeout(waBannerTimer);
  var b = document.getElementById('waBanner'); if (b) b.classList.remove('show');
}

/* the chat with Kristin (order as in the script: two messages, the photos, then the question) */
var WA_MSG = [
  'Mir ist beim Ausparken einer reingefahren.',
  'Okay. Ich ihm.',
  'Die fragen mich jetzt nach unserer Versicherung und der Nummer. Im Fahrzeugschein steht nichts. Weißt du die?'
];
var WA_POLICY = 'KH-2207-4471';
function showWhatsApp(state) {
  if (state === 'banner') { showWaBanner(); return; }
  hideWaBanner();
  var ITEMS = [
    { key: 'm1', html: '<div class="wa-b in">' + WA_MSG[0] + '<em>17:42</em></div>' },
    { key: 'm2', html: '<div class="wa-b in">' + WA_MSG[1] + '<em>17:42</em></div>' },
    { key: 'photos', html: '<div class="wa-b in wa-ph"><img src="img/parkplatz.jpg" alt=""><img src="img/delle.jpg" alt=""><em>17:43</em></div>' },
    { key: 'm3', html: '<div class="wa-b in">' + WA_MSG[2] + '<em>17:43</em></div>' },
    { key: 'reply', html: '<div class="wa-b out wa-ava"><span class="wa-via"><i class="ti ti-sparkles"></i>gesendet von AVA</span>' +
      '<b class="wa-ins">Wave Insurance</b><span class="wa-nr">Vers.-Nr. ' + WA_POLICY + '</span><em>17:43 ✓✓</em></div>' }
  ];
  var n = { m1: 1, m2: 2, photos: 3, m3: 4, reply: 5 }[state] || 1;
  var items = ITEMS.slice(0, n).map(function (it, i) {
    return i === n - 1 ? it.html.replace('class="wa-b ', 'class="wa-b pop ') : it.html;
  });
  document.getElementById('overlayLayer').innerHTML =
    '<div class="carousel-overlay"><div class="carousel-box wa-box">' +
    '<div class="wa-head"><i class="ti ti-chevron-left wa-back"></i><span class="wa-av">K</span><div><b>Kristin</b><small>online</small></div>' +
    '<span class="wa-acts"><i class="ti ti-video"></i><i class="ti ti-phone"></i></span></div>' +
    '<div class="wa-chat">' + items.join('') + '</div></div></div>';
}

/* photo check by the Wave Insurance agent (plausibility / fraud) */
function showCheck(state) {
  var scan = state === 'scan', ok = state === 'ok';
  function li(txt, st) {
    var ic = st === 'ok' ? 'ti-check' : (st === 'run' ? 'ti-loader-2' : 'ti-point');
    return '<div class="ck-li ' + st + '"><i class="ti ' + ic + '"></i><span>' + txt + '</span></div>';
  }
  sheet('Fotoprüfung · Wave Insurance',
    '<div class="ck-photos' + (scan ? ' scanning' : '') + (ok ? ' ok' : '') + '">' +
      '<div class="ck-ph"><img src="img/parkplatz.jpg" alt=""></div><div class="ck-ph"><img src="img/delle.jpg" alt=""></div>' +
      '<span class="ck-scan"></span></div>' +
    '<div class="ck-list">' +
      li('Fotos übermittelt', 'ok') +
      li('Ort und Zeit plausibel', ok ? 'ok' : (scan ? 'run' : 'todo')) +
      li('Keine Hinweise auf Bildmanipulation', ok ? 'ok' : (scan ? 'run' : 'todo')) +
    '</div>');
}

/* estimate, cross-check by a second agent, and Eugen's approval */
function showCalc(state) {
  var second = state === 'second' || state === 'approve', approve = state === 'approve';
  sheet('Kalkulation',
    '<div class="cl-top"><div class="cl-amt">≈ 650 €<small>vorläufig, anhand der Fotos</small></div>' +
      '<span class="cl-chip"><i class="ti ti-circle-check"></i>unter Bagatellgrenze · kein Gutachter</span></div>' +
    '<div class="ck-list">' +
      '<div class="ck-li ok"><i class="ti ti-check"></i><span>Agent Wave Insurance: 650 €</span></div>' +
      '<div class="ck-li ' + (second ? 'ok' : 'run') + '"><i class="ti ' + (second ? 'ti-check' : 'ti-loader-2') + '"></i><span>Zweiter Agent: ' + (second ? 'gegengeprüft, bestätigt' : 'prüft gegen …') + '</span></div>' +
    '</div>' +
    (approve ? '<div class="cl-ask"><b>Zustimmen und Meldung abschließen?</b><div class="cl-btns"><span class="cl-btn sec">Später</span><span class="cl-btn">Zustimmen</span></div></div>' : ''));
}

/* the claim is approved */
function showDone() {
  function row(bg, icon, title, sub, tag) {
    return '<div class="v-li"><div class="v-tile" style="background:' + bg + '"><i class="ti ' + icon + '"></i></div>' +
      '<div class="v-li-body"><b>' + title + '</b><small>' + sub + '</small></div><span class="v-tag g">' + tag + '</span></div>';
  }
  document.getElementById('overlayLayer').innerHTML = '<div class="carousel-overlay"><div class="carousel-box v-sum">' +
    '<div class="v-sum-head"><span class="v-sum-ring"><i class="ti ti-check"></i></span>' +
    '<div><b>Schaden freigegeben</b><small>Wave Insurance · Schaden-Nr. WI-S 26-08814</small></div></div>' +
    '<div class="v-group">' +
      row('#ff9500', 'ti-link', 'Halter des anderen Autos', 'Link: Werkstatt oder Auszahlung', 'gesendet') +
      row('#007aff', 'ti-folder', 'Kundenportal', 'Fotos, Kalkulation, Freigabe', 'abgelegt') +
      row('#34c759', 'ti-brand-whatsapp', 'Kristin', 'Versicherungsdaten erhalten', 'erledigt') +
    '</div></div></div>';
  sphereColorMode = 'success';
}

/* the local advisor (mock 16) */
function showAdvisor() {
  sphereColorMode = 'default';
  function act(icon, label) { return '<div class="adv-act"><i class="ti ' + icon + '"></i><span>' + label + '</span></div>'; }
  document.getElementById('overlayLayer').innerHTML = '<div class="carousel-overlay"><div class="carousel-box adv-box">' +
    '<div class="adv-head"><img src="img/witzorek.jpg" alt=""><div><b>Herr Witzorek</b>' +
      '<small>Dein Berater vor Ort · Wave Insurance</small>' +
      '<span class="adv-chip"><i class="ti ti-circle-check"></i>kennt deinen Vorgang</span></div></div>' +
    '<div class="adv-acts">' + act('ti-phone', 'Anrufen') + act('ti-calendar-event', 'Termin') + act('ti-message', 'Nachricht') + '</div>' +
    '</div></div>';
}

/* ═══ Parkrempler: one card, eight steps, AVA talks to the Wave Insurance agent (mocks 04–14) ═══ */
var CLAIM_STEPS = ['Meldung', 'Deckung', 'Haftung', 'Fotos', 'Prüfung', 'Kalkulation', 'Zustimmung', 'Freigabe'];
var CLAIM_AGENTS = {
  wave:  { label: 'Wave Insurance', html: '<span class="cl-logo wave">W</span>' },
  check: { label: 'Kontroll-Agent', html: '<span class="cl-logo check"><i class="ti ti-user-shield"></i></span>' }
};
var CLAIM = {
  meldung:    { n: 1, icon: 'ti-send', title: 'Schaden gemeldet', sub: 'im Auftrag von Eugen' },
  deckung:    { n: 2, icon: 'ti-shield-check', title: 'Vollkasko und Haftpflicht', sub: 'Deckung bestätigt' },
  haftung:    { n: 3, icon: 'ti-scale', title: 'Haftung', big: '100 %', sub: 'das andere Auto stand' },
  fotos:      { n: 4, photos: 'up', title: '2 Fotos von Kristin übertragen' },
  pruefung:   { n: 5, photos: 'scan', title: 'Betrugsprüfung', sub: 'unauffällig' },
  kalk:       { n: 6, icon: 'ti-calculator', title: 'Kalkulation', big: '650 €', sub: 'vorläufig, aus den Fotos' },
  kontroll:   { n: 6, agent: 'check', icon: 'ti-user-shield', title: 'Kontroll-Agent', sub: 'unter Bagatellgrenze, kein Gutachter' },
  zustimmung: { n: 7, icon: 'ti-microphone', tile: 'warn', title: 'Deine Zustimmung', big: '650 €', sub: 'Antwort per Sprache', subCls: 'warn', orb: 'warning' },
  zugestimmt: { n: 7, icon: 'ti-check', tile: 'ok', title: 'Zugestimmt', sub: 'von Eugen' },
  freigabe:   { n: 8, icon: 'ti-circle-check', tile: 'ok', title: 'Freigegeben', big: '650 €', limit: [650, 2000], orb: 'success' },
  link:       { n: 8, icon: 'ti-link', title: 'Link an Geschädigten', sub: 'Werkstatt oder Auszahlung' }
};
function showClaim(state) {
  var c = CLAIM[state]; if (!c) return;
  var agent = CLAIM_AGENTS[c.agent || 'wave'];
  sphereColorMode = c.orb || 'default';
  if (c.orb === 'success') setOrb('success', 2400); else if (c.orb) setOrb('idle'); else setOrb('work');   /* idle lets the warning colour show */

  var bars = CLAIM_STEPS.map(function (s, i) {
    return '<i class="' + (i < c.n - 1 ? 'done' : (i === c.n - 1 ? 'cur' : '')) + '"></i>';
  }).join('');
  var body;
  if (c.photos) {
    var ph = function (src) {
      return '<div class="cl-ph"><img src="' + src + '" alt="">' +
        (c.photos === 'up' ? '<span class="cl-up"><i></i></span>' : '<span class="cl-beam"></span><span class="cl-ok"><i class="ti ti-check"></i></span>') + '</div>';
    };
    body = '<div class="cl-phs' + (c.photos === 'scan' ? ' scan' : '') + '">' + ph('img/parkplatz.jpg') + ph('img/delle.jpg') + '</div>';
  } else {
    body = '<span class="cl-tile ' + (c.tile || '') + '"><i class="ti ' + c.icon + '"></i></span>';
  }
  body += '<b class="cl-title">' + c.title + '</b>';
  if (c.big) body += '<span class="cl-big">' + c.big + '</span>';
  if (c.sub) body += '<span class="cl-sub ' + (c.subCls || '') + '">' + c.sub + '</span>';
  if (c.limit) {
    body += '<span class="cl-limit"><i style="width:' + Math.round(c.limit[0] / c.limit[1] * 100) + '%"></i></span>' +
      '<span class="cl-limit-l">autonomes Limit ' + c.limit[1].toLocaleString('de-DE') + ' €</span>';
  }
  var inner =
    '<div class="cl-head"><span class="cl-case"><i class="ti ti-car-crash"></i>Parkrempler</span>' +
      '<span class="cl-count">' + c.n + ' / ' + CLAIM_STEPS.length + ' · ' + CLAIM_STEPS[c.n - 1] + '</span></div>' +
    '<div class="cl-bars">' + bars + '</div>' +
    '<div class="cl-a2a"><div class="cl-side"><span class="cl-ava"></span><small>AVA</small></div>' +
      '<div class="cl-wire"><i></i></div>' +
      '<div class="cl-side r">' + agent.html + '<small>' + agent.label + '</small></div></div>' +
    '<div class="cl-panel" data-k="' + state + '">' + body + '</div>';
  var box = document.querySelector('#overlayLayer .claim-box');
  if (box) box.innerHTML = inner;
  else document.getElementById('overlayLayer').innerHTML = '<div class="carousel-overlay"><div class="carousel-box claim-box">' + inner + '</div></div>';
}

/* customer portal of Wave Insurance (mock 15) */
function showKPortal() {
  sphereColorMode = 'success';
  setOrb('idle');
  function row(icon, title, sub, tag) {
    return '<div class="kp-row"><i class="ti ' + icon + '"></i><div><b>' + title + '</b><small>' + sub + '</small></div>' +
      (tag ? '<span class="kp-tag">' + tag + '</span>' : '') + '</div>';
  }
  document.getElementById('overlayLayer').innerHTML = '<div class="carousel-overlay"><div class="carousel-box kp-box">' +
    '<div class="kp-url"><i class="ti ti-lock"></i>kundenportal.wave-insurance.example</div>' +
    '<div class="kp-head"><span class="cl-logo wave sq">W</span><div><b>Wave Insurance</b><small>Kundenportal · Eugen Ensinger</small></div></div>' +
    row('ti-folder', 'Schadenakte Parkrempler', 'Kfz-Haftpflicht · heute, 17:44', 'Freigegeben') +
    row('ti-receipt-euro', '650 € an den Geschädigten', 'Werkstatt oder Auszahlung') +
    row('ti-photo', 'Fotos und Meldung', 'von AVA übermittelt') +
    '</div></div>';
}

/* family calendar: workshop appointment proposed (mock 17) and entered (mock 18) */
function calDate() {
  var d = new Date(); d.setDate(d.getDate() + 6);           // about a week out, on a weekday
  if (d.getDay() === 6) d.setDate(d.getDate() + 2);
  if (d.getDay() === 0) d.setDate(d.getDate() + 1);
  return { wd: ['SO', 'MO', 'DI', 'MI', 'DO', 'FR', 'SA'][d.getDay()], day: d.getDate(),
           mon: ['JAN', 'FEB', 'MÄR', 'APR', 'MAI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEZ'][d.getMonth()] };
}
function showCal(state) {
  var ok = state === 'ok', d = calDate();
  sphereColorMode = ok ? 'success' : 'warning';
  if (ok) setOrb('success', 2400);
  document.getElementById('overlayLayer').innerHTML = '<div class="carousel-overlay"><div class="carousel-box cal-box">' +
    '<div class="cal-head"><i class="ti ti-calendar-event"></i><div><b>Familienkalender</b><small>Eugen &amp; Kristin</small></div></div>' +
    '<div class="cal-ev"><div class="cal-date"><small>' + d.wd + '</small><b>' + d.day + '</b><small>' + d.mon + '</small></div>' +
      '<div><b>Delle ausbessern</b><small>Karosserie Lindner · Partnerwerkstatt</small>' +
      '<small class="cal-time"><i class="ti ti-clock"></i>08:30 Uhr · ca. 1 Tag</small></div></div>' +
    (ok ? '<div class="cal-note ok"><i class="ti ti-circle-check"></i>Im Familienkalender eingetragen</div>'
        : '<div class="cal-note"><i class="ti ti-microphone"></i>Vorschlag von AVA · wartet auf dein OK</div>') +
    '</div></div>';
}

/* contents cover raised: confirmation mail from Homeshield */
var confBannerTimer = null;
function showConfBanner() {
  var co = document.getElementById('co'); if (!co) return;
  var b = document.getElementById('confBanner');
  if (!b) {
    b = document.createElement('div'); b.id = 'confBanner';
    b.innerHTML = '<div class="mb-ico"><i class="ti ti-mail"></i></div>' +
      '<div class="mb-body"><div class="mb-top"><b>Homeshield</b><span>jetzt</span></div>' +
      '<div class="mb-sub">Bestätigung Ihrer Vertragsänderung</div>' +
      '<div class="mb-txt">Hausrat: neue Versicherungssumme 120.000 €</div></div>';
    co.appendChild(b);
  }
  void b.offsetWidth;
  b.classList.add('show');
  playMailTone();
  clearTimeout(confBannerTimer);
  confBannerTimer = setTimeout(hideConfBanner, 3800);
}
function hideConfBanner() {
  clearTimeout(confBannerTimer);
  var b = document.getElementById('confBanner'); if (b) b.classList.remove('show');
}
function showMailConf(state) {
  if (state === 'notify') { showConfBanner(); return; }
  hideConfBanner();
  function row(k, v) { return '<div class="mc-row"><span>' + k + '</span><b>' + v + '</b></div>'; }
  sheet('Mail',
    '<div class="mail-card">' +
    '<div class="mail-head"><div class="mail-ico"><i class="ti ti-mail"></i></div>' +
    '<div><div class="mail-from">Homeshield</div><div class="mail-subj">Bestätigung Ihrer Vertragsänderung</div></div></div>' +
    '<div class="mc-list">' +
      row('Versicherungssumme', '120.000 € <s>60.000 €</s>') +
      row('Wohnfläche', '186 m²') +
      row('Beitrag', '+ ca. 8 € / Monat') +
    '</div>' +
    '<div class="mail-check ok"><i class="ti ti-shield-check"></i><span>Änderung bestätigt, gilt ab sofort</span></div>' +
    '</div>');
}
