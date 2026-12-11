import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  RiAddLine,
  RiCalendarLine,
  RiMapPinLine,
  RiArrowRightLine,
  RiEditLine,
} from "@remixicon/react";
import { eventApi } from "../../lib/eventApi.js";

const statusStyles = {
  draft: "bg-slate-100 text-slate-700",
  published: "bg-emerald-100 text-emerald-700",
  closed: "bg-amber-100 text-amber-700",
  cancelled: "bg-rose-100 text-rose-700",
};

export default function EventsListPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    eventApi
      .list()
      .then(setEvents)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
            Events
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Your events
          </h1>
        </div>
        <Link
          to="/dashboard/events/new"
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-md shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700"
        >
          <RiAddLine className="mr-2" size={18} /> Create event
        </Link>
      </div>

      {loading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-20 animate-pulse rounded-xl bg-slate-100"
            />
          ))}
        </div>
      ) : events.length ? (
        <div className="space-y-2">
          {events.map((e) => (
            <div
              key={e._id}
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-indigo-200 hover:shadow-sm"
            >
              {e.bannerUrl ? (
                <img
                  src={e.bannerUrl}
                  alt=""
                  className="h-16 w-24 rounded-lg object-cover"
                />
              ) : (
                <div className="flex h-16 w-24 items-center justify-center rounded-lg bg-slate-100 text-slate-400">
                  <RiCalendarLine size={24} />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate font-semibold text-slate-900">
                    {e.name}
                  </h3>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${statusStyles[e.status]}`}
                  >
                    {e.status}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap gap-3 text-xs text-slate-500">
                  {e.eventDate && (
                    <span className="inline-flex items-center gap-1">
                      <RiCalendarLine size={14} />
                      {new Date(e.eventDate).toLocaleDateString()}
                    </span>
                  )}
                  {e.venue && (
                    <span className="inline-flex items-center gap-1">
                      <RiMapPinLine size={14} /> {e.venue}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex shrink-0 flex-row items-center gap-2 whitespace-nowrap">
                <Link
                  to={`/dashboard/events/${e._id}/edit`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                  aria-label="Edit event"
                >
                  <RiEditLine size={16} />
                </Link>
                <Link
                  to={`/dashboard/events/${e._id}`}
                  className="inline-flex h-9 items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  Manage <RiArrowRightLine size={16} />
                </Link>
                
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="font-semibold text-slate-900">No events yet</p>
          <p className="mt-1 text-sm text-slate-500">
            Create your first event to get started.
          </p>
        </div>
      )}
    </div>
  );
}
