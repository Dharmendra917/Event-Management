

const inputClass =
  "w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

export default function FormPreview({ fields }) {
  if (!fields.length) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
        No fields yet. Add one to see the preview.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {fields.map((field, i) => (
        <div key={field._id || field._tempId || i}>
          <label className="mb-1.5 block text-sm font-semibold text-slate-700">
            {field.label || "Untitled field"}
            {field.required && <span className="ml-1 text-rose-500">*</span>}
          </label>

          {field.type === "textarea" ? (
            <textarea
              rows={3}
              placeholder={field.placeholder}
              className={inputClass}
              disabled
            />
          ) : field.type === "dropdown" ? (
            <select className={inputClass} disabled>
              <option>{field.placeholder || "Select…"}</option>
              {(field.options || []).map((o, idx) => (
                <option key={idx}>{o || `Option ${idx + 1}`}</option>
              ))}
            </select>
          ) : field.type === "radio" ? (
            <div className="space-y-1">
              {(field.options || []).map((o, idx) => (
                <label key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                  <input type="radio" name={field.fieldKey || i} disabled />
                  {o || `Option ${idx + 1}`}
                </label>
              ))}
            </div>
          ) : field.type === "checkbox" ? (
            <div className="space-y-1">
              {(field.options || []).map((o, idx) => (
                <label key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                  <input type="checkbox" disabled />
                  {o || `Option ${idx + 1}`}
                </label>
              ))}
            </div>
          ) : (
            <input
              type={
                field.type === "email"
                  ? "email"
                  : field.type === "number"
                  ? "number"
                  : field.type === "date"
                  ? "date"
                  : field.type === "phone"
                  ? "tel"
                  : "text"
              }
              placeholder={field.placeholder}
              className={inputClass}
              disabled
            />
          )}
        </div>
      ))}
    </div>
  );
}