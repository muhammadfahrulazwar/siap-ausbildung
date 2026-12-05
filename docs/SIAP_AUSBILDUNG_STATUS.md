# Siap Ausbildung — development and release status

Status: V29 beta candidate. All 106 main lessons and 28 unit assessments have Indonesian overlays. See the [release checklist](./SIAP_RELEASE_CHECKLIST.md) for acceptance and deployment gates. Earlier development notes are retained below.

## Completed in this batch
- The full 28-unit, 106-lesson index and 1,268 vocabulary entries are linked to Indonesian UI; original German terms and source order are retained.
- Search by lesson or vocabulary, add individual or whole-lesson cards, two-direction flashcards, reuse the upstream FSRS-6 algorithm, due-only sessions, daily goals, mistake notebook, and local backup migration.
- Text shell precache includes the four course datasets, FSRS, and new study code. Cache version advanced to v2. Navigation serves a consistent cached shell until a new worker activates. Original course remains separate.

## Executed checks (Code Mode JS, not a browser)
- JS syntax: app, study module, service worker compiled.
- Dataset: all 106 unique lesson IDs and 1,268 card positions loaded.
- Actual upstream FSRS: adding/dedup, first Good schedules 10 min, early grade blocked, next Good moves card to review.
- Mistake schedule and two-correct recovery; backup round trip; invalid schedule reset.
- HTML/cache manifest reference consistency.

## Not verified / remaining
- Device/browser end-to-end, offline playback, PWA installation after update, and deployment of this commit.
- Linguistic accuracy review; translation of full theory/dialogs/exercises and full original interface. Only title/vocabulary coverage is complete.
- Full placement test, original B2 four-module simulation, professional language expansion and final UX.
- Existing course and data licenses retained. No server, no account or external API.

## Practice update (V3)
- Added a 24-item conservative placement diagnostic (6 per level), six vocational roleplay/email tasks, and a short original B2 four-skill practice pack: 2 reading texts, 2 listening scripts, 12 comprehension questions, 2 writing prompts, and 2 speaking prompts with self-assessment. Listening uses available German recordings or device TTS; not official exam audio. No automatic writing/speech assessment.
- Added validated local placement results and rubrics to existing backup schema; added speaking practice timer and offline shell resources.
- Executed JavaScript syntax, dataset shape, placement recommendation, backup validation, cache inclusion checks in isolated JavaScript. Added unit and Chromium mobile-viewport tests for CI; execution results pending at commit time.
- Full translation of the original lesson theories, dialogues, exercises and complete B2 exam simulation remain unfinished. Prior CI lint fix passed lint and upstream unit/coverage gates; browser gates were still running when this batch began.

## Localized lesson engine (V4)
- Unit 1 complete Indonesian overlay is now loaded by the preview; four original lessons and one unit assessment (46 source exercises). Reuses upstream German keys and conjugation engine. Text matching ignores capitalization and accepts reference forms; speaking is explicitly unscored self-practice. Objective scores use a new key so the previous two-question detail score is not misrepresented as a full lesson.
- Source exercise types supported: mcq, multi, fill, trans-to-German, order, conj, gender, match, cloze, dialogue, listen, speak. Future untranslated target-language answer keys are rejected rather than silently graded incorrectly.
- Verified in isolated JavaScript: 46 exercises, 74 gradeable parts, answer index validity, correct/blank cases, source coverage, JS syntax and precache references. Unit and mobile browser tests added; actual CI for this commit not yet observed. V3 CI completed successfully.
- Remaining: translate and integrate other units, linguistic review, full B2 exam practice and final device testing.

## V4 CI hotfix (2026-12-05)
- CI run 47519649009 failed at Code correctness: ESLint reported two unused bindings (`plain` in `belajar/app.js` and `notice` in `belajar/localized.js`), zero warnings from ESLint. The remaining course, unit, mutation, coverage and browser gates were skipped for this run. Pages deployment run 47519648199 succeeded independently.
- Removed both unused bindings and the redundant `notice` property from the localized controller call. No lint rule, test assertion, or CI gate was disabled or changed. JavaScript syntax compilation passed for both edited scripts. The next GitHub CI run must confirm lint and all subsequent gates; full V4 validation is not yet established.

