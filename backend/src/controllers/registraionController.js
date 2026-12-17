import mongoose from "mongoose";
import Event from "../models/eventModel.js";
import TicketCategory from "../models/ticketCategoryModel.js";
import FormField from "../models/formFieldModel.js";
import Registration from "../models/registrationModel.js";
import AttendeeData from "../models/attendeeModel.js";
import { registrationSchema } from "../validators/registrationValidator.js";
import { generateRegistrationId } from "../utils/registrationId.js";
import { sendEmail } from "../utils/mailer.js";
import { computePublicStatus } from "../utils/publicStatus.js";

// POST /api/public/events/:slug/register
export async function createRegistration(req, res, next) {
  try {
    const data = registrationSchema.parse(req.body);

    const event = await Event.findOne({
      slug: req.params.slug,
      status: "published",
    });
    if (!event) {
      return res
        .status(404)
        .json({ success: false, message: "Event not found" });
    }

    // Server-side capacity + window check
    const publicStatus = await computePublicStatus(event);
    if (publicStatus !== "open") {
      const messages = {
        not_started: "Registration has not started yet",
        ended: "Registration has ended",
        full: "All seats are full",
        closed: "Registrations are closed",
        cancelled: "Event has been cancelled",
        unpublished: "Event is not published",
      };
      return res.status(400).json({
        success: false,
        message: messages[publicStatus] || "Registration is not available",
      });
    }

    const category = await TicketCategory.findOne({
      _id: data.ticketCategoryId,
      eventId: event._id,
      isActive: true,
    });
    if (!category) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid ticket category" });
    }

    // Validate dynamic answers against event form fields
    const fields = await FormField.find({ eventId: event._id }).lean();
    const answers = data.answers || {};
    const missing = [];
    for (const f of fields) {
      if (
        f.required &&
        (answers[f.fieldKey] === undefined ||
          answers[f.fieldKey] === "" ||
          answers[f.fieldKey] === null)
      ) {
        missing.push(f.label);
      }
      if (
        f.type === "email" &&
        answers[f.fieldKey] &&
        !/^\S+@\S+\.\S+$/.test(answers[f.fieldKey])
      ) {
        return res
          .status(400)
          .json({ success: false, message: `Invalid email for "${f.label}"` });
      }
      if (
        f.type === "phone" &&
        answers[f.fieldKey] &&
        !/^[0-9+\-\s]{7,15}$/.test(answers[f.fieldKey])
      ) {
        return res
          .status(400)
          .json({ success: false, message: `Invalid phone for "${f.label}"` });
      }
    }
    if (missing.length > 0) {
      return res
        .status(400)
        .json({
          success: false,
          message: `Required fields missing: ${missing.join(", ")}`,
        });
    }

    // Find attendee name and email from answers (by fieldKey) for convenience
    const nameField = fields.find(
      (f) => f.fieldKey === "fullName" || f.type === "text",
    );
    const emailField = fields.find(
      (f) => f.fieldKey === "email" || f.type === "email",
    );
    const phoneField = fields.find(
      (f) => f.fieldKey === "phone" || f.type === "phone",
    );

    const attendeeName = answers[nameField?.fieldKey] || "Attendee";
    const attendeeEmail = answers[emailField?.fieldKey] || "";
    const attendeePhone = answers[phoneField?.fieldKey] || "";

    // Atomic seat increment — prevents overbooking
    const updatedCategory = await TicketCategory.findOneAndUpdate(
      {
        _id: category._id,
        $expr: { $lt: ["$seatsBooked", "$quantity"] },
      },
      { $inc: { seatsBooked: 1 } },
      { new: true },
    );
    if (!updatedCategory) {
      return res
        .status(400)
        .json({ success: false, message: "This ticket category is full" });
    }

    // Event-level cap check (after increment)
    if (event.maxRegistrations > 0) {
      const total = await Registration.countDocuments({
        eventId: event._id,
        status: "confirmed",
      });
      if (total >= event.maxRegistrations) {
        // Roll back the seat increment
        await TicketCategory.findByIdAndUpdate(category._id, {
          $inc: { seatsBooked: -1 },
        });
        return res
          .status(400)
          .json({
            success: false,
            message: "Event registration limit reached",
          });
      }
    }

    // Create registration + attendee data
    const registrationId = generateRegistrationId(event.slug);
    const registration = await Registration.create({
      eventId: event._id,
      ticketCategoryId: category._id,
      registrationId,
      attendeeName,
      attendeeEmail,
      attendeePhone,
      status: "confirmed",
    });

    await AttendeeData.create({
      registrationId: registration._id,
      eventId: event._id,
      answers,
    });

    // Send confirmation email (best-effort)
    sendEmail({
      to: attendeeEmail,
      subject: `Registration confirmed — ${event.name}`.replace(
        /[\r\n]+/g,
        " ",
      ),
      template: "registrationConfirmation",
      data: {
        attendeeName,
        eventName: event.name,
        eventDate: event.eventDate,
        venue: event.venue,
        registrationId,
        categoryName: category.name,
      },
    }).catch((err) =>
      console.error("Failed to send registration confirmation email:", err),
    );

    res.status(201).json({
      success: true,
      data: {
        registrationId: registration.registrationId,
        attendeeName,
        attendeeEmail,
        eventName: event.name,
        eventSlug: event.slug,
        categoryName: category.name,
      },
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/public/registrations/:registrationId — confirmation lookup
export async function getRegistrationByCode(req, res, next) {
  try {
    const reg = await Registration.findOne({
      registrationId: req.params.registrationId,
    })
      .populate("eventId", "name slug eventDate venue")
      .populate("ticketCategoryId", "name")
      .lean();
    if (!reg) {
      return res
        .status(404)
        .json({ success: false, message: "Registration not found" });
    }
    res.json({
      success: true,
      data: {
        registrationId: reg.registrationId,
        attendeeName: reg.attendeeName,
        attendeeEmail: reg.attendeeEmail,
        status: reg.status,
        createdAt: reg.createdAt,
        event: reg.eventId,
        category: reg.ticketCategoryId,
      },
    });
  } catch (err) {
    next(err);
  }
}
