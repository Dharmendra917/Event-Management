import slugify from "slugify";
import Event from "../models/eventModel.js";
import Registration from "../models/registrationModel.js";
import TicketCategory from "../models/ticketCategoryModel.js";
import {
  uploadToImageKit,
  deleteFromImageKit,
} from "../utils/imagekitUpload.js";
import {
  createEventSchema,
  updateEventSchema,
} from "../validators/eventValidator.js";

// POST /api/events
export async function createEvent(req, res, next) {
  try {
    const data = createEventSchema.parse(req.body);

    // Generate a unique slug from the event name.
    const baseSlug = slugify(data.name, { lower: true, strict: true });
    let slug = baseSlug;
    let suffix = 1;
    while (await Event.exists({ slug })) {
      slug = `${baseSlug}-${suffix++}`;
    }

    const event = await Event.create({
      orgId: req.user._id,
      ...data,
      slug,
      status: "draft",
    });

    // Upload banner if provided.
    if (req.files?.banner?.[0]) {
      const file = req.files.banner[0];
      const { url, fileId } = await uploadToImageKit(
        file.buffer,
        `banner-${event._id}-${Date.now()}`,
        "/events/banners",
      );
      event.bannerUrl = url;
      event.bannerFileId = fileId; // Store for later deletion.
    }

    // Upload logo if provided.
    if (req.files?.logo?.[0]) {
      const file = req.files.logo[0];
      const { url, fileId } = await uploadToImageKit(
        file.buffer,
        `logo-${event._id}-${Date.now()}`,
        "/events/logos",
      );
      event.logoUrl = url;
      event.logoFileId = fileId;
    }

    await event.save();
    res.status(201).json({ success: true, data: event });
  } catch (err) {
    next(err);
  }
}

// GET /api/events (list current org's events)
export async function listEvents(req, res, next) {
  try {
    const events = await Event.find({ orgId: req.user._id })
      .sort({ createdAt: -1 })
      .select("name slug status eventDate venue bannerUrl logoUrl");
    res.json({ success: true, data: events });
  } catch (err) {
    next(err);
  }
}

// GET /api/events/:id
export async function getEvent(req, res) {
  // req.event is set by requireEventOwnership middleware.
  res.json({ success: true, data: req.event });
}

// PUT /api/events/:id
export async function updateEvent(req, res, next) {
  try {
    const data = updateEventSchema.parse(req.body);
    const event = req.event;

    // If the name changes, regenerate the slug.
    if (data.name && data.name !== event.name) {
      const baseSlug = slugify(data.name, { lower: true, strict: true });
      let slug = baseSlug;
      let suffix = 1;
      while (await Event.exists({ slug, _id: { $ne: event._id } })) {
        slug = `${baseSlug}-${suffix++}`;
      }
      event.slug = slug;
    }

    Object.assign(event, data);

    // Replace banner if a new file is provided.
    if (req.files?.banner?.[0]) {
      // Delete the old file from ImageKit before uploading the new one.
      if (event.bannerFileId) await deleteFromImageKit(event.bannerFileId);
      const file = req.files.banner[0];
      const { url, fileId } = await uploadToImageKit(
        file.buffer,
        `banner-${event._id}-${Date.now()}`,
        "/events/banners",
      );
      event.bannerUrl = url;
      event.bannerFileId = fileId;
    }

    // Replace logo if a new file is provided.
    if (req.files?.logo?.[0]) {
      if (event.logoFileId) await deleteFromImageKit(event.logoFileId);
      const file = req.files.logo[0];
      const { url, fileId } = await uploadToImageKit(
        file.buffer,
        `logo-${event._id}-${Date.now()}`,
        "/events/logos",
      );
      event.logoUrl = url;
      event.logoFileId = fileId;
    }

    await event.save();
    res.json({ success: true, data: event });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/events/:id
export async function deleteEvent(req, res, next) {
  try {
    const event = req.event;

    // Clean up uploaded files from ImageKit.
    if (event.bannerFileId) await deleteFromImageKit(event.bannerFileId);
    if (event.logoFileId) await deleteFromImageKit(event.logoFileId);

    await event.deleteOne();
    res.json({ success: true, message: "Event deleted" });
  } catch (err) {
    next(err);
  }
}

// GET /api/events/:id/stats — per-event stats for the detail page
export async function getEventStats(req, res, next) {
  try {
    const event = req.event;

    const [registrations, categories] = await Promise.all([
      Registration.countDocuments({ eventId: event._id, status: "confirmed" }),
      TicketCategory.find({ eventId: event._id }).select(
        "name quantity seatsBooked",
      ),
    ]);

    res.json({
      success: true,
      data: {
        totalRegistrations: registrations,
        categories: categories.map((c) => ({
          name: c.name,
          quantity: c.quantity,
          seatsBooked: c.seatsBooked,
          seatsRemaining: c.quantity - c.seatsBooked,
        })),
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function saveLandingPage(req, res, next) {
  try {
    const puckData = req.body;

    if (!puckData && typeof puckData === "object") {
      res.status(400).json({
        success: false,
        message: "Invalid Puch data format.",
      });
    }

    const event = req.event;
    event.landingPageData = puckData;
    await event.save();

    res
      .status(200)
      .json({ success: true, message: "Landing page updated successfully!" });
  } catch (err) {
    next(err);
  }
}

// PATCH /api/events/:id/status
export async function updateEventStatus(req, res, next) {
  try {
    const { status } = req.body;
    const allowed = ["draft", "published", "closed", "cancelled"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const event = req.event;

    // Publishing requires at least a name and date; slug must exist.
    if (status === "published") {
      if (!event.name || !event.eventDate) {
        return res.status(400).json({
          success: false,
          message: "Event name and date are required before publishing",
        });
      }
      if (!event.slug) {
        return res.status(400).json({
          success: false,
          message: "Event slug is missing",
        });
      }
    }

    event.status = status;
    await event.save();
    res.json({ success: true, data: event });
  } catch (err) {
    next(err);
  }
}