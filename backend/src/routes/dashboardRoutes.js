import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import * as dashboard from "../controllers/dashboardController.js";

const router = Router();

router.get("/stats",requireAuth, dashboard.getStats);
router.get("/events",requireAuth, dashboard.getEvents);
router.get("/registrations",requireAuth, dashboard.getRecentRegistrations);

export default router;