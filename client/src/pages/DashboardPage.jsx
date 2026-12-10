import { useNavigate } from "react-router-dom";
import { RiCalendarEventLine } from "@remixicon/react";
import toast from "react-hot-toast";
import { useAuth } from "../hooks/useAuth.js";

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function onLogout() {
    await logout();
    toast.success("Logged out");
    navigate("/");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <span className="flex items-center gap-2 text-lg font-bold">
            <RiCalendarEventLine className="text-indigo-600" size={22} aria-hidden="true" />
            EventPlatform
          </span>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{user?.name}</span>
            <button onClick={onLogout} className="btn-secondary text-sm">Logout</button>
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Welcome, {user?.name}! Full dashboard next phase mein aayega.
        </p>
      </main>
    </div>
  );
}