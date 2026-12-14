import api from "./api.js";

export const eventApi = {
  list: () => api.get("/events").then((r) => r.data.data),
  get: (id) => api.get(`/events/${id}`).then((r) => r.data.data),
  getStats: (id) => api.get(`/events/${id}/stats`).then((r) => r.data.data),
  create: (formData) =>
    api
      .post("/events", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((r) => r.data.data),
  update: (id, formData) =>
    api
      .put(`/events/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((r) => r.data.data),
  updateStatus: (id, status) =>
    api.patch(`/events/${id}/status`, { status }).then((r) => r.data.data),
  remove: (id) => api.delete(`/events/${id}`).then((r) => r.data),

  getPublic: (slug) =>
    api.get(`/public/events/${slug}`).then((r) => r.data.data),
  saveLandingPage: (id, puckData) =>
    api.patch(`/events/${id}/landing-page`, puckData).then((r) => r.data),
};
