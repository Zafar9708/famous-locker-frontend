# Stage 10 — Provider account integration

Sources: https://docs.samsungknox.com/dev/knox-guard/get-started/ ; https://docs.samsungknox.com/dev/knox-guard/ ; https://developers.google.com/android/management/permissible-usage .

Existing admin provider settings now expose account authorization and evidence history. Existing customer device detail displays the backend documentation-level capability matrix. No device command, enrollment, location, device-level telemetry or FES consumption was added. Google AMAPI is prohibited for EMI-based restrictions; other OEMs require their own approved contracts.

API mapping (base `/api/v1/web`): GET `/admin/provider-readiness`, GET `/admin/knox-evidence?region=us&environment=development`, POST `/admin/knox-authorization` with region, environment, authentication=vault. Admin session, MFA for account checks, existing CSRF and rate limit apply. Equivalent `/devices/` routes use existing manager authorization and tenant scoping. Account evidence is credential-revision scoped, expires, and does not verify a device. Lifecycle assessment selects deployment environment.

Existing encrypted credential configuration is reused. Use an approved Knox account and valid signed token; never commit credentials. Account check flags KNOX_ACCOUNT_CHECK_ENABLED and KNOX_PRODUCTION_ACCOUNT_CHECK_ENABLED remain disabled by default. No live provider request performed in this development environment. License availability, per-model eligibility, device-level read-only adapter and other OEM integrations remain unverified/not implemented. No Android change. No Stage 11 work. Offline bundle unchanged.

Tests use local fixtures, mocked HTTP and static wiring checks; these are not live provider or DB acceptance. Existing route count and one lifecycle fingerprint baseline updated for intentional changes.
