import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { RiCalendarLine, RiMapPinLine, RiGlobalLine } from "@remixicon/react";
import { eventApi } from "../../lib/eventApi.js";

export default function PublicEventPage() {
  const { slug } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    eventApi
      .getPublic(slug)
      .then(setEvent)
      .catch((err) => setError(err.message || "Event not found"))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">Event not found</h1>
          <p className="mt-2 text-sm text-slate-600">
            This event may be unpublished or no longer available.
          </p>
        </div>
      </div>
    );
  }

  const date = event.eventDate ? new Date(event.eventDate) : null;

  return (
    <div className="min-h-screen bg-slate-50">
      {event.bannerUrl && (
        <img
          src={event.bannerUrl}
          alt=""
          className="h-64 w-full object-cover"
        />
      )}
      <div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          {event.name}
        </h1>
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
          {date && (
            <span className="inline-flex items-center gap-1.5">
              <RiCalendarLine size={16} />
              {date.toLocaleDateString(undefined, {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
              {event.startTime && ` · ${event.startTime}`}
            </span>
          )}
          {event.venue && (
            <span className="inline-flex items-center gap-1.5">
              <RiMapPinLine size={16} />
              {event.venue}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <RiGlobalLine size={16} />
            {event.mode === "online" ? "Online" : "Offline"}
          </span>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">About this event</h2>
          <p className="mt-2 whitespace-pre-line leading-7 text-slate-600">
            {event.description || "No description provided."}
          </p>
        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          Registration form coming in Phase 5.
        </p>
      </div>
    </div>
  );
}