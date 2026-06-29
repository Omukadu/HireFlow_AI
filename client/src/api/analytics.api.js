import api from "./axios.js";
export const analyticsApi = {
  dashboard: () => api.get("/analytics/dashboard").then((r) => r.data),
  funnel: () => api.get("/analytics/funnel").then((r) => r.data),
  timeToHire: () => api.get("/analytics/time-to-hire").then((r) => r.data),
  sources: () => api.get("/analytics/sources").then((r) => r.data),
};
