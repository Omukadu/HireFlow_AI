import api from "./axios.js";
export const jobsApi = {
  list: (params) => api.get("/jobs", { params }).then((r) => r.data),
  get: (id) => api.get(`/jobs/${id}`).then((r) => r.data),
  create: (data) => api.post("/jobs", data).then((r) => r.data),
  update: (id, data) => api.put(`/jobs/${id}`, data).then((r) => r.data),
  remove: (id) => api.delete(`/jobs/${id}`).then((r) => r.data),
  applications: (id) => api.get(`/jobs/${id}/applications`).then((r) => r.data),
};
