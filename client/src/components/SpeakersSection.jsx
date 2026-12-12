import { RiUserLine } from "@remixicon/react";

export default function SpeakersSection({ title, items = [] }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">
        {title || "Speakers"}
      </h2>

      {items.length === 0 ? (
        <p className="mt-4 text-sm text-slate-400">No speakers added yet.</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {items.map((item, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
                <RiUserLine size={22} />
              </div>
              <h3 className="mt-3 font-semibold text-slate-900">
                {item.name || "Speaker name"}
              </h3>
              {item.role && (
                <p className="text-sm text-indigo-600">{item.role}</p>
              )}
              {item.bio && (
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.bio}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
