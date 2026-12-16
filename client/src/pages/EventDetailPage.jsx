import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  RiArrowLeftLine,
  RiCalendarLine,
  RiMapPinLine,
  RiGlobalLine,
  RiEditLine,
  RiDeleteBinLine,
  RiPlayCircleLine,
  RiPauseCircleLine,
  RiStopCircleLine,
  RiExternalLinkLine,
  RiGroupLine,
  RiTicketLine,
  RiTimeLine,
  RiLayoutLine,
  RiFileList3Line,
} from "@remixicon/react";
import toast from "react-hot-toast";
import { eventApi } from "../../lib/eventApi.js";
import ConfirmDialog from "../components/ConfirmDialog.jsx";

const statusStyles = {
  draft: "bg-slate-100 text-slate-700",
  published: "bg-emerald-100 text-emerald-700",
  closed: "bg-amber-100 text-amber-700",
  cancelled: "bg-rose-100 text-rose-700",
};

export default function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [confirm, setConfirm] = useState(null);

  async function load() {
    setLoading(true);
    try {
      const [e, s] = await Promise.all([
        eventApi.get(id),
        eventApi.getStats(id).catch(() => null),
      ]);
      setEvent(e);
      setStats(s);
    } catch (err) {
      toast.error(err.message || "Failed to load event");
      navigate("/dashboard/events");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [id]);

  async function changeStatus(status) {
    setActionLoading(true);
    try {
      const updated = await eventApi.updateStatus(id, status);
      setEvent(updated);
      toast.success(`Event ${status}`);
    } catch (err) {
      toast.error(err.message || "Failed to update status");
    } finally {
      setActionLoading(false);
    }
  }

  async function onDelete() {
    setActionLoading(true);
    try {
      await eventApi.remove(id);
      toast.success("Event deleted");
      navigate("/dashboard/events");
    } catch (err) {
      toast.error(err.message || "Failed to delete event");
      setActionLoading(false);
    }
  }

  if (loading || !event) {
    return (
      <div className="mx-auto max-w-5xl space-y-4">
        <div className="h-10 w-40 animate-pulse rounded-xl bg-slate-100" />
        <div className="h-48 animate-pulse rounded-2xl bg-slate-100" />
        <div className="h-64 animate-pulse rounded-2xl bg-slate-100" />
      </div>
    );
  }

  const date = event.eventDate ? new Date(event.eventDate) : null;
  const publicUrl = `/event/${event.slug}`;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <button
        onClick={() => navigate("/dashboard/events")}
        className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-indigo-700"
      >
        <RiArrowLeftLine size={16} /> All events
      </button>

      {/* Header card */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {event.bannerUrl && (
          <img
            src={event.bannerUrl}
            alt=""
            className="h-48 w-full object-cover"
          />
        )}
        <div className="p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                  {event.name}
                </h1>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${statusStyles[event.status]}`}
                >
                  {event.status}
                </span>
              </div>
              <p className="mt-1 max-w-2xl text-sm text-slate-600">
                {event.description || "No description"}
              </p>

              <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
                {date && (
                  <span className="inline-flex items-center gap-1.5">
                    <RiCalendarLine size={16} />
                    {date.toLocaleDateString(undefined, {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                    {event.startTime && ` · ${event.startTime}`}
                    {event.endTime && ` – ${event.endTime}`}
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
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                to={`/dashboard/events/${event._id}/edit`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                <RiEditLine size={16} /> Edit
              </Link>
              <button
                onClick={() => setConfirm({ type: "delete" })}
                className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-50"
              >
                <RiDeleteBinLine size={16} /> Delete
              </button>
            </div>
          </div>

          {/* Status actions */}
          <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
            {event.status === "draft" && (
              <button
                onClick={() => changeStatus("published")}
                disabled={actionLoading}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-200 transition hover:bg-emerald-700 disabled:opacity-60"
              >
                <RiPlayCircleLine size={16} /> Publish event
              </button>
            )}
            {event.status === "published" && (
              <>
                <button
                  onClick={() => changeStatus("closed")}
                  disabled={actionLoading}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-amber-200 transition hover:bg-amber-600 disabled:opacity-60"
                >
                  <RiPauseCircleLine size={16} /> Close registrations
                </button>
                <button
                  onClick={() => setConfirm({ type: "cancel" })}
                  disabled={actionLoading}
                  className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-50 disabled:opacity-60"
                >
                  <RiStopCircleLine size={16} /> Cancel event
                </button>
              </>
            )}
            {event.status === "closed" && (
              <button
                onClick={() => changeStatus("published")}
                disabled={actionLoading}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 disabled:opacity-60"
              >
                <RiPlayCircleLine size={16} /> Reopen registrations
              </button>
            )}
            {event.status === "published" && (
              <Link
                to={publicUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                <RiExternalLinkLine size={16} /> View public page
              </Link>
            )}
            <Link
              to={`/dashboard/events/${event._id}/builder`}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700"
            >
              <RiLayoutLine size={16} /> Build landing page
            </Link>

            <Link
              to={`/dashboard/events/${event._id}/form-builder`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
            >
              <RiFileList3Line size={16} /> Build form
            </Link>
            <Link
              to={`/dashboard/events/${event._id}/tickets`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
            >
              <RiTicketLine size={16} /> Tickets & capacity
            </Link>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100">
              <RiGroupLine size={20} />
            </span>
            <div>
              <p className="text-sm text-slate-500">Registrations</p>
              <p className="text-2xl font-bold text-slate-900">
                {stats?.totalRegistrations ?? 0}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
              <RiTicketLine size={20} />
            </span>
            <div>
              <p className="text-sm text-slate-500">Ticket categories</p>
              <p className="text-2xl font-bold text-slate-900">
                {stats?.categories?.length ?? 0}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700 ring-1 ring-sky-100">
              <RiTimeLine size={20} />
            </span>
            <div>
              <p className="text-sm text-slate-500">Seats remaining</p>
              <p className="text-2xl font-bold text-slate-900">
                {stats?.categories?.reduce(
                  (sum, c) => sum + c.seatsRemaining,
                  0,
                ) ?? 0}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ticket categories (if any) */}
      {stats?.categories?.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">
            Ticket categories
          </h2>
          <div className="space-y-2">
            {stats.categories.map((c, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
              >
                <span className="font-medium text-slate-800">{c.name}</span>
                <span className="text-sm text-slate-600">
                  {c.seatsBooked} / {c.quantity} booked · {c.seatsRemaining}{" "}
                  left
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      <ConfirmDialog
        open={confirm?.type === "delete"}
        title="Delete this event?"
        description="This will permanently remove the event and its uploaded images from ImageKit. Registrations will remain orphaned."
        confirmLabel="Delete event"
        danger
        loading={actionLoading}
        onConfirm={onDelete}
        onCancel={() => setConfirm(null)}
      />

      <ConfirmDialog
        open={confirm?.type === "cancel"}
        title="Cancel this event?"
        description="The event will be marked as cancelled and the public page will stop accepting registrations."
        confirmLabel="Cancel event"
        danger
        loading={actionLoading}
        onConfirm={async () => {
          await changeStatus("cancelled");
          setConfirm(null);
        }}
        onCancel={() => setConfirm(null)}
      />
    </div>
  );
}
