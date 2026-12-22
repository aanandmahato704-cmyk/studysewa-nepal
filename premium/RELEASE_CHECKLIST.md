# Premium release checklist

Verified baseline: 7fa7640392c8734b696bc8c9e5c74f3ec0070fb0. Both Render previews live on this commit.

- [x] Backend checks #100
- [x] Preview regression #111
- [x] Live health #88
- [x] Staff slots, pending notes, PDF upload and owner review automated tests
- [x] Package snapshots and annual expiry automated tests
- [ ] Independent browser acceptance
- [ ] Genuine eSewa sandbox transaction
- [ ] Malware scanning for uploaded PDFs
- [ ] Merchant eligibility and production credentials verified
- [ ] Explicit owner release authorization

Simulated provider responses do not establish real gateway acceptance. Production merge and real payments remain disabled. Staff accounts must be assigned by the owner. PDF limit 5 MiB; annual access 365 days after verification.
