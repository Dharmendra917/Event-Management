import Event from "../models/eventModel.js";
import Registration from "../models/registrationModel.js";

// GET /api/dashboard/stats
export async function getStats(req, res, next) {
  try {
    const orgId = req.user._id;
    const now = new Date();

    const [totalEvents, activeEvents, totalRegistrations] = await Promise.all([
      Event.countDocuments({ orgId }),
      Event.countDocuments({ orgId, status: "published", eventDate: { $gte: now } }),
      Registration.aggregate([
        { $lookup: { from: "events", localField: "eventId", foreignField: "_id", as: "event" } },
        { $unwind: "$event" },
        { $match: { "event.orgId": orgId } },
        { $count: "count" },
      ]).then((r) => r[0]?.count || 0),
    ]);

    res.json({
      success: true,
      data: { totalEvents, activeEvents, totalRegistrations },
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/dashboard/events?status=upcoming|past
export async function getEvents(req, res, next) {
  try {
    const orgId = req.user._id;
    const now = new Date();
    const status = req.query.status;

    const filter = { orgId };
    if (status === "upcoming") filter.eventDate = { $gte: now };
    if (status === "past") filter.eventDate = { $lt: now };

    const events = await Event.find(filter)
      .sort({ eventDate: status === "past" ? -1 : 1 })
      .limit(20)
      .select("name slug status eventDate startTime venue mode bannerUrl");

    res.json({ success: true, data: events });
  } catch (err) {
    next(err);
  }
}

// GET /api/dashboard/registrations?limit=5
export async function getRecentRegistrations(req, res, next) {
  try {
    const orgId = req.user._id;
    const limit = Math.min(parseInt(req.query.limit) || 5, 20);

    const rows = await Registration.aggregate([
      { $lookup: { from: "events", localField: "eventId", foreignField: "_id", as: "event" } },
      { $unwind: "$event" },
      { $match: { "event.orgId": orgId } },
      { $sort: { createdAt: -1 } },
      { $limit: limit },
      {
        $project: {
          _id: 1,
          registrationId: 1,
          attendeeName: 1,
          attendeeEmail: 1,
          status: 1,
          createdAt: 1,
          "event.name": 1,
          "event.slug": 1,
        },
      },
    ]);

    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
}