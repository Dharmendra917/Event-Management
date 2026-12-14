import { RiMailLine, RiPhoneLine, RiMapPinLine } from "@remixicon/react";

export default function ContactSection({ title, email, phone, address }) {
  const rows = [
    email && { icon: RiMailLine, label: email, href: `mailto:${email}` },
    phone && { icon: RiPhoneLine, label: phone, href: `tel:${phone}` },
    address && { icon: RiMapPinLine, label: address, href: null },
  ].filter(Boolean);

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">
        {title || "Contact"}
      </h2>

      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-slate-400">
          No contact information provided yet.
        </p>
      ) : (
        <div className="mt-4 space-y-2">
          {rows.map(({ icon: Icon, label, href }, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                <Icon size={18} />
              </span>
              {href ? (
                <a
                  href={href}
                  className="text-sm text-slate-700 hover:text-indigo-700"
                >
                  {label}
                </a>
              ) : (
                <span className="text-sm text-slate-700">{label}</span>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}