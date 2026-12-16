import TicketCategory from "../models/ticketCategoryModel.js";
import Event from "../models/eventModel.js";
import Registration from "../models/registrationModel.js";
import {
  ticketCategoriesArraySchema,
  registrationWindowSchema,
} from "../validators/ticketCategoryValidator.js";

// GET /api/events/:id/ticket-categories
export async function getCategories(req, res, next) {
  try {
    const categories = await TicketCategory.find({ eventId: req.event._id })
      .sort({ order: 1 })
      .lean();
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
}

// PUT /api/events/:id/ticket-categories — replace all categories
export async function saveCategories(req, res, next) {
  try {
    const { categories } = ticketCategoriesArraySchema.parse(req.body);
    const eventId = req.event._id;

    // Prevent duplicate names within the incoming list
    const names = categories.map((c) => c.name.toLowerCase());
    if (new Set(names).size !== names.length) {
      return res
        .status(400)
        .json({ success: false, message: "Duplicate category names found" });
    }

    // Preserve seatsBooked for existing categories matched by name
    const existing = await TicketCategory.find({ eventId }).lean();
    const bookedByName = new Map(
      existing.map((c) => [c.name.toLowerCase(), c.seatsBooked])
    );

    await TicketCategory.deleteMany({ eventId });

    if (categories.length > 0) {
      const docs = categories.map((c, idx) => ({
        eventId,
        name: c.name,
        description: c.description || "",
        quantity: c.quantity,
        seatsBooked: bookedByName.get(c.name.toLowerCase()) || 0,
        isActive: c.isActive !== false,
        order: idx,
      }));
      await TicketCategory.insertMany(docs);
    }

    const saved = await TicketCategory.find({ eventId }).sort({ order: 1 }).lean();
    res.json({ success: true, data: saved });
  } catch (err) {
    next(err);
  }
}

// PATCH /api/events/:id/registration-window
export async function updateRegistrationWindow(req, res, next) {
  try {
    const data = registrationWindowSchema.parse(req.body);
    const event = req.event;

    if (data.regStartDate) event.regStartDate = new Date(data.regStartDate);
    if (data.regEndDate) event.regEndDate = new Date(data.regEndDate);
    if (data.maxRegistrations !== undefined)
      event.maxRegistrations = data.maxRegistrations;

    await event.save();
    res.json({
      success: true,
      data: {
        regStartDate: event.regStartDate,
        regEndDate: event.regEndDate,
        maxRegistrations: event.maxRegistrations,
      },
    });
  } catch (err) {
    next(err);
  }
}

// Helper used by later registration flow
export async function checkCapacity(eventId, categoryId) {
  const event = await Event.findById(eventId);
  if (!event) return { ok: false, reason: "Event not found" };

  const now = new Date();
  if (event.regStartDate && now < event.regStartDate)
    return { ok: false, reason: "Registration has not started" };
  if (event.regEndDate && now > event.regEndDate)
    return { ok: false, reason: "Registration has ended" };
  if (event.status !== "published")
    return { ok: false, reason: "Event is not accepting registrations" };

  // Event-level cap
  if (event.maxRegistrations > 0) {
    const total = await Registration.countDocuments({ eventId, status: "confirmed" });
    if (total >= event.maxRegistrations)
      return { ok: false, reason: "Event registration limit reached" };
  }

  // Category-level cap
  const category = await TicketCategory.findById(categoryId);
  if (!category || !category.isActive)
    return { ok: false, reason: "Ticket category is not available" };
  if (category.seatsBooked >= category.quantity)
    return { ok: false, reason: "This ticket category is full" };

  return { ok: true, category };
}
