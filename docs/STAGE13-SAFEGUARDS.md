# Stage 13 — Device Action Integration & Customer Safeguards

Base: Stage 12 Local Status Update plus recovered, unarchived Stage 13 source. Android and the offline presentation bundle are not changed. The existing Purple Customer Details and Device Action layout is preserved.

## Scope of actual source changes

- Local release request, documentary evidence validation, customer/device/business scope, independent manager review, CSRF and existing transactional idempotency. Local approval means `awaiting-provider`, not release or unlock. Consent withdrawal remains independent of payment status. No provider commands, FES consumption, loan mutation or physical release are performed by this review.
- Customer 360 Overview uses the existing consent-aware customer contact API; it displays the registered number and only a customer-shared alternate number, not an offline phone lookup. No active linked portal account means no alternate preference is exposed.
- The existing screen-reminder action opens recorded in-app reminder information. It does not send a screen/audio command. Existing portal reminder generation, opt-out, payment/dispute holds and external notification safeguards remain in force.
- Customer 360 Overview can read selected-customer support tickets (latest 100) and use the existing escalation and resolution services. The backend still blocks resolution when a linked payment dispute or device release is not eligible. Existing customer support case creation is unchanged.
- Customer 360 Documents downloads the existing finalized financing-agreement PDF with both business and customer scope. The configured Unicode PDF renderer is required.
- The portal inbox worker imports local release-review updates with deterministic per-review/status keys, bounded recent scans and the existing resumable history cursor. Notices are Hindi/English in-app messages and never claim provider release or external delivery. Existing external event allowlist excludes these new notice kinds.
- Unsupported remote controls remain disabled; no location lookup, lock/unlock, audio command, enrollment, QR, device status fabrication or provider execution was added.

## Web API mapping (prefix `/api/v1`)

| Existing UI action | API | Purpose |
|---|---|---|
| Remove → Devices → local release review | POST `/web/devices/:id/reviews` (`kind: release`) | Protected documentary request |
| Independent review | POST `/web/devices/:deviceId/reviews/:id/decision` | Local approval/rejection only |
| Release checks and history | GET `/web/devices/:id`, `/web/devices/:id/history` | Recorded evidence and journal |
| Get phone / alternate / screen-reminder inbox | GET `/web/portal/customers/:id/contact` | Authorized contact and reminder summary; no device query |
| Load customer grievances | GET `/web/portal/tickets?customerId=:id` | Selected-customer and business scope |
| Escalate / resolve support case | POST `/web/portal/tickets/:id/escalate`, `/web/portal/tickets/:id/resolve` | Existing business-scoped case rules |
| User agreement → Documents | GET `/web/portal/loans/:id/agreement?customerId=:id` | Finalized agreement and protected PDF |
| Customer portal inbox | GET `/web/portal/notifications` | Existing customer-only inbox reads |

## Verification in this environment

- Backend `npm test`: 336/336 passed; frontend `npm test`: 79/79 passed. These include policy/unit and source-wiring tests; not live browser-to-database acceptance.
- Backend JavaScript syntax: 246/246; frontend JS/JSX parse: 87/87 (TypeScript parser, not a production build).
- Five intentionally changed backend operation hashes were updated; the exact old/new fingerprints are in `tests/evidence/stage13/intentional-operation-fingerprints.json`. The architecture test itself was not disabled.
- Backend `npm run test:integration:stage13` attempted; stopped at the isolated database preflight because `FC_TEST_ISOLATED=yes` and `FC_TEST_MONGODB_URI` were not supplied. The new isolated HTTP/MongoDB acceptance script is included but its assertions have not run.
- Frontend `npm run build` attempted; failed with `vite: not found`. No successful live frontend build is claimed.
- Official provider credentials, live enrollment/QR, remote device control, device synchronization and provider release are unverified or pending from earlier stages. Earlier financial and runtime limitations are not marked complete. Stage 14 has not started.

## Run locally

Backend: install dependencies; run `npm test`; configure an isolated replica-set URI (never production) and `FC_TEST_ISOLATED=yes`, then `npm run test:integration:stage13`. Configure the existing Unicode renderer for PDF downloads. Frontend: install dependencies; run `npm test`, `npm run build`, and `npm run dev` against the existing backend. No production device actions are enabled by this delivery.
