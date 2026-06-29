import api from "./axios.js";
export const settingsApi = {
  notifications: () => api.get("/notifications").then((r) => r.data),
  markRead: (id) => api.post(`/notifications/${id}/read`).then((r) => r.data),
  markAllRead: () => api.post("/notifications/read-all").then((r) => r.data),
  talentPools: () => api.get("/talent-pools").then((r) => r.data),
  createPool: (data) => api.post("/talent-pools", data).then((r) => r.data),
  addToPool: (id, candidateId) => api.post(`/talent-pools/${id}/add`, { candidateId }).then((r) => r.data),
  savedSearches: () => api.get("/saved-searches").then((r) => r.data),
  saveSearch: (data) => api.post("/saved-searches", data).then((r) => r.data),
  deleteSearch: (id) => api.delete(`/saved-searches/${id}`).then((r) => r.data),
  notes: (candidate) => api.get("/notes", { params: { candidate } }).then((r) => r.data),
  createNote: (data) => api.post("/notes", data).then((r) => r.data),
  admin: {
    users: () => api.get("/admin/users").then((r) => r.data),
    activity: () => api.get("/admin/activity").then((r) => r.data),
    audit: () => api.get("/admin/audit").then((r) => r.data),
  },
};
