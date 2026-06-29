import api from "./axios.js";
export const dashboardApi = {
  summary: () => api.get("/analytics/dashboard").then((r) => r.data),
};
