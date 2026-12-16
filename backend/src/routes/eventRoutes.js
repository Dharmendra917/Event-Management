import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { requireEventOwnership } from "../middleware/ownership.js";
import { upload } from "../middleware/upload.js";
import * as event from "../controllers/eventController.js";
import formFieldRoutes from "./formFieldRoutes.js";
import ticketCategoryRoutes from "./ticketCategoryRoutes.js"

const router = Router();
router.use(requireAuth);

// Use upload.fields to accept both banner and logo in one request.
const uploadFields = upload.fields([
  { name: "banner", maxCount: 1 },
  { name: "logo", maxCount: 1 },
]);

router.post("/", uploadFields, event.createEvent);
router.get("/", event.listEvents);
router.get("/:id/stats", requireEventOwnership, event.getEventStats);
router.get("/:id", requireEventOwnership, event.getEvent);
router.put("/:id", requireEventOwnership, uploadFields, event.updateEvent);
router.patch("/:id/landing-page", requireEventOwnership, event.saveLandingPage);
router.patch("/:id/status", requireEventOwnership, event.updateEventStatus);
router.delete("/:id", requireEventOwnership, event.deleteEvent);
// Nested route for form fields
router.use("/:id/form-fields", formFieldRoutes);

router.use("/:id/ticket-categories", ticketCategoryRoutes);

export default router;
