import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { RiArrowLeftLine, RiSaveLine } from "@remixicon/react";
import toast from "react-hot-toast";
import { eventApi } from "../../lib/eventApi.js";
import ImageUploadField from "../components/ImageUploadField.jsx";

const inputClass =
  "w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

export default function CreateEventPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    eventDate: "",
    startTime: "",
    endTime: "",
    venue: "",
    mode: "offline",
    organizerDetails: "",
    contactInfo: "",
    maxRegistrations: 0,
    banner: null,
    logo: null,
  });

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function onImageChange(name, file) {
    setForm({ ...form, [name]: file });
  }

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      // Append all text fields.
      Object.entries(form).forEach(([key, value]) => {
        if (key === "banner" || key === "logo") {
          if (value) fd.append(key, value);
        } else if (value !== "" && value !== null && value !== undefined) {
          fd.append(key, value);
        }
      });

      await eventApi.create(fd);
      toast.success("Event created!");
      navigate("/dashboard/events");
    } catch (err) {
      toast.error(err.message || "Failed to create event");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-indigo-700"
      >
        <RiArrowLeftLine size={16} /> Back
      </button>

      <div>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">New event</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Create an event</h1>
        <p className="mt-1 text-slate-600">Fill in the basics, add your media, then save as draft.</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        {/* Basic details */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Basic details</h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                Event name <span className="text-rose-500">*</span>
              </label>
              <input name="name" value={form.name} onChange={onChange} required className={inputClass} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">Description</label>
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
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Category</label>
                <input name="category" value={form.category} onChange={onChange} className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Event date <span className="text-rose-500">*</span>
                </label>
                <input name="eventDate" type="date" value={form.eventDate} onChange={onChange} required className={inputClass} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Start time</label>
                <input name="startTime" type="time" value={form.startTime} onChange={onChange} className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">End time</label>
                <input name="endTime" type="time" value={form.endTime} onChange={onChange} className={inputClass} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Mode</label>
                <select name="mode" value={form.mode} onChange={onChange} className={inputClass}>
                  <option value="offline">Offline</option>
                  <option value="online">Online</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Venue</label>
                <input name="venue" value={form.venue} onChange={onChange} className={inputClass} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Organizer details</label>
                <input name="organizerDetails" value={form.organizerDetails} onChange={onChange} className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Contact info</label>
                <input name="contactInfo" value={form.contactInfo} onChange={onChange} className={inputClass} />
              </div>
            </div>
          </div>
        </section>

        {/* Media */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Media</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <ImageUploadField label="Event banner" name="banner" onChange={onImageChange} />
            <ImageUploadField label="Event logo" name="logo" onChange={onImageChange} />
          </div>
        </section>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white shadow-md shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RiSaveLine className="mr-2" size={18} />
          {loading ? "Creating…" : "Create event"}
        </button>
      </form>
    </div>
  );
}