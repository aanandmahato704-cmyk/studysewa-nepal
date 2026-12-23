# Premium release acceptance

Real payments must remain disabled. Use fictional accounts and generated images only; never transfer money or upload actual financial records.

## Browser acceptance (not yet certified)

- Student: register, log in, select multiple materials, submit a unique TEST reference, upload a generated PNG, reload and retrieve own evidence.
- Owner: configure fictional QR settings, upload and preview a generated image, replace and remove it. Verify upload buttons work under CSP.
- Owner: require evidence, create a new test order, change the setting, confirm the original order still requires evidence. Approve after upload; verify receipt and authorized test PDF access.
- Other student: verify direct evidence and receipt URLs for the first student are denied. Staff: verify owner settings, evidence review, commercial revenue and revocation routes are denied.
- Owner: export commercial CSV; verify test orders do not appear. Confirm no commercial grants are created by simulation. Check retention cleanup only on eligible synthetic fixtures in an isolated test database.
- Check mobile and desktop layout, keyboard navigation, error states and session expiry.

## Release gates

All CI workflows must pass, both premium Render deployments must report the same live commit, and the above authenticated browser checks must be recorded. Do not merge to production or enable commercial collection without separate authorization and payment verification integration.
