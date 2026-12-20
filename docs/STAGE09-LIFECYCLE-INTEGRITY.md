# Stage 09 — local lifecycle integrity update

Base: Stage08-Final frontend/backend archives. Existing Customer Details → Devices tab is the UI reference. No Android, offline bundle, provider adapter, new remote command, or Stage 10 changes.

## Actual changes
- Validate canonical IMEI/dual IMEI/serial identifiers against the serialized product type before local registration. Quantity-based products remain unaffected by ordinary sales/inventory paths.
- Existing `GET /api/v1/web/devices/:id/lifecycle-readiness` response adds `integrity` with `checks` (ownershipGraph, serializedIdentifiers, productCompatibility, protectedConsentEvidence), `recordsConsistent`, `fes`, `stockState`, and `loanState`. It checks customer, business, loan, sale, product, inventory and compatibility links and actual protected consent documents. FES consistency detects missing, orphaned, duplicate and mismatched local reservation rows within the business scope. It does not consume or move codes.
- The existing local-readiness calculation additionally requires the integrity checks and sold inventory. It remains a read-time assessment, not transactional authorization, device verification, enrollment, or remote-action availability. No provider call is made. Missing or changed evidence does not count as valid. Historical records are not silently repaired or rewritten.
- Inconsistent reference-only FES entitlement release is rejected within the existing authorized transactional service. Existing reserved entitlement release path remains unchanged.
- Existing Customer Details → Devices panel renders the new response; missing integrity data displays Not verified. No new page or changes to the theme.

## Tests
Backend `npm test`: 315 passed, 0 failed. Frontend `npm test`: 69 passed, 0 failed. Unit tests cover identifier format and count, scoped mappings, consent changes, FES discrepancies and frontend projection. Some existing tests are source-wiring/fingerprint tests, not integration tests. Three intentional operation hash updates in the backend manifest reflect the reviewed registration, release and readiness source changes; no test skipped.

Backend `npm run test:integration:stage08:devices`: attempted; stopped at isolated MongoDB replica-set requirement. Existing isolated acceptance script now asserts lifecycle integrity, reservation/release and protected consent results; it has not run through HTTP/database operations here. Frontend `npm run build`: attempted; failed because Vite is not installed. Node and TypeScript parsing logs are included; parsing is not a production build or browser test. No real provider or live payment requests were sent.

## Not delivered / limitations
Authorized device replacement execution remains pending: current finalized sale and inventory-unit relationship is single-unit and immutable by this update. An actual replacement needs an independently approved stock/loan reconciliation workflow without rewriting historical sales; no simulated replacement was added. Existing loan cancellation/return/refund gaps from previous stages remain. Provider verification, actual device enrollment, FES consumption and remote actions remain unavailable. The local read assessment is not a consistent cross-collection database snapshot under concurrent writes; it must not serve as authorization. Production acceptance remains pending. Stage 10 not started.