## A1 Unit 2 localization (V5)
- Added four complete Indonesian source lesson overlays plus the unit assessment: pronouns, introductions, sein/haben, numbers, professional titles, regular present and origin/location. Adapted contrastive explanations for Indonesian speakers, retained the original German exercise keys, and preserved overlay schema.
- Integrated the new unit into the home and course navigation; home lists available localized units dynamically. Added offline shell resource and cache version v5 (also picks up V4 hotfix).
- Executed exact overlay structure comparison (602 nodes) with the English source and grading validation for both complete units: 95 source exercises (49 new), 154 gradeable parts; reference answers accepted, empty answers rejected. Script syntax and precache references passed. Added a mobile browser cloze and assessment smoke test; actual CI results pending.
- Full localized theory/activities available for 8/106 main lessons (2/28 units). Remaining 26 units and independent linguistic review, B2 practice expansion, final UX and device QA are not complete.

## A1 units 3–4
- Indonesian overlays for preferences, food orders, accusative, negation, clothing, prices and demonstratives; original German keys retained. Eight additional main lessons and two assessments. Theory is a concise contrastive adaptation, not a word-for-word translation.
- Combined coverage: 4/10 A1 units, 16/40 A1 main lessons, 195 original exercises, 295 gradeable parts. Exact source shape and answer-key checks passed in isolated JavaScript; browser CI and linguistic review pending.

## A1 units 5–7 (V7)
- Added 12 main lessons and 3 original unit assessments: routines, time, modal verbs, frequency, transit, dative, directions, existence, restaurant orders and payments. Concise Indonesian adaptations preserve the source overlay shape and German answer keys; English-language answer choices are localized where needed.
- Combined coverage: 7/10 A1 units, 28/40 A1 lessons, 344 exercises and 512 gradeable parts. Source schema, key acceptance, blank rejection and precache consistency verified in isolated JavaScript. Browser CI and independent language review pending.

## A1 content completion (V8)
- Added units 8–10: family and character, comparatives, free time, weather, ongoing actions, invitations, Perfekt with haben/sein, chronological narratives and final A1 review. Twelve main lessons plus three assessments use Indonesian contrastive adaptations. Original German exercise answer keys retained.
- New batch: 154 exercises (15 speaking items unscored), 216 gradeable parts tested in isolated JavaScript. Exact source overlay structure, reference answer acceptance, blank rejection, choice index bounds, coverage and cache inclusion passed. Previous units 1–7 were tested in V7 (344 exercises, 512 parts). Combined expected coverage: 10/10 units, 40/40 main lessons, 10 assessments, 498 exercises, 728 gradeable parts. Full combined test updated for CI but not rerun in this execution.
- V7 Pages deployment succeeded; CI still running when checked. V8 deployment and CI not yet verified. Independent language review, full A2–B2 localization, complete B2 exam preparation and final UX/device QA remain.

## A2 units 1–4 (V9)
- Integrated 16 main lessons and four assessments. Source-shaped concise Indonesian adaptations of objectives, theory, prompts, examples, dialogues and vocabulary; German keys retained. Feedback uses concise lesson-level rules and reference answers, not a verbatim translation of each source rationale/hint. Independent linguistic review and detailed per-item feedback refinement remain.
- 200 new exercises (20 unscored speaking), 309 answer parts checked against reference keys in isolated JavaScript, source shape and cache manifest passed. Combined CI assertions updated for 698 exercises, 70 main/assessment IDs; browser/CI results pending. V8 Pages succeeded; CI still running at start.

