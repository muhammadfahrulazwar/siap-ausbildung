# Independent review and device acceptance — V1.0 RC

This is an **open release gate**, not an approval. Automated grading, page rendering and axe scans do not establish linguistic correctness or accessibility for every user.

## Bilingual reviewer
- Download `siap-release-evidence` from the latest successful focused CI run; `siap-linguistic-review.json` contains stable IDs, source objects, Indonesian overlay, and reference forms. Generate locally with `node scripts/siap-review-packet.mjs`.
- Review every lesson context, exercise, vocabulary item, vocational module and exam skill. For each ID, check semantic accuracy, register, case/word order, accepted alternatives, distractor ambiguity, explanation relevance and level appropriateness.
- Mark each record PASS, FIX_REQUIRED or NEEDS_DISCUSSION, identify the reviewer and provide specific notes/corrections. Never mark approval solely from the automated inventory. Preserve original answer keys; if a source error is found, document separately and propose an explicit upstream correction.
- A qualified independent reviewer must sign off the reviewed commit and remaining issues. A revised commit needs re-review of affected records.

## Physical Android and assistive technology
Record device model, OS/browser version, network, commit, and observed evidence. Verify installation and offline restart; cold/warm loading on restricted network; B2 unit and assessment; FSRS review; all four exam skills; German voice availability; real recorded audio and TTS; document practice; backup/restore; explicit update and multi-tab warning; TalkBack reading order and announcements; font scaling 200%; landscape; keyboard and touch. Check that no control is clipped or hidden by sticky UI. Capture screen images only with fictitious data.
The CI Pixel 5 profile, 4× CPU throttle and restricted network are lab simulations, not a substitute for this checklist. CI axe scans and screenshots are supporting artifacts only.

## Merge/deploy
Keep the PR in draft until CI (both workflows), independent review and device acceptance are signed off. Deploy to a separately identified HTTPS preview if available before production. Verify public URL, manifest, service worker, each level, and offline update on the deployed version. Do not expose user drafts or change GitHub Pages production configuration just to simulate a release. Document previous commit and rollback plan. Final tag only after maintainer approval.
