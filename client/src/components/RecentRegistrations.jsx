import { RiUserLine } from "@remixicon/react";

export default function RecentRegistrations({ rows }) {
  if (!rows?.length) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
        <RiUserLine size={32} className="mx-auto text-slate-400" />
        <p className="mt-3 text-sm text-slate-500">No registrations yet.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-3 text-left font-semibold text-slate-600">Attendee</th>
            <th className="px-4 py-3 text-left font-semibold text-slate-600">Event</th>
            <th className="px-4 py-3 text-left font-semibold text-slate-600">Registered</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {rows.map((r) => (
            <tr key={r._id} className="hover:bg-slate-50">
              <td className="px-4 py-3">
                <div className="font-medium text-slate-900">{r.attendeeName}</div>
                <div className="text-xs text-slate-500">{r.attendeeEmail}</div>
              </td>
              <td className="px-4 py-3 text-slate-700">{r.event?.name}</td>
              <td className="px-4 py-3 text-slate-500">
                {new Date(r.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}