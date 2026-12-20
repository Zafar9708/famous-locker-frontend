# Proposed backend contract (frontend only)

Base `/api/v1`. This is a proposed interface, not an implemented server. HTTPS, secure HttpOnly session cookies, CSRF validation, exact origin allowlist, rate limits and server-side ownership checks are required. Never accept an actor ID or role supplied by the browser as authorization. Return JSON errors without secrets.

| Method | Path | Request / response |
|---|---|---|
| POST | /web/session | mobile, role, password; establish server session |
| GET | /web/workspace | actor, csrfToken, scope, portalAccounts, preferences |
| POST | /web/session/logout | CSRF header; invalidate session |
| POST | /web/recovery/request | mobile, role; generic response regardless of account existence |
| POST | /web/commands | name, payload, idempotencyKey; CSRF header; authoritative validation and commit or reject. Includes `feedback.create` (`message`, `rating` of Bad/Average/Good/Excellent, optional `suggestion`) and `support.secondary` (`secondarySupportPhone`, admin only). |
| GET | /web/support-desk | Public. Secondary helpline when an admin has saved one. |
| POST | /web/contact | Public. `name`, `email`, optional `phone`, `purpose`, `message`. Saves the inquiry and sends a purpose-based auto-reply when SMTP is configured. |
| GET | /web/feedback | Admin session. Service feedback rows. |
| GET | /portal/feedback | Signed-in account. Own service feedback. |
| POST | /portal/feedback | Signed-in account. `message`, `rating`, optional `suggestion`, `requestKey`. |

Scope must return arrays customers, loans, products, children, staff, codes, payments, tickets, notifications, movements and numeric wallet; optional arrays expenses, audit, deviceReviews, reviewRequests. Do not return password hashes, provider credentials, or unrelated tenant records. Loans must have explicit identifiers, totals, paid, and schedule rows; money must be reconciled server-side.

Command names and payload shapes are defined in `src/services/localCommands.js`, `src/features/LoanViews.jsx` and page form handlers. Local command implementation is illustrative, not trusted server logic. New `review.create` takes area, type, target (owned loan/ticket for applicable areas), optional amount and reason (note); it records a review, not a financial transaction. Server must validate allowed types and permissions, retain audit evidence, enforce independent approval for material actions, and expose real status. An HTTP success alone is not proof of provider action or payment verification.

Separate Android portal contracts are outside this frontend scope. Do not deploy until the server implements and tests contracts and all applicable financial safeguards.

## Stage 01 final frontend additions

- `catalogue.save`: `{kind: 'Category'|'Brand'|'Supplier', name, contact?, id?, operation?: 'save'|'archive'|'restore'}`. For archive/restore supply `id`. Server must enforce owner scope, uniqueness per kind (including archived records), and preserve product references. Scope may include `catalogueMasters` records (`id, kind, name, contact, status`).
- `review.cancel`: `{id}`. Only the owner may cancel a cancellable unsubmitted draft. It must not reverse a posted transaction or affect a provider action. Server must enforce a status transition atomically.
- `POST /web/recovery/complete`: `{role,mobile,code,password}`; server must validate a short-lived single-use recovery credential, rate-limit attempts, enforce password policy and revoke prior sessions. The frontend does not generate or verify recovery codes. Recovery request responses must not enumerate accounts or claim message delivery.
- Optional `scope.accounting`: `{verification:'server-reconciled', periodStart, periodEnd, reconciliationReference, statements}`. The `statements` object may include arrays keyed by `Chart of accounts` (code, account, type, status), `General ledger` (date, reference, account, debit, credit, balance), `Trial balance` (code, account, debit, credit), `Profit & loss`, `Balance sheet`, `Cash flow` (section, account, amount). Only return statements calculated for the explicit reconciled reporting period by the backend. Unavailable data must be omitted, not fabricated as zero balances.
- Optional `scope.walletSummary`: available, reserved, balance; optional `scope.walletTransactions`: reference, type, date, amount, status. These must be reconciled journal data for the authenticated business, never draft review amounts. Frontend never updates authoritative balance from a request.
- Optional `scope.financingBusiness`: customer-visible business name (`shopName`), address and GSTIN. Document previews remain unverified and do not create legal or fiscal documents.
