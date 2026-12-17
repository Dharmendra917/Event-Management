import { useState } from "react";
import {
  RiLink,
  RiFileCopyLine,
  RiCheckLine,
  RiExternalLinkLine,
} from "@remixicon/react";
import toast from "react-hot-toast";

export default function PublicLinkCard({ slug, status }) {
  const [copied, setCopied] = useState(false);
  const url = `${window.location.origin}/event/${slug}`;
  const isPublic = ["published", "closed", "cancelled"].includes(status);
  const statusLabel =
    status === "published"
      ? "Live"
      : status === "closed"
        ? "Registrations closed"
        : status === "cancelled"
          ? "Cancelled"
          : "Not published";
  const statusClass =
    status === "published"
      ? "bg-emerald-100 text-emerald-700"
      : status === "closed"
        ? "bg-amber-100 text-amber-700"
        : status === "cancelled"
          ? "bg-rose-100 text-rose-700"
          : "bg-slate-100 text-slate-600";

  async function copy() {
    if (!isPublic) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Copy failed");
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-2 flex items-center gap-2">
        <RiLink size={18} className="text-indigo-600" />
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
          Public link
        </h3>
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-semibold ${statusClass}`}
        >
          {statusLabel}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <code className="flex-1 truncate rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
          {url}
        </code>
        <button
          onClick={copy}
          disabled={!isPublic}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {copied ? <RiCheckLine size={16} /> : <RiFileCopyLine size={16} />}
          {copied ? "Copied" : "Copy"}
        </button>
        {isPublic && (
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
            title="Open public page"
          >
            <RiExternalLinkLine size={16} />
          </a>
        )}
      </div>
    </div>
  );
}
