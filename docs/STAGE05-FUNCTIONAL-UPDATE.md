# Stage 05 — FES and wallet functional update

Actual source updates: seven-digit FES code generation (existing encrypted codes remain readable), direct-child mobile/shop recipient lookup, independently approved atomic FES wallet purchase and linked seller proceeds, Razorpay recharge link creation, provider capture verification, signed webhook capture, independent wallet posting, full recharge refund request/approval/deduction/execution/reconciliation, and provider-state reporting. All payment amounts are integer paise. Provider refunds are limited to the exact previously approved recharge amount with sufficient available wallet funds. Provider POST attempts are not blindly retried; uncertain results require reconciliation. Failed or uncertain refunds keep the wallet deduction in place pending supervised resolution; automated restoration is not implemented. Recharge settlement bank matching and mixed chargeback/reversal accounting are not implemented. Existing wallet journal clearing does not constitute bank settlement evidence. The existing offline frontend bundle has not been rebuilt.

## Configuration
Keep `WALLET_COMMIT_CONFIRMED`, `FES_PURCHASE_CONFIRMED`, `WALLET_RECHARGE_CONFIRMED`, `WALLET_REFUND_CONFIRMED`, and live Razorpay activation disabled until isolated financial and provider acceptance. `FES_PURCHASE_UNIT_PAISE` is an internal configured price, not public. One configured live Razorpay platform merchant with its root business ID/account is supported for online wallet recharge; test captures cannot credit wallets. A valid provider reference is not sufficient without exact server-side link/payment verification and independent approval. The existing signed webhook endpoint handles capture evidence only.

## API additions
- `POST /wallet/recharge` {amount,requestKey}: creates a payment link for a pending wallet request.
- `POST /wallet/recharge/verify` {id,linkId?,requestKey}: verifies provider capture or recovers a lost callback; does not post wallet credit.
- `POST /wallet/refund` {entryId,reason,requestKey}: requests full refund of original posted gateway credit.
- Existing `POST /wallet/requests/:id/review`: independent MFA admin approval, including wallet debit for a refund before provider execution.
- `POST /wallet/refund/execute` {id,requestKey}: approving MFA admin submits one refund attempt to original payment method.
- `POST /wallet/refund/reconcile` {id,refundId?,requestKey}: verifies the provider refund state and receipt.
- Web routes mirror existing `/web/execution` mounting and CSRF enforcement. Verify deployment path using existing frontend workspace client.

## Acceptance
Unit and source-regression tests: backend 289/289, frontend 46/46. These are not live provider or database acceptance. Frontend source parse: 44 files, no syntax diagnostics. Backend syntax checks: 220 JS files. Runtime acceptance blocked because no isolated MongoDB replica-set URI was supplied; Vite build blocked because Vite is not installed. Live Razorpay calls, actual fund transfers, refund processing, and MongoDB transaction behavior have not been verified. Source fingerprint expectations updated for intentional route/operation changes. No Stage 06 or Android changes.
