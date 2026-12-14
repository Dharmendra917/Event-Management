import { RiMapPinLine } from "@remixicon/react";

export default function VenueSection({ title, address }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">
        {title || "Venue"}
      </h2>

      <div className="mt-4 flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100">
          <RiMapPinLine size={20} />
        </span>
        <p className="whitespace-pre-line pt-2 text-sm leading-6 text-slate-600">
          {address || "Venue address not provided yet."}
        </p>
      </div>
    </section>
  );
}