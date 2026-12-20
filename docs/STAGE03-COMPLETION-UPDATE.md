# Stage 03 — Admin completion update

Base: the supplied Stage 03 Admin Update archives. Existing Android source and Stage 02 financial execution are not rewritten. The unresolved Stage 02 cancellation, refund, chargeback and migration work is not claimed complete. No Stage 04 development.

## Implemented source changes
- Admin dashboard renders authenticated logo/banner images and shows paginated scoped financial drilldowns for sales, loan balances and collections. Wallet KPI and date-filtered financed-sales count corrected. No device connectivity status is fabricated.
- Business files: owner- and record-bound AES-256-GCM protection with existing network-file encryption helper, production scanner requirement, tenant-scoped retrieval. Legacy unencrypted files are blocked from production download until explicitly migrated. No key, provider secret or uploaded document is included in the release.
- Active administrator session list, own-account security history, MFA-protected session revocation, web password change, MFA rotation using existing controllers, existing CSRF and authorization. Password/MFA changes invalidate sessions.
- Official provider profile and encrypted credential save/revoke forms use existing vault services. Credential presence is not provider verification; no enrollment, live lock, location retrieval or restriction is executed.
- Versioned financing plan form creates real proposed EMI/GST plans, uses existing native plan validation, supports explicit GST inclusive/exclusive B2C scope, fee, SKU, English/Hindi agreements, independent approval and retirement. Draft values are prefill only; existing approved-plan checks and financial commit flags are unchanged. No historic agreements/loans are rewritten.
- Business support contact, hours and display profile returned from owning business settings; frontend renders support information in live workspace. Optional bilingual in-app reminder text has a separate explicit publication operation, cannot replace verified amount/due date, and does not modify provider templates or consent checks.
- Offline demonstration bundle rebuilt, previous local demonstration mode is not a production data source.

## Setup and safe rollout
1. Back up MongoDB and preserve original encryption keys before migration. Install dependencies for each project (`npm install`); Node 22+ and MongoDB replica set required by backend.
2. Configure `NETWORK_FILE_KEY` (at least 48 characters, stable), and in production `NETWORK_FILE_SCANNER` (absolute supported scanner executable). For existing plaintext AdminFile rows, after backup, explicitly set `FC_ADMIN_FILE_MIGRATION=yes` and run `npm run files:encrypt-admin` on the backend. This is a migration command, not automatically performed. It uses conditional record updates; re-run after addressing any scanner errors. Do not rotate the encryption key without a separate migration plan.
3. Configure existing `DEVICE_VAULT_KEY` for provider credential storage. Provider live credentials and approval are separate. Keep financial commit flags disabled unless real commercial, compliance and deployment acceptance requirements are met.
4. Run frontend `npm run build`, backend `npm run test:integration` and verify admin session/MFA, document migration, provider vault, approved financing plan and dashboard flows against a real database before deployment.

## Verification and limits
- Backend Node unit/regression/isolated route-wiring: 277 passed, 0 failed. Backend JS syntax 213/213.
- Frontend Node unit/regression: 42 passed, 0 failed. TypeScript transpile syntax 48/48 (not type-check or production bundle). Offline browser regression ran against the bundled demo, not live database: passed.
- Frontend Vite production build attempted, blocked because Vite is unavailable. Backend HTTP integration attempted, blocked because Mongoose is unavailable. No live MongoDB transaction, actual MFA rotation, provider connectivity, SMS/Firebase delivery, or scanner operation has been asserted verified in this environment.
- Draft invoice footer and standalone business agreement draft are not automatically activated in legal invoices; approved versioned financing plan terms are the actual contract source, and existing invoice prefix/sequence integration remains. External provider notification templates remain provider-managed. Full statutory invoice applicability and live acceptance require real deployment verification. Device live status remains provider-dependent.
