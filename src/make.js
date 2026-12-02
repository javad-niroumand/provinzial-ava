/* Builds index.html (Provinzial, German) from base_v12.html.
   usage: node src/make.js            (run from the project folder) */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const rd = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
let h = fs.readFileSync(path.join(root, 'base_v12.html'), 'utf8').replace(/\r\n/g, '\n');

function sub(a, b, label) {
  if (!h.includes(a)) { console.error('MISSING (' + label + '): ' + a.slice(0, 80)); process.exit(1); }
  h = h.replace(a, () => b);
}
function subAll(a, b, label) {
  if (!h.includes(a)) { console.error('MISSING (' + label + '): ' + a.slice(0, 80)); process.exit(1); }
  h = h.split(a).join(b);
}
function between(start, end, repl, label) {
  const i = h.indexOf(start), j = h.indexOf(end, i);
  if (i < 0 || j < 0) { console.error('MISSING (' + label + ')'); process.exit(1); }
  h = h.slice(0, i) + repl + h.slice(j);
}
/* replace a whole top-level function by brace matching */
function replaceFn(name, code) {
  const i = h.indexOf('function ' + name + '(');
  if (i < 0) { console.error('MISSING fn ' + name); process.exit(1); }
  let k = h.indexOf('{', i), d = 0;
  for (; k < h.length; k++) { if (h[k] === '{') d++; else if (h[k] === '}') { d--; if (!d) break; } }
  h = h.slice(0, i) + code + h.slice(k + 1);
}

/* 1. endpoint: new Voice Gateway endpoint for flow "Provi Agent-To-Agent" */
sub('https://endpoint-trial.cognigy.ai/2f324835155e6badd2654ab8cf7952cc903b99682afedfb44febb73535607b96',
    'https://endpoint-trial.cognigy.ai/247b4b24416bbc5cc2186518f587170eb3118afa6e545a65dd5ed93abe94d31c', 'endpoint');

/* 2. scenes */
between('/* ─────────────────────────────────────────────\n   SCENE DEFINITIONS · AVA Umzug', 'function buildSeq(', rd('scenes_de.js') + '\n/* rows -> cumulative animation frames */\n', 'timing');
between('var scenes = [', '/* ─────────────────────────────────────────────\n   STATE', rd('scenelist_de.js') + '\n\n', 'scenes');
h = h.replace('/* rows -> cumulative animation frames */\n/* rows -> cumulative animation frames */', '/* rows -> cumulative animation frames */');

/* 3. contexts and card headers */
sub("    label: 'Insurance',", "    label: 'Versicherung',", 'ctx insurance');
sub("    label: 'Claim',", "    label: 'Schaden',", 'ctx claim');
sub('var returnTimer = null;', "contextMap.advisor = Object.assign({}, contextMap.claim, { label: 'Berater', color: '#f0faf5', border: '#34c759', text: '#0a5a28', iconBg: '#d1fae5', iconColor: '#059669' });\n\nvar returnTimer = null;", 'ctx advisor');
between('var ACT_HEAD = {', 'function setActHead(', `var ACT_HEAD = {
  insurance: { title: 'Versicherungen', sub: 'Verträge, Anpassungen und Angebote', icon: 'ti-shield-check', bg: '#007aff' },
  claim:     { title: 'Parkrempler',    sub: 'Kfz-Schaden · Wave Insurance',      icon: 'ti-car',          bg: '#ff9500' },
  advisor:   { title: 'Dein Berater',   sub: 'Persönlich vor Ort',                icon: 'ti-user-check',   bg: '#34c759' }
};
`, 'acthead');

/* 4. overlays */
sub("  else if (name === 'portal') showPortal(state);",
    "  else if (name === 'portal') showPortal(state);\n  else if (name === 'wa') showWhatsApp(state);\n  else if (name === 'check') showCheck(state);\n  else if (name === 'calc') showCalc(state);\n  else if (name === 'done') showDone(state);\n  else if (name === 'advisor') showAdvisor(state);\n  else if (name === 'mailc') showMailConf(state);\n  else if (name === 'claim') showClaim(state);\n  else if (name === 'kp') showKPortal(state);\n  else if (name === 'cal') showCal(state);", 'dispatch');
sub("  if (!(name === 'email' && state === 'notify')) hideMailBanner();",
    "  if (!(name === 'email' && state === 'notify')) hideMailBanner();\n  if (!(name === 'wa' && state === 'banner')) hideWaBanner();\n  if (!(name === 'mailc' && state === 'notify')) hideConfBanner();", 'banner hide');
