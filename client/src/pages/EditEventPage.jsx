import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { RiArrowLeftLine, RiSaveLine } from "@remixicon/react";
import toast from "react-hot-toast";
import { eventApi } from "../../lib/eventApi.js";
import ImageUploadField from "../components/ImageUploadField.jsx";

const inputClass =
  "w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

export default function EditEventPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(null);

  useEffect(() => {
    eventApi
      .get(id)
      .then((event) => {
        setForm({
          name: event.name || "",
          description: event.description || "",
          category: event.category || "",
          eventDate: event.eventDate
            ? new Date(event.eventDate).toISOString().slice(0, 10)
            : "",
          startTime: event.startTime || "",
          endTime: event.endTime || "",
          venue: event.venue || "",
          mode: event.mode || "offline",
          organizerDetails: event.organizerDetails || "",
          contactInfo: event.contactInfo || "",
          maxRegistrations: event.maxRegistrations || 0,
          banner: null,
          logo: null,
          bannerUrl: event.bannerUrl || "",
          logoUrl: event.logoUrl || "",
        });
      })
      .catch((err) => {
        toast.error(err.message || "Failed to load event");
        navigate("/dashboard/events");
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function onImageChange(name, file) {
    setForm({ ...form, [name]: file });
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (key === "banner" || key === "logo") {
          if (value) fd.append(key, value);
        } else if (key === "bannerUrl" || key === "logoUrl") {
          // Skip — handled by server
        } else if (value !== "" && value !== null && value !== undefined) {
          fd.append(key, value);
        }
      });

      await eventApi.update(id, fd);
      toast.success("Event updated!");
      navigate(`/dashboard/events/${id}`);
    } catch (err) {
      toast.error(err.message || "Failed to update event");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="h-10 w-40 animate-pulse rounded-xl bg-slate-100" />
        <div className="h-64 animate-pulse rounded-2xl bg-slate-100" />
        <div className="h-48 animate-pulse rounded-2xl bg-slate-100" />
      </div>
    );
  }

  if (!form) return null;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-indigo-700"
      >
        <RiArrowLeftLine size={16} /> Back
      </button>

      <div>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
          Edit event
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
          {form.name || "Untitled event"}
        </h1>
        <p className="mt-1 text-slate-600">
          Update the details and save your changes.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Basic details</h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                Event name <span className="text-rose-500">*</span>
              </label>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                required
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={onChange}
                rows={4}
                className={`${inputClass} resize-y`}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Category
                </label>
                <input
                  name="category"
                  value={form.category}
                  onChange={onChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Event date <span className="text-rose-500">*</span>
                </label>
                <input
                  name="eventDate"
                  type="date"
                  value={form.eventDate}
                  onChange={onChange}
                  required
                  className={inputClass}
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Start time
                </label>
                <input
                  name="startTime"
                  type="time"
                  value={form.startTime}
                  onChange={onChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  End time
                </label>
                <input
                  name="endTime"
                  type="time"
                  value={form.endTime}
                  onChange={onChange}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Mode
                </label>
                <select
                  name="mode"
                  value={form.mode}
                  onChange={onChange}
                  className={inputClass}
                >
                  <option value="offline">Offline</option>
                  <option value="online">Online</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Venue
                </label>
                <input
                  name="venue"
                  value={form.venue}
                  onChange={onChange}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Organizer details
                </label>
                <input
                  name="organizerDetails"
                  value={form.organizerDetails}
                  onChange={onChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Contact info
                </label>
                <input
                  name="contactInfo"
                  value={form.contactInfo}
                  onChange={onChange}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Media</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <ImageUploadField
              label="Event banner"
              name="banner"
              preview={form.bannerUrl}
              onChange={onImageChange}
            />
            <ImageUploadField
              label="Event logo"
              name="logo"
              preview={form.logoUrl}
              onChange={onImageChange}
            />
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Uploading a new image replaces the existing one. The old file is deleted from ImageKit.
          </p>
        </section>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white shadow-md shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RiSaveLine className="mr-2" size={18} />
          {saving ? "Saving…" : "Save changes"}
        </button>
      </form>
    </div>
  );
}