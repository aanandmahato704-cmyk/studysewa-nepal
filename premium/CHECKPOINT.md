# Premium release checkpoint
Real payments disabled. Main branch must not be merged. No paid resources.
## Verified evidence
- Render deployment dep-dcl7nr67bikc73avonn0 live at feb6d5143a8a1b980bfd7d7f97887962a6fa2710.
- DATABASE_URL and ESEWA_TEST_SECRET names configured; values not inspected.
- Build logs show only node --check server.cjs, not dependency installation or runtime tests.
- CI workflow committed at 56da7252b122f8e6ebb5e246a60b99dcfe57add9; no push runs returned at first query.
## Implemented, not yet verified
- schema, database module, password hashing, session tokens, account routes, transactional test review, offline admin bootstrap.
## Release gates
- [x] Set Render build command to npm install --ignore-scripts --no-fund && env -u DATABASE_URL npm test.
- [ ] Verify database health and migrations; test persistence across restart.
- [ ] Run CI and inspect all test outcomes; add full HTTP integration tests.
- [ ] Securely provision admin; no public bootstrap endpoint.
- [ ] Add password recovery, durable rate limiting, audit logs, admin content and user management.
- [ ] Inspect actual notes, import only verified original content into protected storage; no public direct file bypass.
- [ ] Integrate frontend account links and mobile testing.
- [ ] Verify sandbox gateway and full approval/rejection journeys.
- [ ] Review security and backups; explicit owner authorization required before any real payment activation.


## Verified subsequent checks
- Commit 9e3ea5f fixed store fixture path; both workflows passed.
- Commit d889c9c added HTTP account integration tests; runs 51073240336 and 51073240278 completed successfully. Tests use isolated PostgreSQL, not Neon. Live database remains unverified.

- Runs 51075150495 and 51076302811 passed: password rotation, pricing, draft purchase protection, rejected payments. Admin text draft editor added in 064e933; targeted tests added in 804f56b, results pending. PDF uploads and recovery remain outstanding. Live Neon not verified.

## Live verification
- Render free backend deployed commit 6089690, deployment dep-dcl85flv3puc73fi6rbg live. Correct npm install build command confirmed.
- Live health workflow 51076793833 passed: database connected and real payments disabled. Migration and restart persistence still require verification.
- CI 51076503911 passed including draft editor tests.

## Latest execution
- Student navigation integrated in c3b7944; CI 51077166478 passed.
- Recovery schema 8835420 passed CI 51078166192 and live health 51078166319. Recovery interface not implemented; previous tool rejected update. Repeatable migration and recovery table assertions added in 3847510, pending CI.
- Render free plan and corrected build command reconfirmed. Remaining master scope includes secure admin provisioning, recovery, audit, protected PDF storage, verified comprehensive curricula and PYQs, nationwide notices, mobile browser checks, persistence and release gates. Continue independent tasks; never enable real payments or merge main.

## PDF library progress
- Private PDF storage, admin-only draft upload, browser upload form, entitled downloads and native inline PDF viewing implemented. Limit 5 MiB; basic signature checks only, not malware scanning.
- Latest reader test commit 8d10f804420814ad9bf62fe29286e08efa02f1d0. Workflow results: [{"name":"Premium preview regression","status":"completed","conclusion":"success","id":51088772200},{"name":"Premium live health","status":"in_progress","conclusion":null,"id":51088772007},{"name":"Premium checks","status":"in_progress","conclusion":null,"id":51088772070}]
- Next: actual syllabus-verified original content, secure admin provisioning, browser acceptance tests and persistence checks. No real payments or main merge.

## eSewa sandbox checkpoint — 2026-12-22
- Persistent gateway ledger, signed callbacks, provider status checks, unique references, student-linked orders, private student history and administrator-only ledger implemented.
- Concurrent schema migration race fixed with transaction advisory lock.
- Verified student subject orders unlock an isolated original sample lesson, not commercial material entitlements.
- Tested commit 26dc633f5191e22dbf65714b4f4008d4b7f13e1e: checks 51103294547, regression 51103294441, health 51103294717 all success. Render backend deployment dep-dcl9t7go1q8c738scfm0 live at exact commit.
- Tests use synthetic verified database records; actual provider checkout completion not yet observed. Next: actual sandbox acceptance, material-specific price snapshots and separate test entitlements, owner provisioning, merchant eligibility and production authorization. No real payments, no main merge, no PR #3 changes, no additional expenditure.

## Material-specific checkout milestone
- Opt-in sandbox catalogue, admin controls, authenticated checkout, server price snapshot, verified order-bound PDF reader, private purchase history links implemented.
- PDF authorization tests passed at 7039aef19fc78cb10c46687cf48763cdf2b16416 (checks #63), completion navigation passed at 0d04e3880edd42e57c4c29246af9885bb31c4fc7 (#64).
- Latest HTTP integration tests at 75439fec502cde6dde3681489e2021a2d50fa23f simulate provider status, signature and amount tampering, and replay. Regression #78 and health #55 passed; checks #67 pending at inspection. Render dep-dcla19jp4sls73b5gstg live at exact commit.
- Acceptance procedure: register a dedicated test student, sign in, select an explicitly enabled test material (admin must provision a noncommercial PDF), verify displayed price, submit only official eSewa sandbox credentials, return to purchase history, read the PDF, verify another student cannot access it. Record provider reference and result without storing credentials. No real payment or production activation.
- Interactive browser capability not available in current tool set; actual gateway acceptance remains unverified. Do not mark complete based on simulated tests.
