import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  RiCalendarEventLine,
  RiCalendarCheckLine,
  RiUserAddLine,
  RiBarChartBoxLine,
  RiAddLine,
} from "@remixicon/react";

import { useAuth } from "../hooks/useAuth.js";
import { dashboardApi } from "../../lib/dashboardApi.js"

import StatCard from "../components/StatCard.jsx";
import EventRow from "../components/EventRow.jsx";
import RecentRegistrations from "../components/RecentRegistrations.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function DashboardPage() {
  const { user } = useAuth();

  // Dashboard states
  const [stats, setStats] = useState(null);
  const [upcoming, setUpcoming] = useState([]);
  const [past, setPast] = useState([]);
  const [recent, setRecent] = useState([]);

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch dashboard data
  const fetchDashboard = useCallback(
    () =>
      Promise.resolve()
        .then(() =>
          Promise.all([
            dashboardApi.getStats(),
            dashboardApi.getEvents("upcoming"),
            dashboardApi.getEvents("past"),
            dashboardApi.getRecentRegistrations(5),
          ]),
        )
        .then(([statsData, upcomingData, pastData, recentData]) => {
          setStats(statsData);
          setUpcoming(upcomingData);
          setPast(pastData);
          setRecent(recentData);
        })
        .catch((err) => {
          console.error("Dashboard API Error:", err);
          setError(
            err?.response?.data?.message ||
              err?.message ||
              "Failed to load dashboard. Please try again.",
          );
        })
        .finally(() => {
          setLoading(false);
        }),
    [],
  );

  // Initial API call
  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  function handleRetry() {
    setLoading(true);
    setError(null);
    fetchDashboard();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
            Dashboard
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Welcome back, {user?.name?.split(" ")[0] || "there"} 👋
          </h1>

          <p className="mt-1 text-slate-600">
            Here's what's happening with your events.
          </p>
        </div>

        <Link
          to="/dashboard/events/new"
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-md shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700"
        >
          <RiAddLine className="mr-2" size={18} />
          Create event
        </Link>
      </div>

      {/* Error handling */}
      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}

          <button
            onClick={handleRetry}
            disabled={loading}
            className="ml-2 font-semibold underline disabled:opacity-50"
          >
            {loading ? "Retrying..." : "Retry"}
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total events"
          value={loading ? "…" : (stats?.totalEvents ?? 0)}
          icon={RiCalendarEventLine}
          accent="indigo"
        />

        <StatCard
          label="Active events"
          value={loading ? "…" : (stats?.activeEvents ?? 0)}
          icon={RiCalendarCheckLine}
          accent="emerald"
        />

        <StatCard
          label="Total registrations"
          value={loading ? "…" : (stats?.totalRegistrations ?? 0)}
          icon={RiUserAddLine}
          accent="sky"
        />

        <StatCard
          label="Avg. per event"
          value={
            loading
              ? "…"
              : stats?.totalEvents
                ? Math.round(stats.totalRegistrations / stats.totalEvents)
                : 0
          }
          icon={RiBarChartBoxLine}
          accent="violet"
        />
      </div>

      {/* Upcoming Events */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Upcoming events</h2>

          <Link
            to="/dashboard/events"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View all →
          </Link>
        </div>

        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-16 animate-pulse rounded-xl bg-slate-100"
              />
            ))}
          </div>
        ) : upcoming.length ? (
          <div className="space-y-2">
            {upcoming.slice(0, 5).map((event) => (
              <EventRow key={event._id} event={event} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No upcoming events"
            description="Create your first event to get started."
          />
        )}
      </section>

      {/* Recent Registrations */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            Recent registrations
          </h2>
        </div>

        {loading ? (
          <div className="h-24 animate-pulse rounded-xl bg-slate-100" />
        ) : (
          <RecentRegistrations rows={recent} />
        )}
      </section>

      {/* Past Events */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Past events</h2>
        </div>

        {loading ? (
          <div className="space-y-2">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="h-16 animate-pulse rounded-xl bg-slate-100"
              />
            ))}
          </div>
        ) : past.length ? (
          <div className="space-y-2">
            {past.slice(0, 3).map((event) => (
              <EventRow key={event._id} event={event} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No past events"
            description="Past events will appear here."
          />
        )}
      </section>
    </div>
  );
}