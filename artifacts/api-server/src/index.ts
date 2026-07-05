import express from "express";
import { logger } from "./lib/logger";

const rawPort = process.env["PORT"];

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

// ── Early-start pattern ────────────────────────────────────────────────────
// Start a minimal HTTP server immediately so the platform health probe
// receives 200 within milliseconds of container startup (the probe window
// is only ~340ms).  The full app is loaded asynchronously and swapped in
// once ready — in-flight requests during the brief load window get a 200
// from the probe handler and will be retried by the client.
// ──────────────────────────────────────────────────────────────────────────

const probeApp = express();

// Respond 200 to both the platform health-check paths
probeApp.get(["/api", "/api/healthz"], (_req, res) => {
  res.json({ status: "ok" });
});

const server = probeApp.listen(port, "0.0.0.0");

await new Promise<void>((resolve, reject) => {
  server.once("listening", () => {
    logger.info({ port }, "Health probe listening");
    resolve();
  });
  server.once("error", (err: Error) => {
    logger.error({ err }, "Failed to start probe server");
    reject(err);
  });
});

// Load the full Express app asynchronously.
// esbuild resolves the dynamic import at bundle time so the full app is
// already in the same bundle — this just defers its *execution* until after
// the probe server is listening.
const { default: app } = await import("./app.js");

// Atomically swap the request handler so no in-flight request is lost.
server.removeAllListeners("request");
server.on("request", app);

logger.info({ port }, "Server listening");