replaceFn('showCarousel', `function showCarousel(focus) {
  stopCarousel();
  function li(t, ok) { return '<li class="' + (ok ? '' : 'off') + '"><i class="ti ' + (ok ? 'ti-check' : 'ti-x') + '"></i>' + t + '</li>'; }
  function card(o) {
    return '<div class="offer-card"><div class="v-offer' + (o.rec ? ' rec' : '') + '">' +
      '<div class="v-by"><span class="v-mono" style="background:' + o.color + '">' + o.name.charAt(0) + '</span>' + o.name +
      (o.rec ? '<span class="v-badge">Empfohlen</span>' : '') +
      '<span class="v-pr">' + o.price + ' €<small>pro Jahr</small></span></div>' +
      '<ul>' + o.rows.map(function (r) { return li(r[0], r[1]); }).join('') + '</ul></div></div>';
  }
  var cards =
    card({ name: 'Meridian', price: '436', color: '#8e8e93', rows: [['Feuer, Sturm, Rohrbruch', 1], ['Elementarschäden', 0], ['Gartenhaus', 0]] }) +
    card({ name: 'Sterling', price: '489', color: '#007aff', rec: 1, rows: [['Feuer, Sturm, Leitungswasser', 1], ['Starkregen, Rückstau, nasser Keller', 1], ['Gartenhaus inklusive', 1]] }) +
    card({ name: 'Halcyon', price: '516', color: '#ff9500', rows: [['Elementarschäden', 1], ['Extras, z. B. Photovoltaik', 1], ['Gartenhaus', 0]] });
  document.getElementById('overlayLayer').innerHTML =
    '<div class="carousel-overlay"><div class="carousel-box">' +
    '<div class="track-wrap" id="trackWrap"><div class="track" id="track">' + cards + '</div></div>' +
    '<div class="carousel-progress" style="display:none"><div class="carousel-progress-fill" id="cpFill"></div></div>' +
    '<div class="dots" id="dots"></div></div></div>';
  setupCarousel();
  if (focus != null) {
    stopCarousel();
    var tr = document.getElementById('track');
    tr.style.transition = 'none';
    tr.style.transform = 'translateX(-' + (focus * 100) + '%)';
    [].forEach.call(document.querySelectorAll('#dots .dot'), function (d, i) { d.className = 'dot' + (i === focus ? ' active' : ''); });
  }
}`);
/* new overlay functions go right before the preview helper script */
const lastScript = h.lastIndexOf('</script>');
h = h.slice(0, lastScript) + rd('overlays_de.js') + '\n' + h.slice(lastScript);
const lastStyle = h.lastIndexOf('</style>');
h = h.slice(0, lastStyle) + rd('extra_de.css') + '\n' + h.slice(lastStyle);

/* no hold music in this story: don't preload the file */
sub("  src: 'hold-jingle.m4a',", "  src: '',", 'jingle off');
sub('  enabled: true,\n  src', '  enabled: false,\n  src', 'jingle disabled');

/* 5. German UI text */
sub('<html lang="en">', '<html lang="de">', 'lang');
sub('>just now<', '>gerade eben<', 'ntm');
sub('>Personal AI assistant<', '>Persönliche KI-Assistentin<', 'ntit');
sub('>Hey Eugen, got a minute? 👋<', '>Hey Eugen, hast du kurz Zeit? 👋<', 'nbod');
sub('>Decline<', '>Ablehnen<', 'decline');
sub('>Accept<', '>Annehmen<', 'accept');
sub('>Connecting…<', '>Verbinde …<', 'cst');
sub('<div class="scene-caller-status">Connected</div>', '<div class="scene-caller-status">Verbunden</div>', 'scene status');
subAll('>Mute<', '>Stumm<', 'mute');
subAll('>End<', '>Beenden<', 'end');
subAll('>Speaker<', '>Lautspr.<', 'speaker');
sub('>Provider<', '>Anbieter<', 'provider');
sub("textContent = 'Connected';", "textContent = 'Verbunden';", 'js connected');
sub("textContent = 'Call ended';", "textContent = 'Anruf beendet';", 'js ended');
sub("textContent = 'Connecting…';", "textContent = 'Verbinde …';", 'js connecting');
subAll("muted ? 'Unmute' : 'Mute'", "muted ? 'Ton an' : 'Stumm'", 'js mute');
sub("s.logoLabel || 'Provider'", "s.logoLabel || 'Anbieter'", 'js provider');
sub("var nm = s.logoLabel || 'the agent';\n    exLb.textContent = pulse ? 'Done' : (speaker === 'partner' ? nm + ' is answering' : 'Asking ' + nm);",
    "var nm = s.logoLabel || 'dem Agenten';\n    exLb.textContent = pulse ? 'Erledigt' : (speaker === 'partner' ? nm + ' antwortet' : 'Frage an ' + nm);", 'exlabel');
sub("var D = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];", "var D = ['So.','Mo.','Di.','Mi.','Do.','Fr.','Sa.'];", 'days');
sub("var M = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];", "var M = ['Jan.','Feb.','März','Apr.','Mai','Juni','Juli','Aug.','Sep.','Okt.','Nov.','Dez.'];", 'months');
sub("D[now.getDay()] + ', ' + M[now.getMonth()] + ' ' + now.getDate()", "D[now.getDay()] + ', ' + now.getDate() + '. ' + M[now.getMonth()]", 'date order');

fs.writeFileSync(path.join(root, 'index.html'), h);

/* syntax check of every inline script */
let ok = true;
[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach(m => { try { new Function(m[1]); } catch (e) { ok = false; console.error('SYNTAX', e.message); } });
console.log('written index.html', h.length, 'bytes, syntax', ok ? 'ok' : 'FAILED');
