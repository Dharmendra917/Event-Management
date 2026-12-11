import { Link } from "react-router-dom";
import { RiCalendarLine, RiMapPinLine, RiArrowRightLine } from "@remixicon/react";

const statusStyles = {
  draft: "bg-slate-100 text-slate-700",
  published: "bg-emerald-100 text-emerald-700",
  closed: "bg-amber-100 text-amber-700",
  cancelled: "bg-rose-100 text-rose-700",
};

export default function EventRow({ event }) {
  const date = event.eventDate ? new Date(event.eventDate) : null;
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-indigo-200 hover:shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="truncate font-semibold text-slate-900">{event.name}</h3>
          <span className={`rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${statusStyles[event.status] || statusStyles.draft}`}>
            {event.status}
          </span>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
          {date && (
            <span className="inline-flex items-center gap-1">
              <RiCalendarLine size={14} />
              {date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}
              {event.startTime && ` · ${event.startTime}`}
            </span>
          )}
          {event.venue && (
            <span className="inline-flex items-center gap-1">
              <RiMapPinLine size={14} />
              {event.venue}
            </span>
          )}
        </div>
      </div>
      <Link
        to={`/dashboard/events/${event._id}`}
        className="inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
      >
        Manage
        <RiArrowRightLine size={16} className="ml-1" />
      </Link>
    </div>
  );
}