## A2 units 5–6 (V10)
- A1 V8 CI and Pages passed. A2 V9 Pages passed; CI failed at lint on unused isTest in scripts/id-a2-builder.mjs. Removed that unused binding without changing any lint rules or gates.
- Added 8 main lessons and 2 assessments: adjective endings, two-way prepositions, compounds, polite repair requests, indirect questions, formal email, man and meeting connectors. Indonesian concise adaptation preserves source structure and German keys. Feedback uses lesson-level rules and reference answers rather than full source rationales.
- 100 new exercises (10 unscored speaking), 139 answer parts tested in isolated JS, overlay structure and precache consistency passed. A2 now 24/32 main lessons; combined regression target 798 exercises. CI/browser and independent language review pending.

## A2 content completion (V11)
- Corrected the bridge to load A2 source units. CI #14 passed unit tests with the original 798-exercise target; full CI result not yet confirmed at authoring time.
- Added Units 7–8 (8 lessons and 2 assessments, 105 source exercises) covering celebrations, invitations, regional customs, adverbs, future plans, tenses, cases and subordinate clauses. Source-shaped Indonesian adaptations validated by the authoring helper; original German core untouched.
- Expected combined coverage: 18 units, 72 main lessons, 18 assessments, 903 source exercises. Updated regression targets upward and added A2 mobile browser test. Full CI and independent linguistic review pending. Preview cache advanced to v11.

## B1 content completion (V12)
- Added all four B1 units: 16 main lessons, four unit assessments, 203 original exercises. Covers hypothetical conditions, opinions, fixed prepositions, relative clauses, administration, passive voice, contracts, media and argumentation. Indonesian contrastive adaptations were checked against source overlay shape; original core answer keys unchanged. Contract examples teach language, not universal legal rules.
- Bridge, HTML and offline cache now load B1; cache v12. Combined regression target increased to 1,106 exercises, 22 units, 110 lesson/assessment IDs. Added B1 availability and mobile-browser grading tests. A2 CI #15 passed unit, mutation and coverage gates; browser gate was still running at last check. B1 full CI and independent linguistic/device review pending.

## B2 content completion (V13)
- B1 CI #16 completed successfully, including unit, mutation, coverage and browser gates.
- All six B2 units authored: 18 main lessons, six assessments, 252 source exercises. Covers past Konjunktiv II, conditionals, advanced passive, narrative tense, n-declension, debate, reported speech, and concession. Source-shaped adaptation preserves German core and answer keys; explanations are concise, not verbatim translations.
- Bridge, HTML and offline cache now include B2 (cache v13). Combined regression target is 1,358 exercises, 28 units and 134 lesson/assessment IDs (106 main lessons and 28 assessments). Added B2 availability and mobile browser tests. Full V13 CI and independent linguistic/device review pending.

## Phase 2 — curriculum quality baseline (V14)
- Compared Indonesian overlay keys, field types and array lengths against English source overlays for all 28 units. No structural mismatches found. Reviewed the ten translated MCQ option lists against source ordering; unchanged German choices remain unchanged. These checks validate structure, not complete semantic accuracy.
- Fixed cloze tasks so their Indonesian meaning is visible before answering, with numbered blanks. Dictation translations remain hidden until feedback. Per-part feedback now identifies correct and incorrect entries, submitted answer and references, and flags capitalization without changing existing lenient scoring. Corrected the mistake notebook description to reflect its actual single-choice-only scope.
- Added automated full-overlay parity and reviewed-option-order checks, all-alternative answer acceptance and wrong-answer rejection, cue/feedback unit tests, and mobile cloze feedback test. Cache v14. V13 unit, mutation and coverage gates passed; browser test was running at last check. V14 full CI pending.
- Remaining Phase 2: independent bilingual linguistic review, more specific rationales for each question, broader mistake-review exercise support and pedagogical/device validation. The overall course is a learning resource, not a validated proficiency certification.

