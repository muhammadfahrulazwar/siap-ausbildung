# 009 - Russo come sesta lingua di spiegazione - Piano

## Obiettivo

A fine lavoro un russofono che apre il corso trova `Русский` nel selettore e studia tutto il
tedesco (A1-C2, PFL, moduli, simulatore d'esame) con spiegazioni scritte per chi parla russo,
in caratteri del design system, senza un file di audio nuovo oltre ai falsi amici aggiunti.
Fino all'ultimo task il russo vive su `main` ma nessuno studente lo vede.

## Definition of Done

- [ ] `node scripts/parity.mjs ru` esce 0 e non stampa nessuna riga `pending:` (37 file + `ui-ru.js`).
- [ ] `node scripts/validate.mjs ru` esce 0.
- [ ] `npm run check:porting -- --all` esce 0 e include `ru` (lingua visibile).
- [ ] `npm run check:porting -- --level <L> --stage ru,review` esce 0 per A1, A2, B1, B2, C1, C2 e PFL; ogni verdetto `ru` è `pass` sull'hash corrente.
- [ ] `npm run check:porting -- <unità o modulo avanzato> --stage human-ru` esce 0 per le 15 unità B2-C2, le 9 PFL e i moduli avanzati; ogni file porta `REVISORE: in attesa`.
- [ ] Interference: `npm run check:porting -- interference --stage core,ru,audio,review` esce 0 con almeno 30 voci `ru`; i verdetti interference di it, en, es, fr, pl sono freschi.
- [ ] Esempio: dato un profilo nuovo e `navigator.languages = ["ru-RU"]`, quando si apre il corso, allora l'interfaccia è in russo, `<html lang="ru-RU">`, e la lezione `a1-u01-l1` mostra il blocco `{contrast}` russo. Prima dell'esposizione la stessa scena apre il corso in italiano (`pickLang` → `null`).
- [ ] Esempio: `CilsReport` su «Я бы поставил восемь баллов из двенадцати.» toglie la frase; su «Ошибка в двух словах из двадцати.» la conserva.
- [ ] Esempio: `I18n.t` con una chiave plurale dà «1 урок», «3 урока», «5 уроков», «21 урок».
- [ ] Un test DOM con testo cirillico misura `document.fonts.check` vero per `Manrope` e `Spectral` 600/700 e i FontFace cirillici in stato `loaded`.
- [ ] `npm run lint`, `npm run test:all`, `node scripts/coverage.mjs --min 99`, `node scripts/check_precache.mjs`, `node scripts/check_swversion.mjs`, `node scripts/check_404.mjs` verdi.
- [ ] Click-through in russo a 375 e 1280 px (menu, lezione, esercizio, Ripasso, Biblioteca, simulatore, Impostazioni, Privacy) con esito per controllo; `a11y-gate` e `contrast.spec.js` verdi.
- [ ] `grep -rnE "\[ *['\"]it['\"], *['\"]en['\"]" scripts tests/unit` non trova niente.

SIGNAL: `curl -sf https://andreabonn.github.io/lerne-deutsch/assets/js/i18n.js | grep 'code: "ru"'` | atteso una riga senza `hidden` (prima dell'esposizione: con `hidden: true`), e `npm run check:live` esce 0 | entro 15 minuti dal push su `main` fatto dall'utente. L'uso del russo da parte degli studenti non è osservabile per costruzione (nessuna telemetria, scelta di privacy del progetto): il segnale si ferma a "la versione con il russo è servita".

## Assunzioni

- A1 Russo standard, virgolette «», `ё` sempre scritta (indicazione dell'orchestratore).
- A2 [BLOCCANTE da confermare] Le chiamate `codex exec` del giudice D8 per il russo (46 unità, ~17 moduli, `ui-ru`, 5 rigiudizi interference: circa 70 chiamate) rientrano nell'autorizzazione permanente data in 008 (A2 di `specs/german-course/plan.md`). Se Codex è giù, il giudizio si fa con Claude invece di parcheggiare (memoria del progetto). Senza autorizzazione ogni lotto aspetta un "vai".
- A3 [BLOCCANTE da verificare in T2.3] Spectral 600/700 e Manrope esistono nel sottoinsieme `cyrillic` di Google Fonts con licenza OFL (BASIS: inferred, non scaricati). Se Spectral non ha il cirillico, serve una scelta di design (altro serif per il solo cirillico) da far decidere all'utente.
- A4 `ui-ru.js` si carica in `index.html` come le altre 5 interfacce (~76 KB come `ui-pl.js`): ogni visitatore la scarica anche mentre il russo è nascosto. Accettato: è il costo che avrà comunque dopo l'esposizione.
- A5 Il campione `human-ru` usa le stesse lezioni scelte dal seme fisso per `<id>-human.md`. `ESITO:` lo scrive un lettore modello a contesto pulito (`blind-reader`), dichiarato come tale nella riga, come nel precedente `c1-u01-human.md`; `REVISORE: in attesa` finché un madrelingua non rivede (D4).
- A6 Il target interference `ru` è 30 voci, in linea con le altre lingue (30-33, BASIS: measured su `data/core/interference.js`).
- A7 Le modifiche a `CLAUDE.md` si scrivono in polacco, la lingua del file; gli artefatti di questa spec in italiano.
- A8 La ricerca (`search.js` → `Core.fold`) piega `й`→`и` e `ё`→`е` con NFD da entrambi i lati: innocuo, nessun task (BASIS: inferred da `assets/js/text.js:45`).
- Anchor incidentale, non vincolo: la nakładka `it` come riferimento di `parity.mjs`. Resta perché cambiarla non serve al russo.
- Vincolo vero, non anchor: la granularità per file. Le nakładki si fondono per indice, quindi un file `ru` a metà è rosso in `parity`; ogni lotto chiude un file intero, non una singola unità.

## Approccio

### Disambiguazione 1: come tenere il russo nascosto

Opzioni, prima di valutarle:

- A: `hidden: true` sulla voce di `LANGS`; `I18n.LANGS` espone solo le visibili, `I18n.ALL_LANGS` tutte; `pickLang` legge le visibili; gli script leggono tutte da `scripts/languages.mjs`.
- B: `ru` fuori da `LANGS` fino all'esposizione, con un elenco di sviluppo separato in `scripts/languages.mjs`.
- C: parametro d'indirizzo (`?lang=ru`) che attiva la lingua in anteprima.

Valutazione: B riapre la doppia fonte che D6 chiude, e senza `LOCALE` i plurali russi non si
testano. C aggiunge codice nel router senza un requisito: la via di sviluppo esiste già (un
profilo salvato vince, `assets/js/app.js:209-216`). A tocca un file solo del motore: i due
consumatori del selettore (`app.js:110`, `views-welcome.js:40`) leggono `I18n.LANGS` e non
cambiano; l'esposizione è togliere una proprietà. Effetto collaterale accettato: con un
profilo `ru` mentre il russo è nascosto, il bottone del menu mostra `Italiano`
(`app.js:97` ricade su `LANGS[0]`); è la sola via di sviluppo, nessuno studente ci arriva.
**Raccomandata: A.**

### Disambiguazione 2: cosa fanno i gate su una lingua a metà

- a: `parity` severo, CI rossa fino all'ultimo lotto.
- b: `ru` escluso dai gate fino alla fine.
- c: modalità `pending` per le lingue nascoste: file presenti confrontati severamente, file assenti elencati e tollerati.

a rompe le fasi mergiabili (ogni push fa rossa la CI di `main`); b contraddice D1. **c**: il
gate gira su ogni file russo appena esiste, e all'esposizione togliere `hidden` trasforma ogni
`pending` residuo in un errore senza codice in più.

### Forma dei lotti

Come F2-F4 di `specs/german-course/plan.md`, ridotto a una lingua: per ogni file di dati, (a)
nakładka `ru` completa con `{contrast}`/`{trap}` scritti per russofoni, (b) giudice D8 per
ciascuna unità del file. Il core non cambia (salvo interference), quindi niente stadio core né
audio per unità. Il primo lotto (a1-01) misura il costo reale e T5.7 ri-stima il resto.

### Scelte non ovvie

- `scripts/languages.mjs` esporta `ALL`, `RELEASED`, `LOCALES`, `isHidden(code)` caricando `i18n.js` in `node:vm`, come già fa `parity.mjs:30`. Gli stage per unità usano `ALL`, `--all` usa `RELEASED`.
- `humanErrors` esce da `check_porting.mjs` (315 righe, già oltre il limite di 300) verso `scripts/porting-human.mjs`, che aggiunge lo stage `human-<lang>`; il file grande scende invece di crescere.
- `cils-report.js`: `\b` in JavaScript conosce solo ASCII, quindi sul cirillico non scatta mai. Le radici russe vanno in `WERDYKT` (confronto `indexOf`), e le regole con parole (`из двенадцати`, `из 12`) usano un confine esplicito `(^|[^а-яёa-z])`, non il lookbehind Unicode (Safari < 16.4, il progetto punta ai browser del 2020).
- Cambiare `for` in `data/core/interference.js` cambia il bundle neutro degli altri 5 giudizi interference (`scripts/review-bundle.mjs:56` copia gli item): i loro verdetti diventano `stale` e vanno rifatti nello stesso lotto (BASIS: inferred dal codice, confermato da `--stage review` prima e dopo in T4.4).

## Complessità introdotta

- `scripts/languages.mjs` → R3, D6 | più semplice scartata: aggiungere `ru` nelle 8 liste, perché una lista dimenticata non fallisce, conta zero (`check-falsi-amici.mjs` riporterebbe `ru` assente come niente).
- campo `hidden` + `I18n.ALL_LANGS` → R2, D1 | più semplice scartata: `ru` assente da `LANGS` fino alla fine, perché i gate e i plurali non potrebbero girare su `ru` (D1).
- modalità `pending` in `parity.mjs` → R4 | più semplice scartata: parity severo, perché ogni fase intermedia renderebbe rossa la CI di `main`.
- `scripts/porting-human.mjs` (spostamento + stage `human-<lang>`) → R12, D4 | più semplice scartata: nessun controllo, perché il `REVISORE: in attesa` diventerebbe una promessa in prosa, e la regola del progetto è "bramka, nie prośba".
- 3 file woff2 cirillici (Spectral 600, Spectral 700, Manrope variabile) → R15 | più semplice scartata: font di sistema per il cirillico, perché è il degrado silenzioso per cui i font sono locali.

## Operazioni

- nessuna, perché il rilascio è il push su `main` (fatto dall'utente) che pubblica GitHub Pages; ogni passo di lavoro usa comandi già esposti (`npm run check:porting`, `npm run review:lot`, `node scripts/check_swversion.mjs --napraw`, `npm run audio:build`, `npm run check:live`).

## Fasi

Ogni fase lascia `main` verde e il corso pubblicabile; il russo resta invisibile fino a F11.

| Fase | Contenuto | Dopo la fase | Stima |
|---|---|---|---|
| F1 | Lingue in un punto solo, `ru` nascosto, gate che conoscono `ru` | `ru` esiste nel motore, nessuno lo vede, gate in modalità `pending` | 6-9h |
| F2 | Motore pronto al cirillico: referato d'esame, prompt LLM, font | il motore regge testo russo anche senza contenuti | 4-6h |
| F3 | Interfaccia `ui-ru.js` + informativa privacy + test DOM in russo | un profilo `ru` vede l'interfaccia russa | 5-7h |
| F4 | Moduli trasversali: indice, grammatica, interference, fonetica, conversazioni, letture, biblioteca, scrittura | moduli russi giudicati | 10-14h |
| F5 | A1 (a1-01, a1-02, a1-03) + ri-stima | A1 in russo | 5-7h |
| F6 | A2 (a2-01, a2-02) | A2 in russo | 4-6h |
| F7 | B1 (b1-01) | B1 in russo | 2-3h |
| F8 | B2 (b2-01, b2-02, b2-03) + `human-ru` | B2 in russo | 4-5,5h |
| F9 | C1-C2 (c1-01..03, c2-01..02) + `human-ru` | C1-C2 in russo | 5,5-7,5h |
| F10 | PFL (pfl-01..09) + `human-ru` | PFL in russo | 7-10h |
| F11 | Esposizione: `hidden` tolto, 404, CLAUDE.md, click-through | il russo è nel selettore | 2,5-4h |

Totale 55-79h; buffer imprevisti +20% (giudice che non converge, font, layout a 375 px) →
66-95h. Il costo per file è stimato a 1,5-2h ogni 100 KB di nakładka, D8 compreso, dalle
righe 1-1,5h per due lingue per unità di `specs/german-course/tasks.md`; il dato vero arriva
da T5.1-T5.2 e T5.7 lo applica al resto. Le revisioni dell'utente e del madrelingua sono fuori
dalla stima.

F1 precede tutte le altre; F2 è indipendente da F1; F3-F10 dipendono da F1 e fra loro solo per
l'ordine dei file condivisi (`sw.js`, `own-target.json`); F11 dipende da tutte.

## Fuori scope

- Audio delle spiegazioni o voce russa: il corso non pronuncia mai la lingua dello studente.
- Input in cirillico: lo studente risponde sempre in tedesco (solo `dir: "toIt"`), `Txt` non cambia.
- Qualsiasi modifica a `data/core/` oltre `interference.js` (R18), e upstream verso `versione-statica` (D5).
- `README.md` e `docs/`: menzionare la sesta lingua è da proporre all'utente, non da fare qui.
- `manifest.webmanifest` e tag `og:*`: restano inglesi per decisione esistente.
- La revisione del madrelingua (D4): il piano consegna i file `human-ru` pronti per lui.

## File da modificare

| File | Tipo | Scopo |
|---|---|---|
| `scripts/languages.mjs` | nuovo | fonte unica delle lingue per script e test |
| `tests/unit/languages.test.mjs` | nuovo | contratto del modulo |
| `scripts/check_porting.mjs`, `porting-all.mjs`, `porting-modules.mjs`, `baseline.mjs`, `check-falsi-amici.mjs` | modifica | import da `languages.mjs` |
| `scripts/porting-human.mjs` | nuovo | `humanErrors` + stage `human-<lang>` |
| `scripts/parity.mjs` | modifica | modalità `pending` per lingue nascoste |
| `scripts/own-target.json` | modifica | target interference `ru` |
| `tests/unit/pfl-porting`, `pfl-level`, `cils-labels`, `german-tooling`, `i18n`, `i18n-plural-forms`, `cils-report`, `llm-prompts` `.test.mjs` | modifica | liste importate, casi russi |
| `assets/js/i18n.js` | modifica | voce `ru`, `hidden`, `ALL_LANGS`, `pickLang` |
| `assets/js/cils-report.js`, `assets/js/llm-prompts.js` | modifica | russo nel filtro e nei prompt |
| `assets/css/app.css`, `assets/fonts/*-cyrillic.woff2` | modifica / nuovo | `@font-face` cirillici |
| `scripts/mutations.mjs` | modifica | mutazioni del filtro russo |
| `sw.js` | modifica | `PRECACHE` (font, `ui-ru.js`, `ru/interference.js`) e `SW_VERSION` |
| `index.html` | modifica | `<script src="data/i18n/ui-ru.js">` |
| `data/i18n/ui-ru.js`, `data/i18n/ru/*.js` (37) | nuovo | contenuti |
| `data/core/interference.js` | modifica | `"ru"` in `for`, voci nuove |
| `audio/**` | nuovo | solo le frasi interference nuove |
| `specs/german-course/reviews/*-ru.json`, `*-human-ru.md` | nuovo | verdetti D8 e campioni |
| `tests/dom/lang-ru.spec.js`, `tests/dom/fonts-cyrillic.spec.js` | nuovo | interfaccia russa e font |
| `404.html`, `CLAUDE.md` | modifica | esposizione |

## Ri-stima dopo A1 (T5.7)

Misurato sui tre lotti A1 (2026-11-25/26), un agent per file: a1-01 138 KB in 8 min, a1-02 170 KB
in 8 min, a1-03 114 KB in 5,5 min di orologio, cioè circa 5 minuti ogni 100 KB scritti, contro le
1,5-2 h per 100 KB stimate. Il costo vero è il contesto dell'agent: sopra ~130 KB di file l'agent
supera i 250k token, quindi da A2 in poi un file oltre 120 KB in polacco si divide fra due agent che
scrivono metà delle unità ciascuno in un file di appoggio, e i due pezzi si concatenano nel file
`ru`. Il giudice D8 resta il collo di bottiglia: 1-3 minuti a chiamata e 2-6 giri per convergere,
con falsi positivi oltre il quarto giro (T3.2). Stima residua F6-F10: circa 4-6 h di orologio,
quasi tutte di D8.

## Rischi

- Poiché `\b` è solo ASCII (causa), altre regex del motore applicate al testo dello studente possono non scattare sul russo (rischio), con un filtro che passa in silenzio (effetto, 2-4h di caccia tardiva). Mitigazione: T2.1 cerca tutti i `\b` e `\w` in `assets/js/` (oggi in `cils-report.js`, `exercises-text.js`, `router.js`, `i18n.js`) e classifica quali vedono testo russo; solo `cils-report.js` lo vede (BASIS: inferred, da confermare nel task).
- Poiché Spectral potrebbe non avere il cirillico (causa), i titoli russi cadrebbero su un serif di sistema (rischio), con una decisione di design da prendere a metà F2 (effetto, 1-3h e un giro con l'utente). Mitigazione: T2.3 verifica il sottoinsieme come primo passo e si ferma se manca.
- Poiché giudice D8 e autore sono modelli (causa), entrambi possono confermare un'affermazione contrastiva sbagliata sul russo (rischio), che lo studente impara (effetto: errore didattico, non un gate rosso). Mitigazione: campione `human-ru` con `REVISORE: in attesa` (D4), e nel prompt di scrittura una lista di trappole note (casi, aspetto, prestiti бутерброд/галстук/шлагбаум/штраф).
- Poiché le parole russe sono in media più lunghe dell'inglese (causa), etichette di menu, bottoni e chip possono traboccare a 375 px (rischio), con correzioni CSS in F11 (effetto 1-2h). Mitigazione: il test DOM di F3 apre il menu a 375 px in russo e controlla `scrollWidth <= clientWidth` sulle voci; il click-through finale lo conferma.
- Poiché la modalità `pending` tollera file assenti (causa), un file dimenticato potrebbe restare invisibile (rischio) fino all'esposizione (effetto: F11 rossa, non un corso rotto). Mitigazione voluta: togliere `hidden` rende ogni `pending` un errore, e T11.1 esegue `parity.mjs ru` prima del flip.
- Poiché cambiare `for` in interference rende `stale` 5 verdetti altrui (causa), la CI riporterebbe giudizi vecchi (rischio, `--all` li stampa senza fallire). Mitigazione: T4.5 rigiudica interference in tutte e sei le lingue.
- Poiché il giudice può non convergere su C1-C2 in russo (causa, già successo in tedesco: Q-C1-D8), un lotto si allunga (rischio, +1-2h a file). Mitigazione: max 4 giri + 1 di conferma, poi parcheggio con nota, come in 008.

## Criteri di successo

Il piano è chiuso quando ogni voce della Definition of Done è spuntata con l'output del suo
comando, il commit di esposizione è su `main`, e dopo il push dell'utente la riga `SIGNAL` dà
la voce `ru` senza `hidden`.
