# Archivio Dylan Dog

Piccola app per telefono per tenere l'elenco degli albi della propria collezione
e controllare in edicola se un numero ce l'hai già.

- **Tutto sul telefono**: la collezione è salvata nella memoria del browser (IndexedDB).
  Nessun account, nessun server, nessun dato inviato online.
- **Funziona offline** dopo la prima apertura (service worker).
- **Copia di sicurezza**: dalla scheda «Altro» si salva un file `.json` nei Download
  e lo si può ripristinare su un altro telefono.

## Installazione su Android
1. Apri l'indirizzo dell'app in Chrome.
2. Menu ⋮ → «Aggiungi a schermata Home» (o «Installa app»).
3. Da quel momento si apre dall'icona, anche senza internet.

## File
- `index.html` — l'app (HTML, CSS e JavaScript in un solo file)
- `sw.js` — funzionamento offline
- `manifest.json`, `icon-*.png` — installazione sulla schermata Home

Per pubblicare un aggiornamento: modifica i file e cambia `CACHE` in `sw.js` (es. `archivio-dd-v2`).
