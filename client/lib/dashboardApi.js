import api from "./api.js";

export const dashboardApi = {
  getStats: () => api.get("/dashboard/stats").then((r) => r.data.data),
  getEvents: (status) =>
    api.get(`/dashboard/events${status ? `?status=${status}` : ""}`).then((r) => r.data.data),
  getRecentRegistrations: (limit = 5) =>
    api.get(`/dashboard/registrations?limit=${limit}`).then((r) => r.data.data),
};