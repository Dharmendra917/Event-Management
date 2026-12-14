import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { requireEventOwnership } from "../middleware/ownership.js";
import * as formField from "../controllers/formField.controller.js";

const router = Router({ mergeParams: true });
router.use(requireAuth, requireEventOwnership);

router.get("/", formField.getFormFields);
router.put("/", formField.saveFormFields);

export default router;