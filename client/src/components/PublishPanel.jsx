import {
  RiPlayCircleLine,
  RiPauseCircleLine,
  RiStopCircleLine,
  RiRefreshLine,
} from "@remixicon/react";

export default function PublishPanel({ event, onChangeStatus, loading }) {
  const { status } = event;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500">
        Publishing
      </h3>

      <div className="flex flex-wrap gap-2">
        {status === "draft" && (
          <button
            onClick={() => onChangeStatus("published")}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-200 transition hover:bg-emerald-700 disabled:opacity-60"
          >
            <RiPlayCircleLine size={16} /> Publish event
          </button>
        )}

        {status === "published" && (
          <>
            <button
              onClick={() => onChangeStatus("draft")}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 disabled:opacity-60"
            >
              <RiRefreshLine size={16} /> Unpublish
            </button>
            <button
              onClick={() => onChangeStatus("closed")}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-amber-200 transition hover:bg-amber-600 disabled:opacity-60"
            >
              <RiPauseCircleLine size={16} /> Close registrations
            </button>
            <button
              onClick={() => onChangeStatus("cancelled")}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-50 disabled:opacity-60"
            >
              <RiStopCircleLine size={16} /> Cancel event
            </button>
          </>
        )}

        {status === "closed" && (
          <>
            <button
              onClick={() => onChangeStatus("published")}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 disabled:opacity-60"
            >
              <RiPlayCircleLine size={16} /> Reopen registrations
            </button>
            <button
              onClick={() => onChangeStatus("cancelled")}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-50 disabled:opacity-60"
            >
              <RiStopCircleLine size={16} /> Cancel event
            </button>
          </>
        )}
      </div>
    </div>
  );
}
