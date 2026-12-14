import { Router } from "express";
import Event from "../models/eventModel.js";

const router = Router();

// GET /api/public/events/:slug — public event data (no auth)
// Used by the dashboard "View public page" preview.
router.get("/events/:slug", async (req, res, next) => {
  try {
    const event = await Event.findOne({
      slug: req.params.slug,
      status: "published",
    }).select(
      "name slug description category eventDate startTime endTime venue mode bannerUrl logoUrl organizerDetails contactInfo theme status landingPageData"
    );

    if (!event) {
      return res
        .status(404)
        .json({ success: false, message: "Event not found or not published" });
    }

    res.json({ success: true, data: event });
  } catch (err) {
    next(err);
  }
});

export default router;