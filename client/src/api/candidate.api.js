import api from "./axios.js";
export const candidatesApi = {
  list: (params) => api.get("/candidates", { params }).then((r) => r.data),
  get: (id) => api.get(`/candidates/${id}`).then((r) => r.data),
  create: (data) => api.post("/candidates", data).then((r) => r.data),
  update: (id, data) => api.put(`/candidates/${id}`, data).then((r) => r.data),
  remove: (id) => api.delete(`/candidates/${id}`).then((r) => r.data),
  uploadResume: (id, file) => {
    const fd = new FormData();
    fd.append("file", file);
    return api.post(`/candidates/${id}/resume`, fd, { headers: { "Content-Type": "multipart/form-data" } }).then((r) => r.data);
  },
  toggleBookmark: (id) => api.post(`/candidates/${id}/bookmark`).then((r) => r.data),
};
