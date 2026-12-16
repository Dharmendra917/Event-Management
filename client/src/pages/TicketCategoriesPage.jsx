import { Link, useParams } from "react-router-dom";
import { RiArrowLeftLine, RiAddLine, RiSaveLine } from "@remixicon/react";
import toast from "react-hot-toast";
import { useTicketCategories } from "../hooks/useTicketCategories.js";
import TicketCategoryEditor from "../components/TicketCategoryEditor.jsx";

const inputClass =
  "w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

export default function TicketCategoriesPage() {
  const { id } = useParams();
  const tc = useTicketCategories(id);

  async function onSave() {
    const ok = await tc.save();
    if (ok) toast.success("Ticket categories saved");
    else toast.error(tc.error || "Failed to save");
  }

  if (tc.loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Link
            to={`/dashboard/events/${id}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-indigo-700"
          >
            <RiArrowLeftLine size={16} /> Back
          </Link>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
              Tickets
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Ticket categories & capacity
            </h1>
          </div>
        </div>
        <button
          onClick={onSave}
          disabled={tc.saving}
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-md shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:opacity-60"
        >
          <RiSaveLine className="mr-2" size={18} />
          {tc.saving ? "Saving…" : "Save categories"}
        </button>
      </div>

      {tc.error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
          {tc.error}
        </div>
      )}

      {/* Registration window */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-bold text-slate-900">
          Registration window
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Registration starts
            </label>
            <input
              type="date"
              value={tc.windowData.regStartDate}
              onChange={(e) =>
                tc.setWindowData({ ...tc.windowData, regStartDate: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Registration ends
            </label>
            <input
              type="date"
              value={tc.windowData.regEndDate}
              onChange={(e) =>
                tc.setWindowData({ ...tc.windowData, regEndDate: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Max registrations (0 = unlimited)
            </label>
            <input
              type="number"
              min={0}
              value={tc.windowData.maxRegistrations}
              onChange={(e) =>
                tc.setWindowData({
                  ...tc.windowData,
                  maxRegistrations: e.target.value,
                })
              }
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Ticket categories</h2>

        {tc.categories.length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            No categories yet. Add one to start.
          </p>
        )}

        {tc.categories.map((c, i) => (
          <TicketCategoryEditor
            key={c._id || c._tempId || i}
            category={c}
            index={i}
            onChange={tc.updateCategory}
            onRemove={tc.removeCategory}
          />
        ))}

        <button
          onClick={tc.addCategory}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
        >
          <RiAddLine size={16} /> Add ticket category
        </button>
      </section>
    </div>
  );
}