import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: false,
});

let accessToken = localStorage.getItem("accessToken") || null;
let refreshToken = localStorage.getItem("refreshToken") || null;

export const setTokens = (a, r) => {
  accessToken = a; refreshToken = r;
  if (a) localStorage.setItem("accessToken", a); else localStorage.removeItem("accessToken");
  if (r) localStorage.setItem("refreshToken", r); else localStorage.removeItem("refreshToken");
};
export const getAccessToken = () => accessToken;
export const getRefreshToken = () => refreshToken;

api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

let refreshing = null;
api.interceptors.response.use(
  (r) => r,
  async (err) => {
    const original = err.config;
    if (err.response?.status === 401 && !original._retry && refreshToken && !original.url?.includes("/auth/")) {
      original._retry = true;
      try {
        refreshing ||= axios.post(`${api.defaults.baseURL}/auth/refresh`, { refreshToken });
        const { data } = await refreshing;
        refreshing = null;
        setTokens(data.accessToken, data.refreshToken);
        original.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(original);
      } catch (e) {
        refreshing = null;
        setTokens(null, null);
        window.location.href = "/login";
      }
    }
    return Promise.reject(err);
  }
);

export default api;
