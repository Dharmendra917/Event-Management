import { Router } from "express";
import FormField from "../models/formFieldModel.js";
import Event from "../models/eventModel.js";
import TicketCategory from "../models/ticketCategoryModel.js";
import {
  createRegistration,
  getRegistrationByCode,
} from "../controllers/registraionController.js";
import { computePublicStatus } from "../utils/publicStatus.js";

const router = Router();

router.post("/events/:slug/register", createRegistration);
router.get("/registrations/:registrationId", getRegistrationByCode);

router.get("/events/:slug", async (req, res, next) => {
  try {
    const event = await Event.findOne({
      slug: req.params.slug,
      status: { $in: ["published", "closed", "cancelled"] },
    }).select(
      "name slug description category eventDate startTime endTime venue mode bannerUrl logoUrl organizerDetails contactInfo theme status landingPageData regStartDate regEndDate maxRegistrations",
    );

    if (!event) {
      return res
        .status(404)
        .json({ success: false, message: "Event not found or unavailable" });
    }

    const [formFields, categories, publicStatus] = await Promise.all([
      FormField.find({ eventId: event._id }).sort({ order: 1 }).lean(),
      TicketCategory.find({ eventId: event._id, isActive: true })
        .sort({ order: 1 })
        .lean(),
      computePublicStatus(event),
    ]);
    // Attach remaining seats to each category
    const categoriesWithSeats = categories.map((c) => ({
      ...c,
      seatsRemaining: Math.max(0, c.quantity - c.seatsBooked),
    }));

    res.json({
      success: true,
      data: {
        ...event.toObject(),
        formFields,
        ticketCategories: categoriesWithSeats,
        publicStatus,
      },
    });
  } catch (err) {
    next(err);
  }
});

export default router;
