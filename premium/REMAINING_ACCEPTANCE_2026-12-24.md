# Premium acceptance evidence — December 24, 2026

Base deployed commit: 6fa4bf3ac4ae5d41525daa1cc7db8d003f229e8c. Both premium Render services were observed live at this exact SHA (frontend deploy dep-dcm1k1jl550s73d9dri0 and backend dep-dcm1k1jl550s73d9drk0). Real payments remain disabled.

## Verified against the deployed source locally

Using disposable PostgreSQL 17.12 and generated fictional images and PDF fixtures, with all database and HTTP endpoints on loopback:

- Automatic startup cleanup removed exactly 100 of 105 eligible test-evidence images older than 30 days. A second application startup removed the other five. Old unexpired pending evidence and recent expired/reviewed evidence remained. Synthetic commercial transaction and revoked entitlement records remained unchanged.
- Expired student order displayed as expired; late evidence upload and owner approval were rejected (404 and 409). Expired PDF and receipt access were denied. A valid pending control order uploaded evidence, approved and unlocked its test PDF.
- A custom-format pg_dump restored into a second empty database via pg_restore. All 27 public table counts, deterministic entire-row hashes, and sequence values matched. Restored login, approved PDF and receipt access worked; expired PDF stayed locked.

## Small owner-review UI correction

The original owner page was still offering an approve button on expired orders, although the underlying handler correctly rejected it. The accompanying patch displays the expired status, removes that approve control and retains rejection as a closure option. The complete synthetic acceptance replay passed again including the owner page assertion; all 9 existing application tests also passed on a distinct isolated database.

The corrected accounts.cjs SHA-256 was ba74558a015fbbe3562ac650665651a9d5e5635f44afc8b9a9f133363ddb13e9. Final replay completed 2026-12-24 07:13:33 UTC. No live database rows were read, backed up, changed or restored by this exercise.

## Reproduce

The CI workflow runs the new automated test using two fresh, disposable local PostgreSQL databases named premium_isolated and premium_restore. It requires the explicit SYNTHETIC_ONLY=1 flag, refuses non-loopback hosts and checks both databases are empty before migrations. Set DATABASE_URL and RESTORE_DATABASE_URL only to these disposable databases, set TEST_ROOT to a temporary absolute directory, and run `node remaining-acceptance.cjs` from premium/. Use the same PostgreSQL client major as the local server. The CI job routes pg_dump and pg_restore through the isolated service container, avoiding runner/server version drift. PG_BIN is optional when pg_dump/pg_restore are on PATH. Never use production or Neon credentials here. Remove the test dump and the two databases afterward; no real customer data should be present.

## Limitations

Existing Chromium acceptance (run 51413136914) isolates fictional checkout, mobile layout, commercial CSV isolation and owner revocation. This exercise verifies the narrowly identified retention, expiry and logical restore gaps. The retention timer runs at process startup and hourly while running; Render free services may sleep, so it is not a guaranteed wall-clock cleanup job during sleep. Actual Neon recovery configuration, backup retention and a real-project restore remain unverified. No actual eSewa provider completion or commercial payment was attempted or enabled. New code is staged separately from the deployed premium branch pending review and no-cost deployment confirmation.
