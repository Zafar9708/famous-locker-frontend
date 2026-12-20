# Stage 11 — Local enrollment review integration

This increment connects the existing Customer Details > Devices interface to the existing local DeviceReview service. It does not upload or enroll a phone, execute a device command, issue a token, generate a QR, consume an FES code, or verify external telemetry. Local approval means `awaiting-provider`, not active/enrolled.

## API mapping (existing /api/v1/web prefix)

| UI | Method and route | Request fields |
|---|---|---|
| Review history | GET /devices/:id | Existing response `reviews` |
| Submit documentary review | POST /devices/:id/reviews | kind=enrollment, evidenceId, reason, requestKey |
| Independent local decision | POST /devices/:deviceId/reviews/:id/decision | decision=approve or reject, reason, requestKey |
| Cancel local review | POST /devices/:deviceId/reviews/:id/cancel-enrollment | reason, requestKey |

Existing manager authentication, cookie CSRF, business-scoped records, idempotency, database transaction, audit and local journal are reused. Admin MFA is required for sensitive writes. Local submission and approval recheck ownership graph, serialized inventory, active loan, unresolved payments/disputes, documentary compatibility, reserved FES and protected generic/device consent inside the transaction. The submitted evidence must match current device consent. Decision/cancellation verify the review belongs to the selected device. Cancellation is local only; it leaves the FES reserved until the existing separately authorized release action. Consent withdrawal retains existing cancellation behavior. Documentary compatibility approval is a prerequisite via the existing compatibility service. Native endpoints were not expanded or replaced.

## Provider documentation and limits

* https://docs.samsungknox.com/dev/knox-guard/how-knox-guard-works/ — Knox Guard upload, acceptance and activation are distinct provider states.
* https://docs.samsungknox.com/dev/knox-guard/get-started/ — Approved account and API service access required.
* https://docs.samsungknox.com/admin/knox-mobile-enrollment/how-to-guides/manage-devices/enroll-devices/ — QR is documented for Knox Mobile Enrollment, not proof of a Knox Guard financing QR.

No approved device-level provider request schema, credentials, license evidence or real enrollment confirmation was supplied. Do not infer actual enrollment from local review, account authorization or documentary compatibility. Token issuance, QR validity/expiry, provider-side cancellation, device activation, provider confirmation and FES consumption remain unimplemented. No remote control is enabled. Android and offline bundle are unchanged. Stage 12 is not started.

## Testing
Backend 326/326 and frontend 75/75 Node tests passed. New tests cover documentary prerequisites, missing/stale evidence indicators, payment holds, scoped review identity and the frontend local-route allowlist/idempotency. Tests include pure policies and static route checks; these do not constitute live HTTP/database acceptance. Six changed backend files passed node syntax checks; four changed frontend JS/JSX files passed TypeScript parser syntax checks (not type checking or Vite build). Three changed operation hashes and the explicit web route allowlist expectation were updated for intentional changes. Original test logs and new logs are retained.

Isolated acceptance script: `npm run test:integration:stage11` (backend). It requires FC_TEST_ISOLATED=yes and FC_TEST_MONGODB_URI pointing to a dedicated test replica set; the run stopped at that prerequisite, so no database assertions ran. Never point it at a production database. Frontend `npm run build` stopped at missing Vite. Install the declared dependencies in the local development environment before acceptance testing. No external provider call was attempted.
