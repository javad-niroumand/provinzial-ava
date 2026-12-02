/* ─────────────────────────────────────────────
   SCENE DEFINITIONS · AVA Provinzial
   Actions = the sendMetadata payloads of flow
   "Provi Agent-To-Agent" (405c716b-bb2d-49e2-a1ee-c4dd1e8dc621).
   Tune all timings (ms) in TIMING.
───────────────────────────────────────────── */
var TIMING = {
  row: 1000,          // a normal row: working -> done
  rowHold: 900,       // pause after a row is done
  a2aStep: 1300,      // one leg of an agent-to-agent exchange
  search: 2500,
  failHold: 1600,
  stay: 600000,       // last frame of a scene stays until the next signal
  summaryHold: 9000,
  afterSummary: 60000,   // safety: back to the home screen if the call end is never signalled
  claim: 2700            // one screen of the Parkrempler card, while AVA speaks
};

/* frames for the one-card scenes (Parkrempler, portal, calendar):
   [[overlay, ms], …]; the last screen stays until the next signal */
function cardSeq(list) {
  return list.map(function (f, i) {
    return { steps: [], noPartner: true, overlay: f[0], duration: i === list.length - 1 ? TIMING.stay : (f[1] || TIMING.claim) };
  });
}
var STEP_WINDOW = 9;   // how many rows stay visible in the data room

var PARTNERS = {
  wave:       { logo: 'W', logoColor: '#0a66c2', logoLabel: 'Wave Insurance' },
  check:      { logo: 'P', logoColor: '#5856d6', logoLabel: 'Prüf-Agent' },
  vitalis:    { logo: 'V', logoColor: '#0a84ff', logoLabel: 'Vitalis Health' },
  homeshield: { logo: 'H', logoColor: '#0f6e56', logoLabel: 'Homeshield' },
  meridian:   { logo: 'M', logoColor: '#5b6b8c', logoLabel: 'Meridian' },
  sterling:   { logo: 'S', logoColor: '#0f6e56', logoLabel: 'Sterling' },
  halcyon:    { logo: 'H', logoColor: '#f0a830', logoLabel: 'Halcyon' }
};
