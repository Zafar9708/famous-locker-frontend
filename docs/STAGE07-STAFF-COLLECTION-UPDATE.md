# Stage 07 staff collection intake (incremental)

Existing interest-waiver source preserved. New web routes under /api/v1/web/staff-collections/loans: GET list, GET /:id, GET /:id/evidence, POST /:id/requests. Staff only; read permission required, write permission and CSRF required for submission. Scope is customers registered by the current staff user in their own business, using the existing assignment rule. Existing request execution service and manager-only review remain in place. No financial feature flags changed.

Frontend StaffCollections uses shared UI and retains idempotency keys during retries. Staff sale execution is not enabled.

Tests: backend 301, frontend 59 passed; these are unit/source tests, not database acceptance. Integration blocked by missing isolated replica-set configuration; Vite build blocked by missing Vite. See evidence logs.

Not completed: multi-product financing, finalized cancellation, sold returns, stock restoration, refunds, reversals, credit notes, full staff sale execution and broader interest-waiver support. No claim of production acceptance.
