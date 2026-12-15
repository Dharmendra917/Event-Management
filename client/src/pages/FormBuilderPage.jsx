import { Link, useParams } from "react-router-dom";
import { RiArrowLeftLine, RiAddLine, RiSaveLine } from "@remixicon/react";
import toast from "react-hot-toast";
import { useFormBuilder } from "../hooks/useFormBuilder.js";
import { COMMON_PRESETS, makeDefaultField } from "../../lib/fieldDefaults.js";
import FieldEditor from "../components/FieldEditor.jsx";
import FormPreview from "../components/FormPreview.jsx";

export default function FormBuilderPage() {
  const { id } = useParams();
  const builder = useFormBuilder(id);

  async function onSave() {
    const ok = await builder.save();
    if (ok) toast.success("Form saved");
    else toast.error(builder.error || "Failed to save");
  }

  if (builder.loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to={`/dashboard/events/${id}`}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-indigo-700"
          >
            <RiArrowLeftLine size={16} /> Back
          </Link>
          <span className="hidden h-10 w-px bg-slate-200 sm:block" />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
              Form builder
            </p>
            <h1 className="truncate text-2xl font-bold leading-tight tracking-tight text-slate-900">
              Registration form
            </h1>
          </div>
        </div>
        <button
          onClick={onSave}
          disabled={builder.saving}
          className="inline-flex w-full shrink-0 items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-md shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:opacity-60 sm:w-auto"
        >
          <RiSaveLine className="mr-2" size={18} />
          {builder.saving ? "Saving…" : "Save form"}
        </button>
      </div>

      {builder.error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
          {builder.error}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        {/* LEFT: Editor */}
        <div className="space-y-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              Quick add presets
            </p>
            <div className="flex flex-wrap gap-2">
              {COMMON_PRESETS.map((p) => (
                <button
                  key={p.fieldKey}
                  onClick={() => builder.addField({ ...p })}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  + {p.label}
                </button>
              ))}
            </div>
          </div>

          {builder.fields.map((field, index) => (
            <FieldEditor
              key={field._id || field._tempId || index}
              field={field}
              index={index}
              total={builder.fields.length}
              onChange={builder.updateField}
              onRemove={builder.removeField}
              onMove={builder.moveField}
            />
          ))}

          <button
            onClick={() => builder.addField(makeDefaultField())}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
          >
            <RiAddLine size={16} /> Add custom field
          </button>
        </div>

        {/* RIGHT: Preview */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">
            Live preview
          </p>
          <FormPreview fields={builder.fields} />
        </div>
      </div>
    </div>
  );
}