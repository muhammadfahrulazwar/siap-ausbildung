# Siap Ausbildung — development report: vocabulary and review

Status: preview; not a fully localized B2 course.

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