## Phase 2 — retrieval practice and error review (V15)
- All objective localized exercise formats can now enter the mistake notebook and be revisited in their original format with the same source keys: mcq, multi, fill, translation, word order, conjugation, gender, matching, cloze, dialogue and dictation. Speaking remains self-practice. Review references store only lesson/exercise IDs and scheduling metadata; existing valid legacy single-choice mistakes migrate without losing counts.
- The same input renderer and feedback engine serve lessons and mistake reviews; missing/invalid inputs do not advance schedules. A correct review becomes eligible again after one day, and two spaced correct answers mark recovery. Correct answers before the due time no longer advance the streak. Existing 400-entry cap retained.
- Added full-curriculum reviewability, migration, scheduling, rejection and browser cloze-review regression tests. Cache v15. V14 unit gates passed; latest CI pending. Independent bilingual review and comprehensive individualized rationale review remain release QA tasks; the review system does not validate unrestricted translations or speech.

## Phase 2 — B2 question-specific rationale review (V16, batch 1)
- Reviewed all 252 B2 prompts and source reference forms; replaced 242 existing explanation fields with question-specific Indonesian grammar/usage notes. Ten matching/dialogue tasks lack a source rationale field and retain their original shape; per-part reference feedback remains available. Corrected selected reported-speech time expressions and removed residual English direct-speech cues. No German core or option ordering changed. Independent bilingual review remains pending; no claim of exhaustive semantic certification.

## Phase 2 — B1 question-specific rationale review (V16, batch 2)
- Reviewed all 203 B1 prompts and source answer references; replaced 189 rationale fields with question-specific Indonesian notes. Fourteen source tasks lack a rationale field and retain per-part feedback. Corrected selected translation nuances. Source answer keys and option indices unchanged. Offline cache bumped to v16 for B1/B2 corrections. Full CI and independent review pending.

## Phase 2 — A2 units 1–4 rationale review (V17, batch 3)
- Reviewed 200 A2 exercise prompts and source references, replaced 185 existing explanation fields with individual Indonesian notes; 15 tasks without source explanation fields retain original structure and per-part feedback. Updated a seaside translation. No German answer keys or option ordering changed. Cache v17; CI and independent bilingual review pending.

## Phase 2 — A2 units 5–8 rationale review (V18, batch 4)
- Reviewed 205 additional A2 exercise prompts and reference forms; replaced 188 existing explanation fields with question-specific notes. 17 source tasks lack a rationale field and retain their source shape and per-part feedback. All 405 A2 exercises have now received a rationale review. Across A2–B2 the reviewed count is 860 of 1,358. Core answers and choice order unchanged. Cache v18. Final CI and independent linguistic review pending; A1 rationale audit remains.

## Phase 2 — A1 units 1–3 rationale review (V19, batch 5)
- Reviewed 145 A1 source prompts, reference forms and existing rationales; refined 59 rationale fields, retained adequate existing individual notes and original no-rationale fields. Clarified Torte translation, greeting/grammar nuance, and A2 Wohnungstür rationale. No source answer keys or option ordering changed. Cumulative rationale review: 1,005/1,358. Cache v19; CI and independent linguistic review pending. A1 units 4–10 remain.

## Phase 2 — A1 units 4–6 rationale review (V20, batch 6)
- Reviewed 150 additional A1 source prompts, reference forms and Indonesian rationale fields. Replaced 140 existing explanations with question-specific notes about predicative adjectives, clothing, word order, time, modal verbs, transport and location. 10 tasks lack a rationale field in the source and retain their shape. Clarified one clothing translation to match the source verb. No German answer keys or choice indices changed. Cumulative rationale review 1,155/1,358. Cache v20. CI and independent review pending.

## Phase 2 — A1 units 7–10 rationale review (V21, batch 7)
- Reviewed 203 additional A1 exercise references and prompts, revised 185 rationale fields; 18 tasks retain source shape without a rationale field. All 1,358 exercises across A1–B2 have now received a first-pass rationale review. German core answers and choice order unchanged. Cache v21. Full CI and independent bilingual review remain release gates; first-pass review does not constitute independent certification.

