import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import {
  RiCalendarLine,
  RiMapPinLine,
  RiGlobalLine,
  RiTimeLine,
} from "@remixicon/react";
// Import Puck's Render component and its base styles
import { Render } from "@puckeditor/core";
import "@puckeditor/core/puck.css";
// Import the same config used by the builder
import { puckConfig } from "../../lib/puckConfig.jsx";
import PublicRegistrationForm from "../components/PublicRegistrationForm.jsx";
import { usePublicEvent } from "../hooks/usePublicEvent.js";

const statusBanners = {
  open: {
    title: "Registration is open",
    description: "Reserve your place while registration is available.",
    className: "border-emerald-200 bg-emerald-50 text-emerald-950",
    dotClass: "bg-emerald-500",
  },
  not_started: {
    title: "Registration opens soon",
    description: "Registration is not open yet. Check back closer to the event.",
    className: "border-sky-200 bg-sky-50 text-sky-950",
    dotClass: "bg-sky-500",
  },
  ended: {
    title: "Registration has ended",
    description: "The registration period for this event has passed.",
    className: "border-amber-200 bg-amber-50 text-amber-950",
    dotClass: "bg-amber-500",
  },
  full: {
    title: "This event is full",
    description: "All available places have been reserved.",
    className: "border-rose-200 bg-rose-50 text-rose-950",
    dotClass: "bg-rose-500",
  },
  closed: {
    title: "Registration is closed",
    description: "The organizer has closed registration for this event.",
    className: "border-slate-200 bg-slate-100 text-slate-800",
    dotClass: "bg-slate-500",
  },
  cancelled: {
    title: "This event has been cancelled",
    description: "Registration is no longer available for this event.",
    className: "border-rose-200 bg-rose-50 text-rose-950",
    dotClass: "bg-rose-500",
  },
};

