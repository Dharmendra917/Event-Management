import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Puck } from "@puckeditor/core";
import "@puckeditor/core/puck.css";
import {
  RiArrowLeftLine,
  RiExternalLinkLine,
  RiLoader4Line,
  RiErrorWarningLine,
} from "@remixicon/react";
import toast from "react-hot-toast";
import { puckConfig } from "../../lib/puckConfig.jsx";
import { eventApi } from "../../lib/eventApi.js";

export default function LandingPageBuilderPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Event document (includes name, slug, status, landingPageData)
  const [event, setEvent] = useState(null);
  // Initial data passed to Puck. Only used on first mount.
  const [puckData, setPuckData] = useState({ content: [], root: {} });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // Tracks whether the user has unsaved changes
  const [saving, setSaving] = useState(false);

  // ---------------------------------------------------------------
  // Load event + saved landing page data on mount
  // ---------------------------------------------------------------
  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await eventApi.get(id);
        if (cancelled) return;

        setEvent(data);

        // If the event already has saved Puck data, load it.
        // Otherwise Puck starts with an empty canvas.
        if (data.landingPageData && data.landingPageData.content) {
          setPuckData(data.landingPageData);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to load event");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  // ---------------------------------------------------------------
  // Called by Puck when the user clicks "Publish"
  // Receives the full Puck Data object: { content, root, zones }
  // ---------------------------------------------------------------
  async function handlePublish(newData) {
    setSaving(true);
    try {
      await eventApi.saveLandingPage(id, newData);
      // Update local state so the editor stays in sync
      setPuckData(newData);
      toast.success("Landing page saved");
    } catch (err) {
      toast.error(err.message || "Failed to save landing page");
    } finally {
      setSaving(false);
    }
  }

  // ---------------------------------------------------------------
  // Loading state — important because Puck's `data` prop is only read
  // on first mount. We must not render Puck until data is ready.
  // ---------------------------------------------------------------
  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <RiLoader4Line size={32} className="animate-spin text-indigo-600" />
        <p className="text-sm text-slate-500">Loading builder…</p>
      </div>
    );
  }

  // ---------------------------------------------------------------
  // Error state
  // ---------------------------------------------------------------
  if (error) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center">
        <RiErrorWarningLine size={32} className="mx-auto text-rose-600" />
        <p className="mt-3 font-semibold text-rose-800">{error}</p>
        <button
          onClick={() => navigate(`/dashboard/events/${id}`)}
          className="mt-4 rounded-xl border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-100"
        >
          Back to event
        </button>
      </div>
    );
  }

  if (!event) return null;

  // ---------------------------------------------------------------
  // Main builder UI
  // ---------------------------------------------------------------
  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      {/* Top bar with event name, back link and public preview */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to={`/dashboard/events/${id}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-indigo-700"
          >
            <RiArrowLeftLine size={16} />
            Back
          </Link>
          <span className="hidden h-5 w-px bg-slate-200 sm:block" />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900">
              {event.name}
            </p>
            <p className="truncate text-xs text-slate-500">
              Landing page builder
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {event.status === "published" && (
            <a
              href={`/event/${event.slug}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
            >
              <RiExternalLinkLine size={16} />
              <span className="hidden sm:inline">Preview</span>
            </a>
          )}
        </div>
      </div>

      {/* Puck editor — fills remaining height */}
      <div className="flex-1 overflow-hidden">
        <Puck
          config={puckConfig}
          data={puckData}
          onPublish={handlePublish}
        />
      </div>
    </div>
  );
}