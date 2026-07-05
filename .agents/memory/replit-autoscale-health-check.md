---
name: Replit autoscale health-check constraints
description: How Replit's production health probe works and what causes startup failures in monorepo autoscale deployments.
---

## The rule
The platform health probe starts within milliseconds of spawning the process and the entire retry window is only ~340ms. Any service that doesn't bind its port within that window is marked unhealthy and the deployment fails.

**Why:** The pid1 process manager (inside the container) probes each artifact service at startup using the service's registered `paths[0]` as the health check URL. Failures accumulate for ~340ms and then pid1 gives up. A `[services.production.health.startup] path = "..."` key appears to be recorded in the toml but the platform actually uses `paths[0]` from the `[[services]]` block for the probe URL.

## How to apply
1. **API server (Node/Express):** Use the early-start pattern — bind the port with a minimal health-ready Express app BEFORE loading the full bundle. Then swap the request handler atomically once the full app finishes loading. This ensures `GET /api` returns 200 in <5ms regardless of how long the full app takes to initialize.
2. **Static Node.js servers (serve.js):** Use direct `node path/to/server.js` in the production run command — NOT `pnpm --filter ... run serve`. pnpm adds ~500ms of startup overhead which exceeds the 340ms window.
3. **Remove `--enable-source-maps`** from production run commands: loading a 4.4MB source map delays the server well past the health check window.
4. **Health routes must match `paths[0]`:** If the service has `paths = ["/api"]`, ensure `GET /api` returns 200 (not just `/api/healthz`). Add a root route to the router so Express handles the bare path.
5. **expose `/status`** on every static server — Replit's `ensurePreviewReachable` and production startup health path both probe this path on mobile artifacts.

## Diagnosed from deployment logs
```
[21:38:07.297Z] starting artifact process port=8080 ...
[21:38:07.299Z] healthcheck /api returned status 500   ← 2ms after spawn
...
[21:38:07.637Z] healthcheck / returned status 500      ← 340ms total window, then gives up
```
Both "status 500" reports were connection-refused (server not yet listening), not actual 500 responses.
