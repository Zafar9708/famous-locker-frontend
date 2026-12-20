# Famous Communication — Frontend

Responsive React JS and Tailwind CSS application for six role-specific workspaces. Purple/Violet/White/Light Lavender visual system is based on the supplied eight UI reference screens and seven mobile screenshots. Uses fictional local records for presentation; no live customer, payment or provider service is connected.

## Run immediately (no dependency installation)

Extract the ZIP. Open the project folder in VS Code and run:

```powershell
npm run offline
```

Open **http://127.0.0.1:5173**. This serves the included, precompiled React 18.2/Tailwind 4.1.10 browser application in `offline/`. Node.js is the only requirement for this command. Stop it with Ctrl+C. `OPEN.html` is an optional direct-file entry, but browser storage behavior for file URLs varies; the local server is recommended.

## Standard React development

Node.js 20+ recommended (22 tested for local service and unit tests).

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

For the fixture presentation through Vite, explicitly set `VITE_LOCAL_PRESENTATION=yes` in `.env` and restart Vite. The default is backend-only. Open http://127.0.0.1:5173. Use `npm run build` for the standard Vite production output, and `npm run preview` to serve it. `npm test` runs the local domain tests without installing additional test packages. The included offline bundle is a precompiled copy of the source at delivery; changes to `src/` should be developed using Vite.

## Local login credentials

All initial accounts below use **Famous@123**. Select the matching role and enter the mobile number. All numbers and credentials are fictional presentation fixtures; they must never be used in production.

| Role | Mobile | Account |
|---|---|---|
| Admin | 6000000001 | Famous Communication |
| Super Distributor | 6000000002 | Bihar Regional Network |
| Distributor | 6000000003 | Magadh Distribution |
| Retailer | 6000000004 | Famous Mobile Store |
| Staff | 6000000005 | Assigned staff workspace |
| Customer | 6001000100 | Aarav Sharma |

Additional partner accounts and all seeded customer accounts can be signed into with their listed mobile numbers and the same initial password. New accounts use the password entered during creation. Sign out before switching roles.

## Ownership and hierarchy

- Admin can create Super Distributors, Distributors and Retailers.
- Super Distributor can create Distributors and Retailers.
- Distributor can create Retailers.
- Retailer, Staff and Customer cannot create distribution partners.
- Each business sees only its direct-created partner records and its own customers, products, wallet, keys and related activity. Admin does not automatically inherit indirect partners' customer/product records.
- Staff access is limited to assigned customer and product records within its business. Admin and Retailer can create staff accounts. Customer can see only its linked personal account and purchased product.
- The local service applies role checks and scope filters for reads and mutations. Direct page URLs are also guarded. In a real SaaS application these checks must be enforced on the backend; browser-side checks are not an actual security boundary. The local fixture credentials are intentionally not production credentials.

## Source layout

```text
src/
  App.jsx                  App state, session and route guards
  main.jsx                 React root
  components/              Reusable buttons, fields, tables, status, icons
  layouts/                 Shared workspace shell and role navigation
  pages/
    Dashboard.jsx          Role-specific dashboards
    Login.jsx              Common login
    Network.jsx            Partner and staff management
    Customers.jsx          Customer list, add/edit/details and feature panel
    Products.jsx           Catalogue, product detail, add/edit, stock movements
    Finance.jsx            EMI sales, installments, collections, keys, wallet
    Account.jsx            Customer portal, support, reports and settings
  data/fixtures.js         Fictional Indian profiles and business-owned records
  services/workspace.js    Ownership, access and domain mutations, local storage
  styles/app.css           Tailwind CSS and shared brand components
public/assets/             Local illustrations (no real customer photographs)
offline/                   Compiled standalone browser application
scripts/serve.mjs           No-install local preview server
tests/                     Node unit tests
screenshots/               Browser captures of the delivered UI
```

## Stage 01 updated source and integration boundary

This archive continues the modified Stage 01 source (not the earlier independent 100-module project). The production Vite entry uses React Router and the credentialed API adapter in `src/services/api/client.js`; it does not use fixture authentication. The offline bundle and explicitly opted-in Vite development mode use fictional records and browser storage only. Do not deploy `offline/` or its credentials as a production application. See `docs/API-CONTRACT.md` for the proposed server interface.

Features: six role layouts, owned partner/customer/product records, staff permissions, inventory movements, multiple loans, EMI sale wizard, loan-specific collections, customer 360 profile, device action interface, consent/release review, cashbook/expense journal, business settings, analytics, notifications with filters, dark/light theme, navigation translation, search, sorting/pagination, print previews, and owner-scoped wallet/loan/inventory/support review requests. Document previews are not tax invoices or legal agreements. Review requests never execute a financial or physical device action. Native XLSX report downloads are implemented in addition to CSV.

## Verification and limitations

- `UNIT-TESTS.txt`: 37 passing Node tests, including catalogue ownership, archive/restore, native XLSX and draft cancellation.
- `BROWSER-TESTS.txt`: actual Chromium inline compiled React tests covering six roles, customer 360, switch preview, dark theme, EMI calculator, restricted route, mobile width, wallet review, document preview and notification filtering. A test-only storage shim is used because browser navigation is restricted in this environment. Tests do not establish production security or persisted browser storage behavior.
- `BUILD-LOG.txt`: standard Vite production build blocked by missing dependency; `NPM-INSTALL-LOG.txt` records DNS failure from the previous attempt. Offline React bundle compiled successfully with the available TypeScript transpiler. Run `npm install` and `npm run build` locally before deployment.
- Full Hindi content translation, authoritative accounting/GL, wallet financial execution, official invoice/receipt/agreement generation, recovery execution and PWA install/update acceptance are not complete. Supplier/category/brand master creation, edit, archive and restore are implemented locally. Frontend review forms are not a substitute for these workflows. Provider enrollment and remote actions require official authorization and are not connected. Backend, MongoDB, Firebase, payment and Android integration are outside this stage and have not been started.
- The recovery screens submit proposed backend request and completion endpoints; no OTP or password reset is verified or executed locally.

Run `npm test` for repeatable domain checks. For offline bundle rebuild after editing, install dependencies and run `npm run build:offline`. Chromium test scripts require Python Playwright and Chromium. See `docs/STAGE01-ACCEPTANCE.md` for the scope audit.

## Final frontend continuation
See `docs/STAGE01-FINAL-UPDATE.md` for the updated audit and actual remaining boundaries. The previous acceptance document is retained as historical evidence.
