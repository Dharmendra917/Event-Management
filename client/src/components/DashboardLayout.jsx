import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  RiCalendarEventLine,
  RiDashboardLine,
  RiLogoutBoxRLine,
  RiSettings3Line,
} from "@remixicon/react";
import toast from "react-hot-toast";
import { useAuth } from "../hooks/useAuth.js";

const navItems = [
  { to: "/dashboard", label: "Overview", icon: RiDashboardLine, end: true },
  { to: "/dashboard/events", label: "Events", icon: RiCalendarEventLine },
  { to: "/dashboard/settings", label: "Settings", icon: RiSettings3Line },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function onLogout() {
    await logout();
    toast.success("Logged out");
    navigate("/");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row lg:gap-6 lg:px-6 lg:py-6">
        <aside className="hidden w-64 shrink-0 flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-6 lg:flex lg:h-[calc(100vh_-_3rem)]">
          <Link to="/" className="mb-6 flex items-center gap-2.5 px-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200">
              <RiCalendarEventLine size={20} />
            </span>
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              Event<span className="text-indigo-600">Platform</span>
            </span>
          </Link>

          <nav className="flex flex-1 flex-col gap-1">
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`
                }
              >
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 border-t border-slate-200 pt-4">
            <div className="mb-3 flex items-center gap-3 px-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                {user?.name?.[0]?.toUpperCase()}
              </span>
              <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">{user?.name}</p>
                <p className="truncate text-xs text-slate-500">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-rose-50 hover:text-rose-700"
            >
              <RiLogoutBoxRLine size={18} />
              Logout
            </button>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur lg:hidden">
            <div className="flex items-center justify-between px-4 py-3">
              <Link to="/" className="flex min-w-0 items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
                  <RiCalendarEventLine size={18} />
                </span>
                <span className="truncate font-extrabold text-slate-900">
                  Event<span className="text-indigo-600">Platform</span>
                </span>
              </Link>
              <div className="flex shrink-0 items-center gap-3">
                <span className="hidden max-w-32 truncate text-sm font-medium text-slate-600 sm:inline">
                  {user?.name}
                </span>
                <button
                  onClick={onLogout}
                  className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                  aria-label="Logout"
                >
                  <RiLogoutBoxRLine size={18} />
                </button>
              </div>
            </div>
            <nav
              aria-label="Dashboard navigation"
              className="flex gap-1 overflow-x-auto px-4 pb-3"
            >
              {navItems.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `inline-flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                      isActive
                        ? "bg-indigo-50 text-indigo-700"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`
                  }
                >
                  <Icon size={17} />
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>

          <main className="min-w-0 px-4 py-6 sm:px-6 lg:px-0 lg:py-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}