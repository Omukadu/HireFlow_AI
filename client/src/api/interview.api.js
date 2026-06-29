import api from "./axios.js";
export const interviewApi = {
  list: (params) => api.get("/interviews", { params }).then((r) => r.data),
  get: (id) => api.get(`/interviews/${id}`).then((r) => r.data),
  schedule: (data) => api.post("/interviews", data).then((r) => r.data),
  feedback: (id, data) => api.post(`/interviews/${id}/feedback`, data).then((r) => r.data),
};
