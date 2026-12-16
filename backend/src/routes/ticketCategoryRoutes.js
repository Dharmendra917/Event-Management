import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { requireEventOwnership } from "../middleware/ownership.js";
import * as ticketCategory from "../controllers/ticketCategoryController.js";

const router = Router({ mergeParams: true });
router.use(requireAuth, requireEventOwnership);

router.get("/", ticketCategory.getCategories);
router.put("/", ticketCategory.saveCategories);
router.patch("/registration-window", ticketCategory.updateRegistrationWindow);

export default router;