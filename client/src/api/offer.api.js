import api from "./axios.js";
export const offerApi = {
  list: () => api.get("/offers").then((r) => r.data),
  create: (data) => api.post("/offers", data).then((r) => r.data),
  update: (id, data) => api.put(`/offers/${id}`, data).then((r) => r.data),
  respond: (id, status) => api.post(`/offers/${id}/respond`, { status }).then((r) => r.data),
};
