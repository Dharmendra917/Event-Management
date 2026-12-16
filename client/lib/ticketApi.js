import api from "./api.js";

export const ticketApi = {
  getCategories: (eventId) =>
    api.get(`/events/${eventId}/ticket-categories`).then((r) => r.data.data),
  saveCategories: (eventId, categories) =>
    api
      .put(`/events/${eventId}/ticket-categories`, { categories })
      .then((r) => r.data.data),
  updateRegistrationWindow: (eventId, data) =>
    api
      .patch(`/events/${eventId}/ticket-categories/registration-window`, data)
      .then((r) => r.data.data),
};