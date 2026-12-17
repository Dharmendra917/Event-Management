import api from "./api.js";

export const registrationApi = {
  submit: (slug, payload) =>
    api.post(`/public/events/${slug}/register`, payload).then((r) => r.data.data),
  getByCode: (registrationId) =>
    api
      .get(`/public/registrations/${registrationId}`)
      .then((r) => r.data.data),
};