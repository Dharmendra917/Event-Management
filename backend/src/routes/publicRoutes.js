import { Router } from "express";
import FormField from "../models/formFieldModel.js";
import Event from "../models/eventModel.js";

const router = Router();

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

    const formFields = await FormField.find({ eventId: event._id })
      .sort({ order: 1 })
      .lean();

    res.json({ success: true, data: { ...event.toObject(), formFields } });
  } catch (err) {
    next(err);
  }
});

export default router;