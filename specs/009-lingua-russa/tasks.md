# 009 - Scomposizione

Una voce per sub-task: id, attività, stima, verifica (rossa sul commit di partenza), livello,
dipendenze, requisito, parallelismo, rollback. Commit atomici sul branch dedicato
`feature/lingua-russa` (scelta dell'utente, 2026-11-25), push solo su richiesta. Rollback: `git revert` del commit salvo dove indicato. Ogni
test si scrive prima del codice e si vede rosso; su codice esistente si rompe a mano e si
ripristina.

Gate di chiusura di ogni fase, non ripetuti nelle righe: `npm run lint`,
`node scripts/validate.mjs` per `it en es fr pl ru`, `node scripts/parity.mjs`,
`node scripts/check_precache.mjs`, `node scripts/check_swversion.mjs`, `npm run test:all`,
`npm run test:mutations`, `node scripts/coverage.mjs --min 99`, `npm run check:porting -- --all`.

Ogni commit che tocca un file di `PRECACHE` chiude con `node scripts/check_swversion.mjs --napraw`.
Lotti di contenuto: il file `ru` si scrive intero (fusione per indice), poi un giudizio D8 per
unità; massimo 4 giri + 1 di conferma, oltre si parcheggia con nota. Se Codex è giù, il
giudizio lo dà Claude (memoria del progetto). Prompt di scrittura comune a ogni lotto: blocchi
`{contrast}`/`{trap}` per un russofono (6 casi e niente articoli, aspetto verbale contro tempi
tedeschi, nessuna opposizione di quantità vocalica, niente ü/ö, prestiti tedeschi del russo),
virgolette «», `ё` scritta.

## F1 - Lingue in un punto solo, russo nascosto

- [x] T1.1 Contratto `scripts/languages.mjs`: `ALL`, `RELEASED`, `LOCALES`, `isHidden(code)` letti da `assets/js/i18n.js` in `node:vm` (`I18n.ALL_LANGS`, ripiego su `I18n.LANGS` se assente); test su un `i18n.js` finto con una voce `hidden` | 1h | verify: `node --test tests/unit/languages.test.mjs` (rosso: file assente) | unit | dip: - | R3 | par: contratto | rollback: revert
- [x] T1.2 Script importano da `languages.mjs`: `check_porting.mjs:14`, `porting-all.mjs:11`, `porting-modules.mjs:75`, `baseline.mjs:34`, `check-falsi-amici.mjs:31`; stage per unità su `ALL`, `--all` su `RELEASED` | 1-1,5h | verify: `grep -rnE "\[ *['\"]it['\"], *['\"]en['\"]" scripts | wc -l` dà 0 (rosso: 5) e l'output di `npm run check:porting -- --all` e `node scripts/baseline.mjs` è identico a quello salvato prima del task | integrazione | dip: T1.1 | R3, R5 | par: seq | rollback: revert
- [x] T1.3 Test importano da `languages.mjs`: `pfl-porting.test.mjs:18`, `pfl-level.test.mjs:9`, `cils-labels.test.mjs:25,37`, `german-tooling.test.mjs:151,154` | 0,5-1h | verify: lo stesso grep su `tests/unit` dà 0 (rosso: 6) e `npm test` verde | unit | dip: T1.1 | R3 | par: ok (con T1.2) | rollback: revert
- [x] T1.4 `i18n.js`: voce `{ code: "ru", flag: "🇷🇺", name: "Русский", hidden: true }`, `LOCALE.ru = "ru-RU"`, `I18n.LANGS` = visibili, `I18n.ALL_LANGS` = tutte, `pickLang` sulle visibili; test: `LANGS` 5 codici, `ALL_LANGS` 6, `pickLang(["ru-RU"])` → `null` appaiato a `pickLang(["pl-PL"])` → `"pl"`; test di integrazione `languages.mjs` sul file vero (`ALL` con `ru`, `RELEASED` senza) | 1h | verify: `node --test tests/unit/i18n.test.mjs tests/unit/languages.test.mjs` (rosso: `ALL_LANGS` assente) | unit | dip: T1.2, T1.3 | R1, R2 | par: seq | rollback: revert
- [x] T1.5 `parity.mjs` legge le lingue da `languages.mjs`: lingua nascosta = file presenti confrontati, assenti stampati `pending: <file>` con exit 0; lingua visibile con file assente = exit 1; casi nuovi in `german-tooling.test.mjs` (nascosta con file mancante → 0, nascosta con file sbagliato → 1, visibile con file mancante → 1) | 1-1,5h | verify: `node --test tests/unit/german-tooling.test.mjs` (rosso: casi nuovi) e `node scripts/parity.mjs ru` esce 0 con 38 righe `pending:` | integrazione | dip: T1.4 | R4 | par: seq | rollback: revert
- [x] T1.6 `check_porting`: stage `ru` per unità e moduli; target interference `ru: 30` in `scripts/own-target.json` letto da `moduleCoreErrors` | 1h | verify: `npm run check:porting -- interference --stage core` esce 1 con `ru: 0 of 30` (oggi: nessuna riga `ru`) e `npm run check:porting -- a1-u01 --stage ru` esce 1 con file mancante (oggi: stage sconosciuto) | integrazione | dip: T1.4 | R5, R10 | par: seq | rollback: revert
- [x] T1.7 `humanErrors` spostata in `scripts/porting-human.mjs`, nuovo stage `human-<lang>` che legge `specs/german-course/reviews/<id>-human-<lang>.md` e richiede `ESITO:` e `REVISORE:` per unità B2-C2, PFL e moduli avanzati; test in `porting.test.mjs` | 1-1,5h | verify: `node --test tests/unit/porting.test.mjs` (rosso: stage assente) e `wc -l scripts/check_porting.mjs` sotto 315 | integrazione | dip: T1.6 | R12 | par: seq | rollback: revert
- [x] T1.8 `CLAUDE.md` (in polacco): `languages.mjs` come fonte unica, campo `hidden` e modalità `pending`, stage `human-<lang>` | 0,5h | verify: `grep -c "hidden" CLAUDE.md` > 0 (rosso: 0) | - | dip: T1.7 | R2, R3, R4 | par: seq | rollback: revert

## F2 - Motore pronto al cirillico

- [x] T2.1 `cils-report.js`: radici russe in `WERDYKT` (сдал, сдала, сдали, сдадите, не сдал, провал, достаточн, недостаточн, зачёт, зачет, оценк), `балл` in `PUNKTY`, `процент` in `PROCENT`, `из` in `NA_ILE`, `из двенадцати`/`из сорока восьми` con confine `(^|[^а-яёa-z])` invece di `\b`; test con frasi russe positive e negative («Ошибка в двух словах из двадцати.» resta); righe in `scripts/mutations.mjs`; censimento di `\b`/`\w` in `assets/js/` con esito nel commit | 2-2,5h | verify: `node --test tests/unit/cils-report.test.mjs` (rosso: frasi russe non filtrate) e `npm run test:mutations` uccide le nuove mutazioni | unit | dip: - | R13 | par: ok | rollback: revert
- [x] T2.2 `llm-prompts.js`: `ru: "Russian"` nella mappa delle lingue + test | 0,25h | verify: `node --test tests/unit/llm-prompts.test.mjs` (rosso: `ru` ricade su English) | unit | dip: - | R14 | par: ok | rollback: revert
- [x] T2.3 Font cirillici: verifica prima che Google Fonts offra `cyrillic` per Spectral 600/700 e Manrope (se manca, fermarsi: decisione di design per l'utente); woff2 in `assets/fonts/`, `@font-face` con `unicode-range` cirillico in `assets/css/app.css`, `PRECACHE`; test DOM con testo cirillico: `document.fonts.check` vero per le tre facce e FontFace cirillici `loaded` | 1,5-2h | verify: `npx playwright test tests/dom/fonts-cyrillic.spec.js` (rosso: file assente, poi facce mancanti), `node scripts/check_precache.mjs`, `node scripts/check_swversion.mjs` | e2e | dip: - | R15, R16 | par: seq (sw.js) | rollback: revert

## F3 - Interfaccia russa

- [x] T3.1 `data/i18n/ui-ru.js` con tutte le chiavi di `ui-it.js`, plurali `one/few/many/other`, chiavi privacy tradotte da `docs/PRIVACY.it.md` frase per frase contro `riscontri.md`; `<script>` in `index.html`, `PRECACHE`; test plurali russi («1 урок», «3 урока», «5 уроков», «21 урок») | 3,5-4,5h | verify: `node scripts/parity.mjs ru | grep -c "pending: ui-ru.js"` dà 0 (rosso: 1) e `node --test tests/unit/i18n-plural-forms.test.mjs` (rosso: casi russi) | integrazione | dip: T1.5 | R6, R7, R16 | par: seq (sw.js, index.html) | rollback: revert
- [x] T3.2 D8 di `ui-ru.js` con attenzione alla privacy (nessuna affermazione nuova o tolta) | 0,5-1h | verify: `npm run review:lot -- --file data/i18n/ui-ru.js --lang ru` scrive `specs/german-course/reviews/ui-ru-ru.json` con `pass` (rosso: assente) | integrazione (Sera: S1 B, archivio il fail con la decisione: frasi contestate al madrelingua russo del campione human-ru) | dip: T3.1 | R7, R11 | par: seq | rollback: revert
- [x] T3.3 Test DOM in russo `tests/dom/lang-ru.spec.js`: profilo con `settings.lang = "ru"`, `<html lang="ru-RU">`, voci del menu dal `ui-ru`, voci senza overflow a 375 px; profilo nuovo con `navigator.languages = ["ru-RU"]` apre in italiano finché il russo è nascosto | 1h | verify: `npx playwright test tests/dom/lang-ru.spec.js` (rosso: file assente) | e2e | dip: T3.1 | R2, R6 | par: ok | rollback: revert

## F4 - Moduli trasversali

- [x] T4.1 `ru/curriculum-index.js` + `ru/grammar-reference.js` (55 voci, contrast per russofono) | 4-5h | verify: `node scripts/parity.mjs ru | grep -cE "pending: (curriculum-index|grammar-reference).js"` dà 0 (rosso: 2) e `node scripts/validate.mjs ru` esce 0 | integrazione | dip: T1.5 | R8, R9 | par: ok | rollback: revert
- [x] T4.2 D8 di `grammar-reference` e `curriculum-index` in russo | 1-1,5h | verify: `npm run review:lot -- --file data/i18n/ru/grammar-reference.js --lang ru` e lo stesso per `curriculum-index.js` danno `pass` (rosso: verdetti assenti) | integrazione (Sera: S3 A, fail non convergente dopo 4+1 giri archiviato con residui scartati in <livello>-rejected-ru.md; D1 default, un commit per livello chiuso) | dip: T4.1 | R11 | par: seq | rollback: revert
- [x] T4.3 Interference: prima `npm run check:porting -- interference --stage review` per le 5 lingue (fotografia); poi `"ru"` in `for` delle voci esistenti che valgono per un russofono, voci nuove fino a 30 (id unici, frase d'esempio tedesca), `ru/interference.js`, `PRECACHE`, `audio:strings` + `audio:build` + `audio:prune` | 2,5-3,5h | verify: `npm run check:porting -- interference --stage core,ru,audio` esce 0 (rosso: `ru: 0 of 30`) e `node scripts/check-falsi-amici.mjs` conta `ru: 30` | integrazione | dip: T1.6 | R9, R10, R18 | par: seq (sw.js, audio) | rollback: revert + `npm run audio:prune -- --apply`
- [x] T4.4 D8 interference in sei lingue (ru nuovo, it en es fr pl rigiudicati perché il bundle neutro è cambiato) | 1-1,5h | verify: `npm run check:porting -- interference --stage review` esce 0 per le sei lingue (rosso: `ru` assente, gli altri `stale`) | integrazione | dip: T4.3 | R11 | par: seq | rollback: revert
- [x] T4.5 `ru/phonetics.js`, `ru/writing.js`, `ru/conversations.js` (note fonetiche per russofono: ü, ö, quantità vocalica, s/z iniziale) | 2h | verify: parity senza `pending:` per i tre file (rosso: 3) e `npm run check:porting -- phonetics --stage ru` esce 0 | integrazione | dip: T1.6 | R8, R9 | par: ok | rollback: revert
- [x] T4.6 D8 di `phonetics`, `writing`, `conv-1`, `conv-2`, `chat` in russo | 1h | verify: `npm run check:porting -- <modulo> --stage review` esce 0 per i cinque (rosso: verdetti assenti) | integrazione (Sera: S2 A+C, conv-2: correggo il tedesco del core, rifaccio gli mp3 delle frasi cambiate e rigiudico nelle 6 lingue) | dip: T4.5 | R11 | par: seq | rollback: revert
- [x] T4.7 `ru/readings.js` + 7 `ru/library-*.js` + D8 di `readings-a/b/c` e `library-a1..c2` | 1,5-2h | verify: parity senza `pending:` per gli 8 file (rosso: 8) e `--stage ru,review` esce 0 per i moduli | integrazione (Sera: S2 A+C, library-pfl: archivio il fail, le due frasi vanno alla revisione dell'infermiera) | dip: T1.6 | R8, R11 | par: ok | rollback: revert
- [x] T4.8 `human-ru` dei moduli avanzati (`readings-c`, `library-b2`, `library-c1`, `library-c2`, `readings`, `library`) con `ESITO:` del lettore modello e `REVISORE: in attesa` | 0,5h | verify: `npm run check:porting -- <modulo> --stage human-ru` esce 0 (rosso: file assenti) | integrazione (Sera: D2 default, lettore modello e REVISORE: in attesa) | dip: T1.7, T4.7 | R12 | par: seq | rollback: revert

## F5 - A1

- [x] T5.1 `ru/a1-01.js` (a1-u01..u03) | 1,5-2h | verify: `node scripts/parity.mjs ru | grep -c "pending: a1-01.js"` dà 0 (rosso: 1) e `npm run check:porting -- --unit a1-u01 --stage ru` esce 0 per u01-u03 | integrazione | dip: T1.6 | R8, R9 | par: ok | rollback: revert
- [x] T5.2 D8 a1-u01..u03 in russo | 0,5-1h | verify: `npm run check:porting -- --unit a1-u0N --stage review` esce 0 con verdetto `ru` (rosso: assente) | integrazione (Sera: S3 A, fail non convergente dopo 4+1 giri archiviato con residui scartati in <livello>-rejected-ru.md; D1 default, un commit per livello chiuso) | dip: T5.1 | R11 | par: seq | rollback: revert
- [x] T5.3 `ru/a1-02.js` (a1-u04..u07) | 1,5-2h | verify: come T5.1 su `a1-02.js` e u04-u07 | integrazione | dip: T5.1 | R8, R9 | par: ok | rollback: revert
- [x] T5.4 D8 a1-u04..u07 | 0,5-1h | verify: come T5.2 | integrazione (Sera: S3 A, fail non convergente dopo 4+1 giri archiviato con residui scartati in <livello>-rejected-ru.md; D1 default, un commit per livello chiuso) | dip: T5.3 | R11 | par: seq | rollback: revert
- [x] T5.5 `ru/a1-03.js` (a1-u08..u10) | 1-1,5h | verify: come T5.1 su `a1-03.js` | integrazione | dip: T5.1 | R8, R9 | par: ok | rollback: revert
- [x] T5.6 D8 a1-u08..u10 | 0,5-1h | verify: `npm run check:porting -- --level A1 --stage ru,review` esce 0 | integrazione (Sera: S3 A, fail non convergente dopo 4+1 giri archiviato con residui scartati in <livello>-rejected-ru.md; D1 default, un commit per livello chiuso) | dip: T5.5 | R11 | par: seq | rollback: revert
- [x] T5.7 Ri-stima F6-F10 in `plan.md` col costo misurato di T5.1-T5.2 (ore per 100 KB, giri D8) | 0,25h | verify: `grep -c "Misurato" specs/009-lingua-russa/plan.md` > 0 (rosso: 0) | - | dip: T5.2 | - | par: seq | rollback: revert

## F6 - A2

- [x] T6.1 `ru/a2-01.js` (a2-u01..u04) | 2-2,5h | verify: parity senza `pending: a2-01.js` (rosso: 1), `--unit a2-u0N --stage ru` esce 0 | integrazione | dip: T5.7 | R8, R9 | par: ok | rollback: revert
- [x] T6.2 D8 a2-u01..u04 | 0,5-1h | verify: `--unit a2-u0N --stage review` esce 0 (rosso: assente) | integrazione (Sera: S3 A, fail non convergente dopo 4+1 giri archiviato con residui scartati in <livello>-rejected-ru.md; D1 default, un commit per livello chiuso) | dip: T6.1 | R11 | par: seq | rollback: revert
- [x] T6.3 `ru/a2-02.js` (a2-u05..u08) | 2-2,5h | verify: come T6.1 su `a2-02.js` | integrazione | dip: T5.7 | R8, R9 | par: ok | rollback: revert
- [x] T6.4 D8 a2-u05..u08 | 0,5-1h | verify: `npm run check:porting -- --level A2 --stage ru,review` esce 0 | integrazione (Sera: S3 A, fail non convergente dopo 4+1 giri archiviato con residui scartati in <livello>-rejected-ru.md; D1 default, un commit per livello chiuso) | dip: T6.3 | R11 | par: seq | rollback: revert

## F7 - B1

- [x] T7.1 `ru/b1-01.js` (b1-u01..u04) | 2-2,5h | verify: parity senza `pending: b1-01.js` (rosso: 1) | integrazione | dip: T5.7 | R8, R9 | par: ok | rollback: revert
- [x] T7.2 D8 b1-u01..u04 | 0,5-1h | verify: `npm run check:porting -- --level B1 --stage ru,review` esce 0 | integrazione (Sera: S3 A, fail non convergente dopo 4+1 giri archiviato con residui scartati in <livello>-rejected-ru.md; D1 default, un commit per livello chiuso) | dip: T7.1 | R11 | par: seq | rollback: revert

## F8 - B2

- [x] T8.1 `ru/b2-01.js` (b2-u01..u04) | 1,5-2h | verify: parity senza `pending: b2-01.js` (rosso: 1) | integrazione | dip: T5.7 | R8, R9 | par: ok | rollback: revert
- [x] T8.2 `ru/b2-02.js` + `ru/b2-03.js` (b2-u05, b2-u06) | 1h | verify: parity senza `pending:` per i due file (rosso: 2) | integrazione | dip: T5.7 | R8, R9 | par: ok | rollback: revert
- [x] T8.3 D8 b2-u01..u06 | 1-1,5h | verify: `npm run check:porting -- --level B2 --stage ru,review` esce 0 | integrazione (Sera: S3 A, fail non convergente dopo 4+1 giri archiviato con residui scartati in <livello>-rejected-ru.md; D1 default, un commit per livello chiuso) | dip: T8.1, T8.2 | R11 | par: seq | rollback: revert
- [x] T8.4 `b2-u0N-human-ru.md` (6) sulle lezioni del seme di `<id>-human.md`, `ESITO:` del lettore modello, `REVISORE: in attesa` | 0,5-1h | verify: `npm run check:porting -- --level B2 --stage human-ru` esce 0 (rosso: 6 file assenti) | integrazione (Sera: D2 default, lettore modello e REVISORE: in attesa) | dip: T1.7, T8.3 | R12 | par: seq | rollback: revert

## F9 - C1-C2

- [x] T9.1 `ru/c1-01.js` (c1-u01..u03) | 1,5-2h | verify: parity senza `pending: c1-01.js` (rosso: 1) | integrazione | dip: T5.7 | R8, R9 | par: ok | rollback: revert
- [x] T9.2 `ru/c1-02.js` + `ru/c1-03.js` (c1-u04, c1-u05) | 1-1,5h | verify: parity senza `pending:` per i due file | integrazione | dip: T5.7 | R8, R9 | par: ok | rollback: revert
- [x] T9.3 `ru/c2-01.js` + `ru/c2-02.js` (c2-u01..u04) | 2-2,5h | verify: parity senza `pending:` per i due file | integrazione | dip: T5.7 | R8, R9 | par: ok | rollback: revert
- [x] T9.4 D8 c1-u01..u05 e c2-u01..u04 | 1-1,5h | verify: `--level C1 --stage ru,review` e `--level C2 --stage ru,review` escono 0 | integrazione (Sera: S3 A, fail non convergente dopo 4+1 giri archiviato con residui scartati in <livello>-rejected-ru.md; D1 default, un commit per livello chiuso) | dip: T9.1, T9.2, T9.3 | R11 | par: seq | rollback: revert
- [x] T9.5 `human-ru` delle 9 unità C1-C2 | 0,5-1h | verify: `--level C1 --stage human-ru` e `--level C2 --stage human-ru` escono 0 (rosso: 9 file assenti) | integrazione (Sera: D2 default, lettore modello e REVISORE: in attesa) | dip: T1.7, T9.4 | R12 | par: seq | rollback: revert

## F10 - PFL

- [x] T10.1 `ru/pfl-01.js` .. `ru/pfl-03.js` | 2-3h | verify: parity senza `pending:` per i tre file (rosso: 3) | integrazione | dip: T5.7 | R8, R9 | par: ok | rollback: revert
- [x] T10.2 `ru/pfl-04.js` .. `ru/pfl-06.js` | 2-3h | verify: come T10.1 | integrazione | dip: T5.7 | R8, R9 | par: ok | rollback: revert
- [x] T10.3 `ru/pfl-07.js` .. `ru/pfl-09.js` | 2-3h | verify: come T10.1 | integrazione | dip: T5.7 | R8, R9 | par: ok | rollback: revert
- [x] T10.4 D8 pfl-u01..u09 in russo | 1-1,5h | verify: `npm run check:porting -- --level PFL --stage ru,review` esce 0 | integrazione (Sera: S3 A, fail non convergente dopo 4+1 giri archiviato con residui scartati in <livello>-rejected-ru.md; D1 default, un commit per livello chiuso) | dip: T10.1, T10.2, T10.3 | R11 | par: seq | rollback: revert
- [x] T10.5 `human-ru` delle 9 unità PFL | 0,5h | verify: `npm run check:porting -- --level PFL --stage human-ru` esce 0 (rosso: 9 file assenti) | integrazione (Sera: D2 default, lettore modello e REVISORE: in attesa) | dip: T1.7, T10.4 | R12 | par: seq | rollback: revert

## F11 - Esposizione

- [x] T11.1 Gate completo su `ru` ancora nascosto: `node scripts/parity.mjs ru` senza righe `pending:`, `node scripts/validate.mjs ru`, `--level` A1..C2 e PFL con `ru,review,human-ru` | 0,25h | verify: `node scripts/parity.mjs ru | grep -c "pending:"` dà 0 (rosso: 38 sul commit di partenza) | integrazione | dip: F3-F10 chiuse | R8, R11, R12 | par: seq | rollback: -
- [x] T11.2 Togliere `hidden: true` dalla voce `ru`; test aggiornati (`LANGS` 6 codici, `pickLang(["ru-RU"])` → `"ru"`, `lang-ru.spec.js` apre in russo con `navigator.languages`); riga `<li lang="ru">` in `404.html`; `check_swversion --napraw` | 0,5-1h | verify: `node --test tests/unit/i18n.test.mjs` e `npx playwright test tests/dom/lang-ru.spec.js tests/dom/notfound.spec.js` (rossi: si aspettano 6 lingue), `node scripts/check_404.mjs`, `npm run check:porting -- --all` include `ru` ed esce 0 | e2e (Sera: D3 default, solo in locale, nessun push) | dip: T11.1 | R17 | par: seq | rollback: revert (il russo torna nascosto)
- [x] T11.3 `CLAUDE.md`: sei lingue nella descrizione, tabella Baseline rigenerata con `node scripts/baseline.mjs` | 0,25h | verify: `node scripts/baseline.mjs | grep "× 6"` presente e uguale alla riga di `CLAUDE.md` (rosso: `× 5`) | - | dip: T11.2 | R17 | par: seq | rollback: revert
- [x] T11.4 Click-through in russo a 375 e 1280 px (menu e selettore, benvenuto, lezione, ogni famiglia di esercizi, Ripasso, 5 minuti, Biblioteca, simulatore, Impostazioni, Privacy) con esito per controllo; `a11y-gate`; `contrast.spec.js`; correzioni di overflow se servono | 1-2h | verify: elenco dei controlli azionati con esito nel report di sessione, `npx playwright test tests/dom/contrast.spec.js` verde | e2e | dip: T11.2 | R17 | par: seq | rollback: revert delle correzioni CSS
- [x] T11.6 Correggere gli errori di russo trovati dal lettore modello nei campioni human-ru (B2, C1, C2, PFL, moduli): solo i rilievi concreti, poi un giro D8 per unità toccata e riarchiviazione S3; aggiornare il file human-ru con la correzione | 1-2h | verify: `npm run check:porting -- --level <L> --stage ru,review,human-ru` esce 0 per B2, C1, C2, PFL | integrazione (Mattina: Q10 A) | dip: T11.4 | R11, R12 | par: seq | rollback: revert
- [x] T11.7 Difetti a11y preesistenti di Q-A11Y: contrasto del "1" in Impostazioni ≥ 3:1 con caso in `contrast.spec.js`, select delle registrazioni senza taglio, lezione e privacy senza sforamento a 280 px | 1h | verify: `npx playwright test tests/dom/contrast.spec.js` verde col caso nuovo (rosso prima), `verify_responsive.mjs` su impostazioni/lezione/privacy catturati senza `x` | e2e (Mattina: Q11 A) | dip: T11.4 | R17 | par: ok | rollback: revert
- [?] T11.5 SIGNAL dopo il push dell'utente | 0,25h | verify: `curl -sf https://andreabonn.github.io/lerne-deutsch/assets/js/i18n.js | grep 'code: "ru"'` senza `hidden` e `npm run check:live` esce 0 | e2e (Sera: D4 default, richiede il push dell'utente: si parcheggia) (Sera: Q12 B, prima T11.6 e T11.7, poi il push dell'utente) | dip: T11.6,T11.7 + push dell'utente | R17 | par: seq | rollback: revert di T11.2 e nuovo push (Q: T11.6 e T11.7 sono chiuse: il branch feature/lingua-russa è pronto per il tuo push e la PR; dopo la pubblicazione rilancio il SIGNAL)
