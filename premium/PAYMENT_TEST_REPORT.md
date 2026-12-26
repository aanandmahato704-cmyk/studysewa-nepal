# Payment acceptance report

## Verified automated baseline
Commit 1cb76f0c796f1c1d9d80687f4c1e00f97a2783bd: backend #104, preview regression #115 and live health #92 passed. Tests exercise PostgreSQL, HTTP authorization, price snapshots, signed callbacks with mocked provider status, replay, reconciliation, annual expiry and staff PDF isolation.

## Manual acceptance (not yet executed)
1. Open https://studysewa-nepal-premium.onrender.com/ and register a disposable test account. Never reuse a production password.
2. Owner configures an enabled sandbox material with a harmless PDF and an explicit test price. Check that unpublished material is not purchasable.
3. Sign in as student; open the material checkout. Confirm amount and test-only labeling. Continue only if the destination is the official eSewa sandbox host. Use current official sandbox credentials, never a real wallet or personal PIN.
4. Cancel once; confirm no PDF entitlement. Retry and complete a sandbox payment. Verify transaction history, receipt and PDF access. Record redacted transaction UUID and status, not credentials or session cookies.
5. Sign in with a second disposable account; confirm the first account's PDF and receipt are denied. Refresh the callback and confirm no duplicate entitlement.
6. Owner checks the sandbox ledger and reconciles any pending transaction. Verify that staff cannot open the ledger or financial export.
7. Repeat on mobile and desktop. Record browser, date, result and redacted evidence.

## Release blockers
Actual gateway acceptance, independent browser evidence, uploaded PDF malware scanning, merchant approval and explicit production authorization remain outstanding. Automated tests are not a substitute for these gates. No real transfers or production deployment permitted.
