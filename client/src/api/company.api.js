import api from "./axios.js";
export const companyApi = {
  list: () => api.get("/companies").then((r) => r.data),
  create: (data) => api.post("/companies", data).then((r) => r.data),
  update: (id, data) => api.put(`/companies/${id}`, data).then((r) => r.data),
  departments: (companyId) => api.get("/departments", { params: { company: companyId } }).then((r) => r.data),
  createDepartment: (data) => api.post("/departments", data).then((r) => r.data),
};
