import Event from "../models/eventModel.js";

export async function requireEventOwnership(req, res, next) {
  try {
    const event = await Event.findById(req.params.eventId || req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: "Event not found" });
    }
    if (event.orgId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }
    req.event = event;
    next();
  } catch (err) {
    next(err);
  }
}