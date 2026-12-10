import { Link } from "react-router-dom";
import { RiCalendarEventLine } from "@remixicon/react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2 font-bold text-slate-800"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100 text-base text-indigo-700">
            <RiCalendarEventLine size={17} aria-hidden="true" />
          </span>
          <span>
            Event<span className="text-indigo-600">Platform</span>
          </span>
        </Link>
        <p className="text-slate-500">
          © {new Date().getFullYear()} EventPlatform. Made for bringing people
          together.
        </p>
      </div>
    </footer>
  );
}