## Phase 3 — Ausbildung Preparation Center (V22)
- Expanded the original six vocational scenarios to 18 modules across four tracks: applications/documents (5), interviews/telephone (3), workplace communication (6), vocational school/administration (4). Added CV and cover-letter practice, vacancy reading, document follow-up, strengths/examples, clarification, handover, absence communication, feedback, schedules, contract terminology and office appointments.
- Each module includes four bilingual phrases, task, German model or reading example, Indonesian explanation, practical tips, four self-assessment criteria and four objective questions with individual feedback. Totals: 72 objective questions, 72 bilingual expressions, 72 self-check criteria. Existing scenarios and draft keys preserved. All examples are fictional and do not constitute legal, visa or employment advice.
- Reused the quiz engine and local backup-compatible state. Track and module progress separates best quiz result from self-checks; target requires at least 3/4 correct and all four criteria marked. Free text/speech remains self-assessed; no automatic language certification. No new server or external dependencies. Cache v22.
- Added content, progress, render, and browser persistence regression tests. V21 CI passed unit tests when checked; full V21/V22 CI and independent bilingual/device review pending.

## Phase 4 — Exam Preparation Center (V23)
- Introduced five original timed mini-practice packs (one A1, A2, B1 and two B2). Each has two reading passages, two listening scripts, six questions per objective skill, a writing task and a speaking task. Across all packs: 60 objective question slots, 10 open tasks, 20 text/script slots. Of these, 48 questions and eight open tasks are new; the first B2 pack reuses the earlier mini-practice material. The existing untimed B2 practice and its saved progress remain intact.
- Reading/listening sessions permit answer changes, count unanswered items as zero, submit automatically after a wall-clock deadline, withhold answer explanations and listening transcripts from the visible UI until submission, and retain the latest submitted result locally (including backup validation). Leaving/reloading cancels the active session without replacing the previous result. Listening uses device TTS where recordings do not exist; users can test audio, but the application does not verify listening conditions.
- Writing/speaking provide independent self-review checklists, practice timers, saved drafts and examples; writing includes a word counter. No automatic speech/writing score, no composite pass grade, and no claim of official format/duration or CEFR certification. These are short practice sessions, not full-length official mock examinations.
- Added data, grading, timing, backup and render checks plus mobile-browser tests for submission, timeout, transcript reveal and draft persistence. Offline shell cache v23. V22 unit tests passed at last inspection; V21 browser tests were still running. Full V23 CI, audio on actual devices, and independent linguistic/pedagogical review remain open.

## Phase 5 — product UX, accessibility and offline foundation (V24)
- Replaced introductory-first home with curriculum-first dashboard showing actual objective lesson/assessment progress for the selected level; per-level resume remembers last main lesson, otherwise suggests unfinished lesson. Intro material retained in a disclosure. Added responsive unit grid, icon navigation with visible labels, theme control (system/light/dark), network indicator, storage-failure warning, keyboard skip link, jump-to-exercise, named progress indicators and scrollable grammar-table region. Kept original navigation labels, saved data keys and learning content.
- Fixed visual selection for timed exam choices; removed redundant inline styles blocked by preview CSP. Improved tap targets, narrow layouts, safe-area spacing, audio overlay clearance, focus and reduced-motion handling. Theme/resume state is validated and included in existing JSON backup.
- PWA shell v24 adds UI helper to precache, requests fresh responses during install, handles explicit waiting-worker update, and only intercepts known shell assets and audio (plus scoped navigation). Network and cache statuses separate; offline audio still conditional. Manifest supports landscape and shorter app label. Added unit helper tests, mobile resume/theme/focus tests, light/dark axe tests and actual service-worker offline navigation test. Isolated JS helper and syntax checks passed. Full browser/axe/PWA CI and real-device checks pending; no visual screenshot review claimed.

