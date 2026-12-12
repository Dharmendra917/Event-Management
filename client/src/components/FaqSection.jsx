import { RiQuestionLine } from "@remixicon/react";

export default function FaqSection({ title, items = [] }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">
        {title || "FAQs"}
      </h2>

      {items.length === 0 ? (
        <p className="mt-4 text-sm text-slate-400">No FAQs added yet.</p>
      ) : (
        <div className="mt-6 space-y-2">
          {items.map((item, i) => (
            <details
              key={i}
              className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <summary className="flex cursor-pointer items-center gap-2 font-semibold text-slate-900 marker:content-none">
                <RiQuestionLine size={18} className="text-indigo-600" />
                {item.question || "Question"}
              </summary>
              <p className="mt-2 pl-7 text-sm leading-6 text-slate-600">
                {item.answer || "Answer not provided."}
              </p>
            </details>
          ))}
        </div>
      )}
    </section>
  );
}