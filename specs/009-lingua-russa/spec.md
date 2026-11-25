# 009 - Russo come sesta lingua di spiegazione

**Stato**: proposto · **Data**: 2026-11-25
**Ambito**: il russo (`ru`, locale `ru-RU`) come sesta lingua in cui il corso spiega il tedesco:
interfaccia, 37 file di nakładka in `data/i18n/ru/` (corso A1-C2, PFL, moduli), blocchi
contrastivi e falsi amici scritti per un russofono, adattamenti del motore al cirillico.
**Fuori ambito**: nuovo audio (le registrazioni dipendono solo da `data/core/`), input in
cirillico, upstream verso `versione-statica`, revisione madrelingua (arriva dopo, D4).

Decisioni dell'utente prese prima del piano e non riaperte qui:

- D1: tutto su `main`, `ru` invisibile nel selettore fino all'ultimo task, gate attivi su `ru` da subito.
- D2: il percorso PFL in russo è incluso.
- D3: nel selettore la bandiera 🇷🇺.
- D4: stage `human` B2-C2 (e PFL) in russo chiuso con `REVISORE: in attesa`.
- D5: le modifiche di supporto restano nel fork.
- D6: primo task di tipo contratto, le liste di lingue in un modulo solo.

## Requisiti

- R1: `assets/js/i18n.js` dichiara `ru` in `LANGS` (bandiera 🇷🇺, endonimo `Русский`) e in `LOCALE` (`ru-RU`) dalla fase 1.
- R2: una lingua con `hidden: true` non compare nel selettore del menu né nella schermata di benvenuto e non viene scelta da `I18n.pickLang` per un browser in russo; un profilo salvato con `settings.lang = "ru"` la carica comunque (via di sviluppo e di test).
- R3: script e test leggono l'elenco delle lingue da `scripts/languages.mjs`, che lo ricava da `assets/js/i18n.js`; nessun elenco scritto a mano resta in `scripts/` o `tests/unit/`.
- R4: su una lingua nascosta `parity.mjs` confronta ogni file presente con `it` (exit 1 su differenza) e riporta come `pending: <file>` i file assenti senza fallire; su una lingua visibile un file assente fa exit 1.
- R5: `check_porting.mjs` accetta lo stage `ru` per unità e moduli; `--all` include solo le lingue visibili.
- R6: `data/i18n/ui-ru.js` ha le stesse chiavi di `ui-it.js`, con i plurali `one/few/many/other` che `Intl.PluralRules("ru-RU")` seleziona.
- R7: l'informativa privacy in russo traduce `docs/PRIVACY.it.md` senza aggiungere né togliere affermazioni; ogni frase corrisponde a una riga di `specs/004-lancio-pubblico/riscontri.md`.
- R8: `data/i18n/ru/` contiene gli stessi 37 file di `data/i18n/pl/`, con la stessa forma della nakładka `it` (`parity.mjs` verde).
- R9: i blocchi `{contrast}` e `{trap}`, le note fonetiche e le spiegazioni dei falsi amici sono scritti per un russofono (casi, assenza di articoli, nessuna opposizione di quantità vocalica, niente ü/ö, prestiti tedeschi del russo), non tradotti dal polacco o dall'italiano.
- R10: `data/core/interference.js` ha almeno 30 voci con `"ru"` in `for`; il numero è dichiarato in `scripts/own-target.json` e verificato da `check_porting`; le voci nuove hanno la loro registrazione.
- R11: ogni unità e ogni modulo ha un verdetto D8 `pass` in russo legato all'hash del bundle corrente; anche le nakładki interference delle altre 5 lingue hanno un verdetto valido dopo la modifica del core.
- R12: le unità B2-C2, PFL e i moduli avanzati hanno `specs/german-course/reviews/<id>-human-ru.md` con `ESITO:` e `REVISORE: in attesa`; `check_porting --stage human-ru` lo richiede.
- R13: `CilsReport` toglie dal referato le frasi russe con voto, punteggio, frazione su 12/48 o percentuale, e lascia passare il feedback russo senza voto.
- R14: `llm-prompts.js` nomina la lingua dell'utente `Russian` per `ru`.
- R15: il testo cirillico è reso con Manrope e Spectral (600, 700) da `assets/fonts/`, sottoinsieme `cyrillic`, presenti in `PRECACHE`; nessuna richiesta a domini terzi.
- R16: ogni commit che tocca un file di `PRECACHE` lascia `check_precache.mjs` e `check_swversion.mjs` verdi.
- R17: all'esposizione il russo compare nel selettore e nella schermata di benvenuto, `pickLang(["ru-RU"])` restituisce `ru`, `404.html` ha la riga `lang="ru"`, `CLAUDE.md` e la tabella Baseline dicono sei lingue.
- R18: nessun file di `data/core/` cambia tranne `interference.js`; nessun mp3 nuovo tranne quelli delle voci interference aggiunte.
