# Lok Sewa validation

Local run on 28 December 2026 against the draft changes from base branch head b60920a4. No production systems contacted by the test suite.

| Check | Local outcome |
| --- | --- |
| python scripts/test-loksewa.py | Pass. 41 inventoried resources, 157 mapped topics, 242 original MCQs and 10 written prompts. 11 PDFs, 181 pages. |
| node --check bagmati.js | Pass |
| node scripts/test-loksewa.cjs | Pass. Playwright with headless Chromium 158, viewport widths 360 and 1280. |
| node scripts/test-site.cjs | Pass. Existing 225 notes and generated PDFs, 500 general-site MCQs, inline scripts and sitemap references. These counts are separate from the Bagmati bank. |

## Evidence and limits

- The static test checks the numbered outline, topic references in both directions, unique stems and IDs, four distinct options, answer bounds, selected answer keys, short or missing explanations, repeating answer cycles, section totals, internal links and register fields. The source registers have zero authenticated records. A schema check cannot establish provenance.
- Files in the manifest have exact byte counts and SHA-256 digests. PDF checks parse and render each page with PyMuPDF, check for readable text, contrast and replacement glyphs. These tests cannot guarantee every diagram or equation is legible.
- Browser checks load the branch files through Playwright's local request interception. External requests are blocked. Tests exercise home navigation, track filtering, keyboard responses, print text, the downloaded workbook hash, saved goals and legacy completion, invalid targets, corrupted storage, storage denial, repeated exam draws, all-correct and all-wrong scoring, mixed answers and skips, retry, deadline on reload, timed written submission, self-scoring, and opening every HTML resource at both widths. Clock jumps simulate expiry. The browser test does not wait 270 minutes.
- The first intercepted PDF navigation canceled. The download now uses a validated PDF blob with a direct-link fallback. Both widths passed the saved-file digest check after the change.
- Local evidence does not cover live network delivery, full screen-reader review, physical phones, Safari or Firefox. No independent academic sign-off. The original workbook is still an introductory snapshot. Print the online notes for expanded coverage.

## Reproduction

Install PyMuPDF 1.26.6, Poppler command line tools, a Devanagari font and Playwright with Chromium. Run the commands in the table from the repository root. Set CHROME_BIN only when selecting a local Chromium executable. Refresh the digest inventory with `python scripts/test-loksewa.py --refresh` after an intentional resource change, review the diff and run the validation again. Never use refresh in CI.