## Phase 6 — release candidate hardening (V25)
- Added storage conflict detection on external writes and before each save; stopped autosaving over unreadable data, retained unsaved tab state for export, made confirmed recovery persist before replacing in-memory state, validated backup object shape and size. This is best-effort conflict protection, not atomic cross-tab synchronization or merging.
- Added targeted Indonesian release workflow without modifying full CI, backup/conflict browser regressions, storage unit tests, Indonesian user manual and explicit release checklist. Cache v25. V24 lint/data/overlay/precache/unit gates passed at inspection; no complete CI/browser result or human/device approval claimed. Candidate is not a release tag and main remains untouched.

## Final QA — release gate correction (V25 QA1)
- CI focused run [#1](https://github.com/muhammadfahrulazwar/siap-ausbildung/actions/runs/47575829387): lint and all 23 unit regressions passed; 19 of 20 Chromium tests passed, including all existing A1–B2 lesson navigation/grading tests, CV and mini-exam flows, storage conflict/recovery and both axe dashboard themes. The remaining offline test failed before going offline: it hard-coded cache v24 although the actual release was v25.
- Fixed this test to derive the exact cache name and manifest from the shipped worker; strengthened it to require every precache entry, retained the B2 assessment and exam navigation offline checks. Added a real two-release service-worker update regression exercising explicit acceptance, old cache cleanup, reload, retained level/theme, and offline reload after update. Added an Indonesian shell inventory/size report to the focused release workflow. No scoring threshold, feature coverage or full CI gate reduced. New tests still need CI execution. No physical-device, independent linguistic, or public deployment verification claimed.

## Final QA — comprehensive follow-up (V26)
- Verified focused CI run [#2](https://github.com/muhammadfahrulazwar/siap-ausbildung/actions/runs/47576230431): 23/23 unit and 21/21 browser checks passed, including real offline and service-worker update tests, 320px navigation and both dashboard axe themes. Full CI #31 passed lint, data, overlay, precache, unit, mutation and engine coverage; browser stage was still running at inspection. Shell inventory: 76 requests, 75 unique files, 1,924,215 raw bytes excluding recordings. Not network transfer size or measured device latency.
- Independently compared Git tree object IDs: data/ tree dc26f3425da0e4e9a4197d2973ed819b2e7b46e4 identical on main 88d70ca7 and QA1 4d592e8b; original data/core tree 000c919fdf9a3bec9cdc82d446bc63c69f710727 unchanged. 
- Found and addressed three further UX/data risks: explicit PWA update no longer auto-reloads an unsaved/conflicted requesting tab; other open tabs get a visible update warning rather than silently running stale UI. Export compact JSON to avoid the pretty-printed backup growing beyond the 2 MiB import limit for persisted state. Timed exam option presentation is shuffled per attempt, retaining canonical index scoring and saved results. Clarified general quiz completion wording and preserved multi-line model formatting.
- Expanded regression coverage: all 134 localized lesson/assessment pages must render in Chromium with the fixed original level exercise totals; all 18 vocational and 20 exam skill pages must open. Added shuffle and multi-tab update checks. Cache v26. New checks need execution; independent linguistic, physical Android, measured device performance and release approval remain open. Existing conflict detection remains best effort, not atomic cross-tab locking. Unsaved oversized drafts may still require separate manual copying rather than restoring as one file.

## Final QA2 — V27 validation and independent acceptance preparation
- V26 focused run [#3](https://github.com/muhammadfahrulazwar/siap-ausbildung/actions/runs/47576680634) passed 24/24 unit tests and 26/26 browser tests. All 172 page-render checks and original exercise totals passed, including multi-tab PWA update. Shell 1,925,690 uncompressed bytes, excluding recordings. Full CI #32 had passed through unit tests at inspection; later gates were not yet complete.
- Second-pass corrections: expanded the B2 writing model to meet its own practice target, including the untimed original. A2 final review rationales now explain all accepted weil/da/denn alternatives while preserving source answers.
- Added light/dark axe checks for lesson, CV, timed exam, result and settings, keyboard/landscape checks, screenshot artifacts and a constrained Pixel 5 Chromium lab test (150 ms latency, 200 kB/s download, 4× CPU throttling, cold load, cache readiness, offline reload, level switch and lesson navigation). The lab is not physical Android. New QA2 tests require execution.
- Added independent reviewer inventory generator and human acceptance protocol. Every inventory record starts UNREVIEWED. No false claim of independent review, physical device test, deployment or release approval. Cache v27.

## Final QA3 — V28 keyboard and loading improvements
- V27 focused run [#4](https://github.com/muhammadfahrulazwar/siap-ausbildung/actions/runs/47577120885): 24/24 unit, 29/30 browser passed. Both extended axe theme scans and the constrained mobile test passed; the keyboard check failed because initial render focused main and skipped the first tab stop. The independent inventory generator ran successfully (28 units, 134 lesson/assessment contexts, 1,358 exercises, 1,268 vocabulary entries, 18 vocational and 20 exam skill records), still UNREVIEWED.
- V27 Pixel 5 Chromium emulation, 4x CPU slowdown, 150 ms latency and 200,000 bytes/s download: cold 21,043 ms, post-cold cache wait 94 ms, offline reload 660 ms, level switch 92 ms, lesson open 158 ms. Real Android remains untested.
- V28 keeps natural initial focus order, explicitly focuses main when skip link is activated, and retains focus movement after user navigation. Changed eager classic scripts to ordered defer in head. Moved 14 supplementary reading/writing/phonetics assets behind an on-demand loader (56 eager scripts including the new loader, down from 69). Core curriculum, answer keys, practice, recorded audio index and backup behavior remain unchanged. All lazy assets remain precached. Loader deduplicates concurrent requests, preserves successful files on partial failure, offers retry, and ignores completed navigation from another page.
- Added loader unit tests, browser regressions for on-demand requests/retry/navigation, and offline access to all supplementary tabs. Shell inventory now verifies lazy resources and reports their raw bytes. Cache v28. V28 timing and browser results not yet confirmed; no measured speedup claimed until CI runs.

## Final QA4 — V29 beta candidate

- V28 full CI passed its pre-browser gates and 492 of 493 browser tests. Focused CI passed 25 unit and 32 of 33 browser tests. Both workflows hit the same stale assertion for the reading page. V29 checks the exact Indonesian heading, “Membaca & mendengarkan”, and retains the content and request-count assertions. [Full V28 CI](https://github.com/muhammadfahrulazwar/siap-ausbildung/actions/runs/47577584732) · [Focused V28 CI](https://github.com/muhammadfahrulazwar/siap-ausbildung/actions/runs/47577584762).
- The first playback loads the recording index and helper in dependency order. Both remain in the text shell for offline access. The loader retries a failed request on the next playback, and phonetics continues to require a recording. The browser regressions cover first playback, reuse, offline playback and fallback with a simulated German voice.
- Under the same local Chromium 156 profile, median cold startup improved from 10,154 ms to 9,611 ms across three fresh contexts per revision. Each used Pixel 5 emulation, 150 ms latency, 200,000 bytes/s download, 75,000 bytes/s upload and 4× CPU throttling. Offline reload medians were 692 and 587 ms, level switching 157 and 181 ms, and lesson opening 294 and 298 ms. The first audio action now loads two scripts totaling 97,911 raw bytes. The full text shell holds 76 unique files and 1,929,675 raw bytes.
- Local V29 checks passed all 35 Indonesian browser cases, 25 Indonesian unit tests and the 172-page curriculum, vocational and exam audit. The independent inventory contains the same release scope and still awaits human review.
- GitHub Pages serves V28 from `localization/id-v1`. Review and test V29 from a separate PR head. Public promotion, physical Android and TalkBack acceptance, and independent bilingual sign-off are open.
