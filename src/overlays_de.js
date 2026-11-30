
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

/* the chat with Kristin */
var WA_MSG = [
  'Mir ist beim Ausparken einer reingefahren.',
  'Okay. Ich ihm. Nur eine kleine Delle.',
  'Die fragen mich jetzt nach unserer Versicherung und der Nummer. Im Fahrzeugschein steht nichts. Weißt du die?'
];
function showWhatsApp(state) {
  if (state === 'banner') { showWaBanner(); return; }
  hideWaBanner();
  var n = { m1: 1, m2: 2, m3: 3, photos: 3, reply: 3 }[state] || 1;
  var items = [];
  for (var i = 0; i < n; i++) items.push('<div class="wa-b in' + (i === n - 1 && state === 'm' + n ? ' pop' : '') + '">' + WA_MSG[i] + '<em>14:0' + (2 + i) + '</em></div>');
  if (state === 'photos' || state === 'reply') {
    items.push('<div class="wa-b in wa-ph' + (state === 'photos' ? ' pop' : '') + '"><img src="img/parkplatz.jpg" alt=""><img src="img/delle.jpg" alt=""><em>14:05</em></div>');
  }
  if (state === 'reply') {
    items.push('<div class="wa-b out pop"><span class="wa-via"><i class="ti ti-sparkles"></i> über AVA</span>' +
      'Wir sind bei <b>Wave Insurance</b>, Versicherungsnummer <b>WI 4471 2190</b>. Den Schaden melde ich gleich direkt. 👍<em>14:06 ✓✓</em></div>');
  }
  document.getElementById('overlayLayer').innerHTML =
    '<div class="carousel-overlay"><div class="carousel-box wa-box">' +
    '<div class="wa-head"><span class="wa-av">K</span><div><b>Kristin</b><small>online</small></div><img src="wa-whatsapp-icon.webp" alt=""></div>' +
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

/* the local advisor */
function showAdvisor() {
  document.getElementById('overlayLayer').innerHTML = '<div class="carousel-overlay"><div class="carousel-box adv-box">' +
    '<div class="adv-head"><img src="img/witzorek.jpg" alt=""><div><b>Herr Witzorek</b><small>Dein Berater vor Ort</small></div>' +
      '<span class="v-tag g">weiß Bescheid</span></div>' +
    '<div class="adv-note"><i class="ti ti-folder-check"></i><span>Die Akte zum Parkrempler liegt ihm vor. Wenn es doch Probleme gibt, übernimmt er persönlich.</span></div>' +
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
