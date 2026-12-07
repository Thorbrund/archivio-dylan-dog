# Archivio Dylan Dog

Piccola app per telefono per tenere l'elenco degli albi della propria collezione
e controllare in edicola se un numero ce l'hai già.

- **Tutto sul telefono**: la collezione è salvata nella memoria del browser (IndexedDB).
  Nessun account, nessun server, nessun dato inviato online.
- **Funziona offline** dopo la prima apertura (service worker).
- **Inquadra un albo** (tutto sul telefono, senza internet, con Tesseract.js in `vendor/`):
  - **Dorso**: legge la scritta «DYLAN DOG 174» del dorso, verticale od orizzontale (pulsante «Ruota riquadro»),
    anche capovolta. Isola le lettere gialle, trova «DOG» e rilegge con sole cifre il pezzo dopo;
    se più avanti legge anche il titolo giusto, la lettura è confermata. Se il numero tocca il bordo del
    riquadro la lettura viene scartata (eviterebbe di leggere 17 al posto di 174).
  - **Numero in copertina**: legge le cifre nel riquadro; scarta anni (4 cifre) e numeri oltre l'ultima uscita.
  - Dopo la lettura chiede conferma: Aggiungi / Togli, con − e + per correggere. «Leggi adesso» prova
    tutti i modi sullo stesso istante e, se trova più numeri, fa scegliere.
  - Aprendo l'app con `#debug` in fondo all'indirizzo, la console mostra cosa legge il lettore.
- **Titoli automatici**: `titoli.json` contiene numero e titolo di ogni albo (serie regolare fino al n. 484,
  Speciale, Color Fest, Almanacco della Paura, Gigante, Maxi, Old Boy). Quando si aggiunge un albo il titolo
  viene salvato da solo. Per le uscite nuove si possono aggiungere titoli a mano dalla scheda «Altro».
- **Ricerca** per numero o titolo, anche tra gli albi che mancano.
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
- `vendor/` — lettore di testo offline [Tesseract.js](https://github.com/naptha/tesseract.js) 7 e dati della lingua (licenza Apache 2.0, vedi i file LICENSE)

Per pubblicare un aggiornamento: modifica i file e cambia `CACHE` in `sw.js` (es. `archivio-dd-v3`).

## Fonti
I titoli in `titoli.json` sono tratti dalle pagine «Albi di Dylan Dog» e «Albi fuori serie di Dylan Dog»
di Wikipedia in italiano (dicembre 2026), licenza [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
Negli albi con più storie i titoli sono uniti da « / ». Per aggiornarli: cambia `titoli.json` e la versione `CACHE` in `sw.js`.
