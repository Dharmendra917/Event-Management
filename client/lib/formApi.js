import api from "./api.js";

export const formApi = {
  getFields: (eventId) =>
    api.get(`/events/${eventId}/form-fields`).then((r) => r.data.data),
  saveFields: (eventId, fields) =>
    api.put(`/events/${eventId}/form-fields`, { fields }).then((r) => r.data.data),
};

