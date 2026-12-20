# Stage 08 — Customer device local write integration

## Scope and preservation
This update is based on the Stage08 Device Mapping Update archives. It retains the existing Customer Details / Devices tab, shared UI components and existing local device services. It adds no device-control provider command, enrollment, location retrieval, or lock/unlock execution. The Android project and offline presentation bundle are unchanged. Stage09 is not started.

## Live API mapping
All paths below are relative to `/api/v1`. Cookie sessions and the existing CSRF mechanism are required on writes. All reads and mutations are scoped to the authenticated business. Local device registration and device-specific writes are restricted to authorized Admin/Retailer sessions; admin requires MFA verification. Existing catalogue consent routes retain their existing catalogue authorization.

| Existing customer feature | HTTP contract | Implementation |
|---|---|---|
| Customer consent history | GET /web/catalog/customers/:id/consent | Existing customer consent history, scoped to customer |
| Protected customer documents | GET /web/catalog/customers/:id/files | Existing private customer file list |
| Customer consent record or withdrawal | POST /web/catalog/customers/:id/consent | Existing transaction service; new web consent recording requires protected document evidence; withdrawal may be recorded without a new document |
| Customer active loan selection | GET /web/devices/options?customerId=...&page=1&limit=20 | Explicit customer scope and active loan filter |
| Compatibility selection | GET /web/devices/compatibility?page=1&limit=20 | Existing documentary compatibility records |
| Local device registration | POST /web/devices/customer/:customerId/register | loanId, compatibilityId, requestKey; validates customer/sale/inventory/business graph, active serialized loan, protected current customer consent, catalogue brand/model and unique device/loan/unit |
| Available internal FES codes | GET /web/devices/entitlement-options?page=1&limit=20 | Owned available codes with masked suffix; pagination |
| Reserve local FES | POST /web/devices/:id/entitlement | codeId (optional for existing reference-only mapping), requestKey; existing transactional state transition and movement history |
| Release local FES | POST /web/devices/:id/entitlement/release | entitlementId, requestKey; existing state and open-review checks |
| Device-specific documentary decision | POST /web/devices/:id/consent | kind, evidenceId, reference, english, hindi, requestKey; protected customer evidence and existing current-consent validation |
| Customer device records / details / history / readiness | GET /web/devices/customer/:id, /web/devices/:id, /web/devices/:id/history, /web/devices/:id/lifecycle-readiness | Existing read integration |

The customer workspace is refreshed after successful mutations, so local customer filters can reflect updated records. No provider-confirmed Active, Locked or Removed state is inferred from local data; registered devices with no authoritative provider telemetry remain Unknown / Not verified. Existing records are preserved. Older customer consent records without a protected document reference require an evidence-backed current record before new web registration or a recorded device-specific consent. The document is stored in existing encrypted customer files, and referenced evidence cannot be archived through the normal catalogue archive route. Documentary recording does not prove customer identity, informed consent, or official provider authorization.

## Test evidence
- Backend: `npm test` — 309 passed, 0 failed (306 prior + 3 new).
- Frontend: `npm test` — 66 passed, 0 failed (63 prior + 3 new).
- Backend source syntax: 143/143 JavaScript files passed `node --check`.
- Frontend source syntax: 56/56 JS/JSX files parsed without syntax errors using TypeScript parser. This is not a Vite production build.
- Existing route and operation fingerprint expectations updated only for the reviewed intentional changes. New tests exercise mapping/consent policies, CSRF and role authorization, and frontend local write request construction/retry behavior. These unit tests are not database acceptance tests.
- Frontend `npm run build` attempted: blocked because `vite` is not installed in this environment.
- Backend `npm run test:integration:stage08` and new `npm run test:integration:stage08:devices` attempted: both stopped at the mandatory isolated replica-set configuration guard. The new dedicated acceptance script is included but actual HTTP/database assertions have not run here.

### Local acceptance (PowerShell)
Install dependencies in both projects and run `npm test`. Run `npm run build` in frontend. For the backend acceptance test, supply a **dedicated disposable MongoDB replica-set** connection, never production credentials:

```powershell
$env:FC_TEST_MONGODB_URI="mongodb://127.0.0.1:27018/?replicaSet=fcdev"
$env:FC_TEST_ISOLATED="yes"
npm run test:integration:stage08:devices
```

The URI is an example only; configure your actual isolated replica set. The test creates and drops its own randomly named database. Synthetic fixtures exist only in the test script, not the live UI. Verify protected document upload, local registration, cross-business denial, duplicate registration, FES reservation/release, consent record/withdrawal, and provider status before acceptance. Do not mark live device management or the previous financial backlog complete on the basis of these tests.

## Remaining limits
Live frontend/backend/MongoDB acceptance, provider device status and official provider enrollment remain unverified. No remote device action is implemented or activated by this update. No prior stage financial gap is closed by this update.
