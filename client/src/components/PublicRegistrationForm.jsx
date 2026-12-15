import { useState } from "react";
import toast from "react-hot-toast";

const inputClass =
  "w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

export default function PublicRegistrationForm({ fields, eventId }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function setValue(key, value) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  }

  function validate() {
    const next = {};
    fields.forEach((f) => {
      const v = values[f.fieldKey];
      if (f.required && (!v || v === "")) {
        next[f.fieldKey] = "This field is required";
      }
      if (v && f.type === "email" && !/^\S+@\S+\.\S+$/.test(v)) {
        next[f.fieldKey] = "Invalid email";
      }
      if (v && f.type === "phone" && !/^[0-9+\-\s]{7,15}$/.test(v)) {
        next[f.fieldKey] = "Invalid phone number";
      }
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      // Placeholder — Phase 8 will wire the actual registration API
      console.log("Submit registration", { eventId, values });
      toast.success("Registration submitted (API in Phase 8)");
    } catch (err) {
      toast.error(err.message || "Failed to submit");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {fields.map((f) => (
        <div key={f.fieldKey}>
          <label className="mb-1.5 block text-sm font-semibold text-slate-700">
            {f.label}
            {f.required && <span className="ml-1 text-rose-500">*</span>}
          </label>

          {f.type === "textarea" ? (
            <textarea
              rows={3}
              placeholder={f.placeholder}
              value={values[f.fieldKey] || ""}
              onChange={(e) => setValue(f.fieldKey, e.target.value)}
              className={inputClass}
            />
          ) : f.type === "dropdown" ? (
            <select
              value={values[f.fieldKey] || ""}
              onChange={(e) => setValue(f.fieldKey, e.target.value)}
              className={inputClass}
            >
              <option value="">Select…</option>
              {f.options.map((o, i) => (
                <option key={i} value={o}>
                  {o}
                </option>
              ))}
            </select>
          ) : f.type === "radio" ? (
            <div className="space-y-1">
              {f.options.map((o, i) => (
                <label key={i} className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="radio"
                    name={f.fieldKey}
                    value={o}
                    checked={values[f.fieldKey] === o}
                    onChange={(e) => setValue(f.fieldKey, e.target.value)}
                  />
                  {o}
                </label>
              ))}
            </div>
          ) : f.type === "checkbox" ? (
            <div className="space-y-1">
              {f.options.map((o, i) => {
                const current = values[f.fieldKey] || [];
                const checked = current.includes(o);
                return (
                  <label key={i} className="flex items-center gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => {
                        const next = checked
                          ? current.filter((x) => x !== o)
                          : [...current, o];
                        setValue(f.fieldKey, next);
                      }}
                    />
                    {o}
                  </label>
                );
              })}
            </div>
          ) : (
            <input
              type={
                f.type === "email"
                  ? "email"
                  : f.type === "number"
                  ? "number"
                  : f.type === "date"
                  ? "date"
                  : f.type === "phone"
                  ? "tel"
                  : "text"
              }
              placeholder={f.placeholder}
              value={values[f.fieldKey] || ""}
              onChange={(e) => setValue(f.fieldKey, e.target.value)}
              className={inputClass}
            />
          )}

          {errors[f.fieldKey] && (
            <p className="mt-1 text-xs text-rose-600">{errors[f.fieldKey]}</p>
          )}
        </div>
      ))}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 disabled:opacity-60"
      >
        {submitting ? "Submitting…" : "Submit registration"}
      </button>
    </form>
  );
}