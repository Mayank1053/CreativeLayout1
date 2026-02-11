/**
 * API Service Layer
 * Central module for all backend API communication.
 *
 * Configure VITE_API_URL in your .env file to point to your backend.
 * Default: http://localhost:5000
 */
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  timeout: 15000,
});

// Attach auth token to every request if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("admin_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Auth ──────────────────────────────────────────────────────
export const loginAdmin = (credentials) =>
  API.post("/api/auth/login", credentials);

// Auto-logout on 401 (expired/invalid JWT)
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && localStorage.getItem("admin_token")) {
      localStorage.removeItem("admin_token");
      // Only redirect if we're on an admin page
      if (window.location.pathname.startsWith("/admin")) {
        window.location.href = "/admin/login";
      }
    }
    return Promise.reject(error);
  },
);

// ── Projects ──────────────────────────────────────────────────
export const getProjects = () => API.get("/api/projects");

export const getProject = (id) => API.get(`/api/projects/${id}`);

export const createProject = (formData) =>
  API.post("/api/projects", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const updateProject = (id, formData) =>
  API.put(`/api/projects/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const deleteProject = (id) => API.delete(`/api/projects/${id}`);

// ── Enquiries ─────────────────────────────────────────────────
export const submitEnquiry = (data) => API.post("/api/enquiries", data);

export const getEnquiries = () => API.get("/api/enquiries");

export const updateEnquiry = (id, data) =>
  API.patch(`/api/enquiries/${id}`, data);

export const deleteEnquiry = (id) => API.delete(`/api/enquiries/${id}`);

export default API;
