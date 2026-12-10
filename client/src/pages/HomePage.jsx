import { Link } from "react-router-dom";
import {
  RiArrowRightLine,
  RiBarChartBoxLine,
  RiFileList3Line,
  RiPaletteLine,
} from "@remixicon/react";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import { useAuth } from "../hooks/useAuth.js";

const features = [
  {
    icon: RiPaletteLine,
    title: "Beautiful event pages",
    description:
      "Create a polished home for your event with a page that reflects your brand.",
    color: "bg-violet-100 text-violet-700",
  },
  {
    icon: RiFileList3Line,
    title: "Simple registration",
    description:
      "Collect the details you need with a clear, attendee-friendly signup flow.",
    color: "bg-sky-100 text-sky-700",
  },
  {
    icon: RiBarChartBoxLine,
    title: "Attendee insights",
    description:
      "Keep registrations organized and understand how your event is doing.",
    color: "bg-emerald-100 text-emerald-700",
  },
];

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-violet-50">
          <div
            aria-hidden="true"
            className="absolute -right-32 -top-40 -z-10 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-48 -left-24 -z-10 h-96 w-96 rounded-full bg-sky-200/40 blur-3xl"
          />

          <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8 lg:py-32">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Everything you need to bring people together
            </span>
            <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-black tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
              Your next great event starts{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                right here.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              Create event pages, welcome registrations, and keep everything
              organized — without the busywork.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to={user ? "/dashboard" : "/signup"}
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                {user ? "Go to your dashboard" : "Create your event"}
                <RiArrowRightLine className="ml-2" size={20} aria-hidden="true" />
              </Link>
              {!user && (
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  Sign in
                </Link>
              )}
            </div>
            <p className="mt-5 text-sm text-slate-500">
              Set up in minutes. Bring your community together.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
              Made for event creators
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Less juggling. More memorable moments.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {features.map(({ icon: Icon, ...feature }) => (
              <article
                key={feature.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/60"
              >
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${feature.color}`}
                  aria-hidden="true"
                >
                  <Icon size={24} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 leading-7 text-slate-600">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
