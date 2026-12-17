import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  RiCheckLine,
  RiCalendarLine,
  RiMapPinLine,
  RiTicketLine,
  RiMailLine,
} from "@remixicon/react";
import { registrationApi } from "../../lib/registrationApi.js";

export default function RegistrationSuccessPage() {
  const { registrationId } = useParams();
  const [reg, setReg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    registrationApi
      .getByCode(registrationId)
      .then(setReg)
      .catch((err) => setError(err.message || "Registration not found"))
      .finally(() => setLoading(false));
  }, [registrationId]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
      </div>
    );
  }

  if (error || !reg) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">Registration not found</h1>
          <p className="mt-2 text-sm text-slate-600">
            Check your registration ID or contact the organizer.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 hover:bg-indigo-700"
          >
            Go home
          </Link>
        </div>
      </div>
    );
  }

  const date = reg.event?.eventDate ? new Date(reg.event.eventDate) : null;

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-xl px-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <RiCheckLine size={32} />
          </span>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            You're registered! 🎉
          </h1>
          <p className="mt-2 text-slate-600">
            A confirmation email has been sent to{" "}
            <strong>{reg.attendeeEmail}</strong>
          </p>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Registration ID
            </p>
            <p className="mt-1 font-mono text-lg font-bold text-slate-900">
              {reg.registrationId}
            </p>
          </div>

          <div className="mt-4 space-y-2 text-left text-sm text-slate-700">
            <div className="flex items-center gap-2">
              <RiTicketLine size={16} className="text-indigo-600" />
              <span className="font-semibold">{reg.event?.name}</span>
            </div>
            {reg.category?.name && (
              <div className="flex items-center gap-2">
                <RiTicketLine size={16} className="text-slate-400" />
                {reg.category.name}
              </div>
            )}
            {date && (
              <div className="flex items-center gap-2">
                <RiCalendarLine size={16} className="text-slate-400" />
                {date.toLocaleDateString(undefined, {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>
            )}
            {reg.event?.venue && (
              <div className="flex items-center gap-2">
                <RiMapPinLine size={16} className="text-slate-400" />
                {reg.event.venue}
              </div>
            )}
            <div className="flex items-center gap-2">
              <RiMailLine size={16} className="text-slate-400" />
              {reg.attendeeEmail}
            </div>
          </div>

          <p className="mt-6 text-xs text-slate-500">
            Save your registration ID — you'll need it at the venue.
          </p>
        </div>
      </div>
    </div>
  );
}