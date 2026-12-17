import TicketCategory from "../models/ticketCategoryModel.js";
import Registration from "../models/registrationModel.js";

/**
 * Compute the public-facing registration state for an event.
 * Returns one of: "open" | "not_started" | "ended" | "full" | "closed" | "cancelled" | "unpublished"
 */
export async function computePublicStatus(event) {
  if (event.status === "cancelled") return "cancelled";
  if (event.status === "closed") return "closed";
  if (event.status !== "published") return "unpublished";

  const now = new Date();
  if (event.regStartDate && now < event.regStartDate) return "not_started";
  if (event.regEndDate && now > event.regEndDate) return "ended";

  // Event-level cap
  if (event.maxRegistrations > 0) {
    const total = await Registration.countDocuments({
      eventId: event._id,
      status: "confirmed",
    });
    if (total >= event.maxRegistrations) return "full";
  }

  // All categories full?
  const categories = await TicketCategory.find({
    eventId: event._id,
    isActive: true,
  }).lean();
  if (categories.length > 0) {
    const anyAvailable = categories.some(
      (c) => c.seatsBooked < c.quantity
    );
    if (!anyAvailable) return "full";
  }

  return "open";
}