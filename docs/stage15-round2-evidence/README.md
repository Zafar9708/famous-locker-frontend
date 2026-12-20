# Stage 15 Round 2 — Multi-product GST and customer integration update

This is a partial source release, not a production-certified build. Previous Round 2 working files were recovered and preserved. Stage 16 was not started.

## Actual changes
- Existing multi-product draft, reservation, single sale, combined loan and journal execution are retained. Existing single-product and no-tax plans remain supported.
- A new independently approved `gst-basket-confirmed` plan holds 2–20 distinct exact SKU tax configurations, each validated by the existing `taxTerms` policy. Common supplier and delivery state required; no processing fee. Domestic B2C, no cess, no mandatory e-invoice, reviewed interest tax treatment only. Tax rates and HSN are manually supplied by the business and must be independently reviewed; software does not determine legal tax classification. No statutory filing or signature verification is implemented.
- Item-wise integer-paise inclusive/exclusive taxes, line discounts, CGST/SGST or IGST, combined repayment quote, exact upfront receipt, and posting reconciliation. Exclusive GST is paid upfront rather than financed; inclusive GST is already included in product price. This is the existing single-product commercial convention, extended to baskets. Item-wise tax and plan snapshots are rechecked before stock consumption and finalization. Existing transaction and approval path retained.
- Web plan configuration, basket selection, quantities, exact serialized units, combined server quote, tax preview, checkout, invoice and agreement integration. Purple UI preserved. Android loan displays purchased items and item tax information, with scoped invoice PDF download and existing repayment/payment/agreement flows.
- Multi-product invoices generated from committed snapshots and accounting posting; accounting copies only. Existing single-product credit-note, refund, cancellation, KYC, Firebase and wallet recovery implementation preserved. No actual funds transferred or devices controlled.

## API mapping (existing /api/v1 routes)
- POST `/emi/plan-quote`: `planId`, `items` (productId, quantity, discount in paise, unitIds), `down`, `months`, `firstDue`; response `quote`, `tax` (item lines and totals), `upfront`, `multiSaleEnabled`.
- POST `/emi/drafts`: existing terms + basket items; POST `/emi/checkouts`: draftId, planId, taxSupplyConfirmed. Existing evidence/review/finalize routes unchanged.
- Existing financing plan proposal/approval routes: `terms.taxAndFees= gst-basket-confirmed`, `terms.basketTax` array using existing GST term fields. Single-product quote and reserve reject basket GST plans.
- GET `/emi/sales/:id/report`: accounting invoice PDF for committed multi-product sales.
- GET `/portal/loans/:id`: customer-scoped loan item summaries, optional item tax data; no internal reservation IDs or unit identifiers in item view.
- GET `/portal/loans/:id/statement?format=pdf&document=invoice`: customer-owned committed multi-product invoice PDF, existing authorization scope. Existing statement and closure branches retained.
- Existing loan agreement routes render item-wise tax and product information.

## Migration and safe deployment
No destructive schema migration; existing `Mixed` financing terms and optional basket items arrays support new fields. Backup data and test with an isolated replica set. New plan type is not a change to existing approved plans. Keep `EMI_MULTI_SALE_TAX_CONFIRMED=no` (new default) and existing financial execution flags disabled pending independent commercial/accountant review and successful isolated runtime acceptance. For new GST baskets all applicable existing sale/tax/multi-sale gates plus the new tax-basket gate are required. Do not deploy this update as a final financial release.

## Actual testing this round
Backend npm test: 382/382 (7 new focused tests). Frontend npm test: 86/86 (3 new focused tests). Kotlin standalone assertions: 29/29 (endpoint/model/checkout/consent; does not compile Compose or Firebase). TypeScript parser checked 67 frontend JS/JSX files, zero syntax errors. Node syntax checks passed on 160 backend source JS files. Four intentionally changed backend operation fingerprints updated; no test disabled. Logs included in this directory. Unit tests use isolated test fixtures only, not business records.
Backend server startup failed because Mongoose is unavailable; frontend production build failed because Vite is unavailable; Android APK build failed because Gradle is unavailable; dedicated multi-sale runtime acceptance script stopped before execution because isolated MongoDB replica-set configuration is missing. No actual DB rollback/concurrency acceptance or live financial transaction was verified. Existing runtime script is the prior no-tax basket scenario, not full GST acceptance. No APK generated.

## Outstanding work
Multi-product finalized full/partial return, item-wise credit notes, refund execution, stock/cost reversal and net sales/collections reporting remain incomplete; existing guard rejects multi-product return execution. Broader gateway settlement, chargebacks, multiple merchant accounts, historical opening balance migration, authoritative statements, staff sale execution, authorized device replacement and full Android Hindi translation remain outstanding from Stage 15. No statutory GST filing. Full frontend and Android compilation and end-to-end acceptance are pending. Stage 16 not started.
