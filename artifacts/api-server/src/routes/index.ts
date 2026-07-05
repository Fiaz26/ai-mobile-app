import { Router, type IRouter } from "express";
import healthRouter from "./health";
import aiRouter from "./ai";

const router: IRouter = Router();

// Root of /api — returns 200 for the platform health check which probes
// the service's registered path ("/api") directly.
router.get("/", (_req, res) => {
  res.json({ status: "ok" });
});

router.use(healthRouter);
router.use(aiRouter);

export default router;
