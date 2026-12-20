# Stage 12 — Local customer status integration

The existing GET /api/v1/web/workspace projection now uses tenant-scoped DeviceReview enrollment records for the local Pending classification. A pending or awaiting-provider review is not evidence of device activation. Mixed or unverified records remain Unknown. Existing Active, Locked and Removed filters do not receive fabricated states. Customer Details refresh reloads the workspace and GET /api/v1/web/devices/customer/:id; device detail remains read-only. Online/offline and last verified sync are unavailable without a documented authorized device-level API. No provider request, scheduled provider worker, device action, enrollment or FES consumption was added. Existing account evidence freshness remains separate from device status.

Backend unit suite: 330 passed. Frontend unit suite: 76 passed. Runtime/build logs in tests/evidence. No live device or database acceptance claimed. Android and offline bundle unchanged.
