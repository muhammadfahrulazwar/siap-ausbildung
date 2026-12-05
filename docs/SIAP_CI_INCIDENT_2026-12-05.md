# CI incident — 5 December 2026

## Observed failure
- Run 47516049261 (ca5c913): CI/gates failed in Code correctness.
- Run 47516412104 (c3aa56a): CI/gates failed in Code correctness; npm run lint / ESLint reported 100 errors (no warnings). All recorded errors were no-undef for browser, worker, or course globals, or no-unused-vars for unused catch bindings.
- Dependency installation and Chromium installation passed in both runs. The later data, unit, coverage, and browser checks were skipped; they must not be described as passed.
- Pages deployment is separate from CI.

## Remediation
Add narrowly scoped ESLint configurations for belajar browser scripts, belajar/sw.js, and localization/id overlays; declare the two app-specific global dependencies as readonly. Reuse the upstream unused-variable policy (catch bindings only; other unused variables remain errors).
No rule is disabled globally, no new directory is globally excluded, and no existing CI checks, thresholds, or test assertions are removed.

## Verification
The updated configuration passed a JavaScript syntax compilation check before commit. GitHub Actions must confirm the actual ESLint run and remaining gates. The incident is not closed until those results are observed.