export default function PublicEventPage() {
  const { slug } = useParams();
  const { event, loading, error } = usePublicEvent(slug);
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const registrationDialogRef = useRef(null);

  useEffect(() => {
    const dialog = registrationDialogRef.current;
    if (registrationOpen && dialog && !dialog.open) dialog.showModal();
  }, [registrationOpen]);

  if (loading) {
    return (
      <div
        className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50"
        role="status"
      >
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
        <p className="text-sm font-medium text-slate-500">Loading event…</p>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-white to-indigo-50 px-4">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-slate-200/60 sm:p-10">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <RiCalendarLine size={28} aria-hidden="true" />
          </span>
          <h1 className="mt-5 text-2xl font-bold text-slate-900">
            Event not found
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            This event may be unpublished or no longer available.
          </p>
        </div>
      </div>
    );
  }

  const date = event.eventDate ? new Date(event.eventDate) : null;

  // Puck data is only valid if it has a content array with at least one block
  const hasLandingData =
    event.landingPageData &&
    Array.isArray(event.landingPageData.content) &&
    event.landingPageData.content.length > 0;
  const hasRegistrationForm = event.formFields?.length > 0;
  const canRegister = event.publicStatus === "open" && hasRegistrationForm;
  const registrationStatus = statusBanners[event.publicStatus] || {
    title: "Registration status unavailable",
    description: "Registration is not available right now.",
    className: "border-slate-200 bg-slate-50 text-slate-800",
    dotClass: "bg-slate-400",
  };
  const registrationDescription =
    event.publicStatus === "open" && !hasRegistrationForm
      ? "Registration is open, but the registration form is not available yet."
      : registrationStatus.description;

  return (
    <div className="min-h-screen bg-slate-50">
      {canRegister && (
        <div className="fixed right-4 top-4 z-40 flex items-center gap-2 rounded-xl border border-emerald-200 bg-white/95 p-1.5 shadow-lg backdrop-blur sm:right-6 sm:top-6">
          <span className="hidden px-2 text-sm font-semibold text-emerald-800 sm:inline">
            Registration open
          </span>
          <button
            type="button"
            aria-expanded={registrationOpen}
            aria-controls="event-registration-form"
            onClick={() => setRegistrationOpen(true)}
            className="inline-flex min-h-10 items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Register now
          </button>
        </div>
      )}

      <header className="relative isolate flex min-h-[22rem] items-end overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-800 to-violet-800 sm:min-h-[28rem]">
        {event.bannerUrl && (
          <img
            src={event.bannerUrl}
            alt=""
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/10"
        />
        <div className="mx-auto w-full max-w-6xl px-4 pb-14 pt-20 sm:px-6 sm:pb-16 lg:px-8">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              You’re invited
            </span>
            <h1 className="mt-5 break-words text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              {event.name}
            </h1>
            {event.description && (
              <p className="mt-4 line-clamp-3 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">
                {event.description}
              </p>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <section
          aria-label="Event details"
          className="relative -mt-7 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-900/5 sm:-mt-8 sm:grid-cols-2 sm:p-5 lg:grid-cols-4"
        >
          {date && (
            <div className="flex min-w-0 items-center gap-3 rounded-xl bg-slate-50 p-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                <RiCalendarLine size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Date
                </p>
                <p className="mt-0.5 truncate text-sm font-bold text-slate-900">
                  {date.toLocaleDateString(undefined, {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          )}
          {(event.startTime || event.endTime) && (
            <div className="flex min-w-0 items-center gap-3 rounded-xl bg-slate-50 p-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <RiTimeLine size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Time
                </p>
                <p className="mt-0.5 truncate text-sm font-bold text-slate-900">
                  {event.startTime}
                  {event.endTime && ` – ${event.endTime}`}
                </p>
              </div>
            </div>
          )}
          {event.venue && (
            <div className="flex min-w-0 items-start gap-3 rounded-xl bg-slate-50 p-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                <RiMapPinLine size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Venue
                </p>
                <p className="mt-0.5 break-words text-sm font-bold leading-5 text-slate-900">
                  {event.venue}
                </p>
              </div>
            </div>
          )}
          <div className="flex min-w-0 items-center gap-3 rounded-xl bg-slate-50 p-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <RiGlobalLine size={20} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Event format
              </p>
              <p className="mt-0.5 truncate text-sm font-bold capitalize text-slate-900">
                {event.mode === "online" ? "Online" : "In person"}
              </p>
            </div>
          </div>
        </section>

        <div
          className={`mx-auto mt-5 flex max-w-4xl items-start gap-3 rounded-2xl border p-4 shadow-sm sm:p-5 ${registrationStatus.className}`}
        >
          <span
            aria-hidden="true"
            className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${registrationStatus.dotClass}`}
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <p
                role="status"
                aria-live="polite"
                className="text-base font-bold"
              >
                {registrationStatus.title}
              </p>
            </div>
            <p className="mt-1 text-sm leading-5 opacity-90">
              {registrationDescription}
            </p>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-4xl">
          {!hasLandingData && (
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">
                About the event
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                What to expect
              </h2>
              <p className="mt-4 whitespace-pre-line text-base leading-8 text-slate-600">
                {event.description || "More event details will be shared soon."}
              </p>
            </section>
          )}

          {hasLandingData && (
            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-8">
              <Render config={puckConfig} data={event.landingPageData} />
            </section>
          )}

          {event.publicStatus === "open" && event.formFields?.length > 0 && (
            <dialog
              ref={registrationDialogRef}
              id="event-registration-form"
              aria-labelledby="registration-heading"
              aria-describedby="registration-description"
              onClose={() => setRegistrationOpen(false)}
              className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-3xl border-0 bg-white p-0 shadow-2xl backdrop:bg-slate-950/60"
            >
              <div className="p-5 sm:p-8">
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
                      Registration
                    </p>
                    <h2
                      id="registration-heading"
                      className="mt-1 text-2xl font-bold tracking-tight text-slate-900"
                    >
                      Reserve your place
                    </h2>
                    <p
                      id="registration-description"
                      className="mt-2 text-sm leading-6 text-slate-600"
                    >
                      Fill in the details below to register for this event.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => registrationDialogRef.current?.close()}
                    className="shrink-0 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600"
                  >
                    Close
                  </button>
                </div>
                <PublicRegistrationForm
                  fields={event.formFields}
                  eventSlug={event.slug}
                  ticketCategories={event.ticketCategories || []}
                />
              </div>
            </dialog>
          )}

        </div>
      </main>
    </div>
  );
}
