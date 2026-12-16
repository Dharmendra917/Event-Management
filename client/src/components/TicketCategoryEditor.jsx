import { RiDeleteBinLine } from "@remixicon/react";

const inputClass =
  "w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

export default function TicketCategoryEditor({
  category,
  index,
  onChange,
  onRemove,
}) {
  function set(patch) {
    onChange(index, patch);
  }

  const remaining = Math.max(
    0,
    Number(category.quantity || 0) - Number(category.seatsBooked || 0)
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Category {index + 1}
        </span>
        <button
          type="button"
          onClick={() => onRemove(index)}
          className="rounded p-1 text-slate-500 hover:bg-rose-100 hover:text-rose-700"
          title="Remove"
        >
          <RiDeleteBinLine size={16} />
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Name
          </label>
          <input
            value={category.name}
            onChange={(e) => set({ name: e.target.value })}
            className={inputClass}
            placeholder="e.g. General, Student, VIP"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Quantity
          </label>
          <input
            type="number"
            min={1}
            value={category.quantity}
            onChange={(e) => set({ quantity: e.target.value })}
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-3">
        <label className="mb-1 block text-xs font-semibold text-slate-600">
          Description
        </label>
        <input
          value={category.description || ""}
          onChange={(e) => set({ description: e.target.value })}
          className={inputClass}
          placeholder="Optional"
        />
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
        <span>
          {category.seatsBooked || 0} booked · {remaining} remaining
        </span>
        <label className="flex items-center gap-1.5">
          <input
            type="checkbox"
            checked={category.isActive !== false}
            onChange={(e) => set({ isActive: e.target.checked })}
            className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600"
          />
          Active
        </label>
      </div>
    </div>
  );
}