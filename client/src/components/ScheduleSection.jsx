import { RiTimeLine } from "@remixicon/react";

export default function ScheduleSection({ title, items = [] }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">
        {title || "Schedule"}
      </h2>

      {items.length === 0 ? (
        <p className="mt-4 text-sm text-slate-400">No schedule items yet.</p>
      ) : (
        <div className="mt-6 space-y-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-indigo-600">
                <RiTimeLine size={16} />
                {item.time || "--:--"}
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-slate-900">
                  {item.title || "Untitled"}
                </h3>
                {item.description && (
                  <p className="mt-1 text-sm text-slate-600">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}