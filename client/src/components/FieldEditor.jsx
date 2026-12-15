import { RiDeleteBinLine, RiArrowUpLine, RiArrowDownLine, RiAddLine } from "@remixicon/react";
import { FIELD_TYPES, CHOICE_TYPES } from "../../lib/fieldDefaults.js";

const inputClass =
  "w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

export default function FieldEditor({
  field,
  index,
  total,
  onChange,
  onRemove,
  onMove,
}) {
  function set(patch) {
    onChange(index, patch);
  }

  function addOption() {
    set({ options: [...(field.options || []), ""] });
  }

  function updateOption(i, value) {
    const next = [...(field.options || [])];
    next[i] = value;
    set({ options: next });
  }

  function removeOption(i) {
    set({ options: (field.options || []).filter((_, idx) => idx !== i) });
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Field {index + 1}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onMove(index, "up")}
            disabled={index === 0}
            className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
            title="Move up"
          >
            <RiArrowUpLine size={16} />
          </button>
          <button
            type="button"
            onClick={() => onMove(index, "down")}
            disabled={index === total - 1}
            className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
            title="Move down"
          >
            <RiArrowDownLine size={16} />
          </button>
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="rounded p-1 text-slate-500 hover:bg-rose-100 hover:text-rose-700"
            title="Remove"
          >
            <RiDeleteBinLine size={16} />
          </button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Label
          </label>
          <input
            value={field.label}
            onChange={(e) => set({ label: e.target.value })}
            className={inputClass}
            placeholder="e.g. Full Name"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Field key
          </label>
          <input
            value={field.fieldKey}
            onChange={(e) => set({ fieldKey: e.target.value })}
            className={inputClass}
            placeholder="e.g. fullName"
          />
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Type
          </label>
          <select
            value={field.type}
            onChange={(e) => {
              const type = e.target.value;
              // Reset options when switching away from choice types
              set({
                type,
                options: CHOICE_TYPES.includes(type) ? field.options || [] : [],
              });
            }}
            className={inputClass}
          >
            {FIELD_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Placeholder
          </label>
          <input
            value={field.placeholder || ""}
            onChange={(e) => set({ placeholder: e.target.value })}
            className={inputClass}
            placeholder="Optional"
          />
        </div>
      </div>

      <label className="mt-3 flex items-center gap-2 text-sm text-slate-700">
        <input
          type="checkbox"
          checked={!!field.required}
          onChange={(e) => set({ required: e.target.checked })}
          className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
        />
        Required field
      </label>

      {CHOICE_TYPES.includes(field.type) && (
        <div className="mt-3">
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Options
          </label>
          <div className="space-y-2">
            {(field.options || []).map((opt, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  value={opt}
                  onChange={(e) => updateOption(i, e.target.value)}
                  className={inputClass}
                  placeholder={`Option ${i + 1}`}
                />
                <button
                  type="button"
                  onClick={() => removeOption(i)}
                  className="rounded p-2 text-slate-500 hover:bg-rose-100 hover:text-rose-700"
                  title="Remove option"
                >
                  <RiDeleteBinLine size={16} />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addOption}
              className="inline-flex items-center gap-1 rounded-xl border border-dashed border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
            >
              <RiAddLine size={14} /> Add option
            </button>
          </div>
        </div>
      )}
    </div>
  );
}