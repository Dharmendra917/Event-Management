export default function AboutSection({ title, body }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">
        {title || "About the Event"}
      </h2>
      <p className="mt-4 whitespace-pre-line leading-7 text-slate-600">
        {body || "No description provided yet."}
      </p>
    </section>
  );
}