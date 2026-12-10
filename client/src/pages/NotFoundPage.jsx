import { Link } from "react-router-dom";
import { RiCalendarCloseLine } from "@remixicon/react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-16 text-center">
        <div
          aria-hidden="true"
          className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-indigo-200/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-violet-200/50 blur-3xl"
        />
        <section className="relative max-w-xl">
          <span className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-100 text-indigo-700">
            <RiCalendarCloseLine size={40} aria-hidden="true" />
          </span>
          <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">
            404 · Page not found
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            This page isn’t on the guest list.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-lg leading-8 text-slate-600">
            Let’s get you back to finding your next great event.
          </p>
          <Link
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white shadow-md shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            to="/"
          >
            Back to home
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default NotFoundPage;
