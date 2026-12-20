# Stage 08 customer integration update (partial)

Workspace customer status now distinguishes absent local registration (Pending) from unverified provider state (Unknown). Device records are scoped by business and customer and only projected when authorized. No provider telemetry or remote actions added. Customer mobile verification uses stored number and verification timestamp. Live customer form no longer sends derived IMEI fields; these remain sourced from exact sold inventory via existing loan projection. The existing secure invitation section replaces the unusable direct password form in live mode. Registration date filter uses normalized date. Customer 360 Devices displays local records, not provider state.

Remaining: complete device web router integration, registration/consent/FES mapping workflows, provider verified statuses, runtime testing, full page/API audit. Offline bundle unchanged. No Android change.
