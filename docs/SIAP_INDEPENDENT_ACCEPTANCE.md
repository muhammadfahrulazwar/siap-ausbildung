# Independent review and device acceptance — V1.0 RC

V29 is awaiting independent bilingual review and physical-device acceptance. Use automated grading, page rendering and axe results as supporting evidence for those reviews.

## Bilingual reviewer
- Download `siap-release-evidence` from the latest successful focused CI run; `siap-linguistic-review.json` contains stable IDs, source objects, Indonesian overlay, and reference forms. Generate locally with `node scripts/siap-review-packet.mjs`.
- Review every lesson context, exercise, vocabulary item, vocational module and exam skill. For each ID, check semantic accuracy, register, case/word order, accepted alternatives, distractor ambiguity, explanation relevance and level appropriateness.
- Mark each record PASS, FIX_REQUIRED or NEEDS_DISCUSSION, identify the reviewer and provide specific notes/corrections. Never mark approval solely from the automated inventory. Preserve original answer keys; if a source error is found, document separately and propose an explicit upstream correction.
- A qualified independent reviewer must sign off the reviewed commit and remaining issues. A revised commit needs re-review of affected records.

## Physical Android and assistive technology
Record device model, OS/browser version, network, commit, and observed evidence. Verify installation and offline restart; cold/warm loading on restricted network; B2 unit and assessment; FSRS review; all four exam skills; German voice availability; real recorded audio and TTS; document practice; backup/restore; explicit update and multi-tab warning; TalkBack reading order and announcements; font scaling 200%; landscape; keyboard and touch. Check that no control is clipped or hidden by sticky UI. Capture screen images only with fictitious data.
The CI Pixel 5 profile, 4× CPU throttle and restricted network are lab simulations, not a substitute for this checklist. CI axe scans and screenshots are supporting artifacts only.

## Merge/deploy
Keep the PR in draft until both workflows pass and independent review and device acceptance are signed off. Use a separate HTTPS origin for candidate testing with fictitious drafts. On the approved public deployment, verify the URL, manifest, service worker, each level and the offline update. Follow the [beta plan and rollback procedure](./SIAP_RELEASE_CHECKLIST.md). The V1.0 tag requires separate maintainer approval.
