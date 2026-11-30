# AVA · Provinzial call simulation

Phone-style page for the Cognigy flow "Provi Agent-To-Agent" (project 6a8eddff7a5e52a63e042922).
The page calls the Voice Gateway endpoint "Provinzial AVA VG" and reacts to the flow's sendMetadata signals:
contracts, masterdata, contents, offers, Weber grill, whatsapp, kfzdaten, schadenmeldung, fotos, kalkulation, freigabe, berater.

Build: `node src/make.js` turns `base_v12.html` plus `src/*` into `index.html`.
Preview without a call: open `index.html?preview`.
