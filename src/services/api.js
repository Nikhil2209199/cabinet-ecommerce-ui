import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // change when your .NET API ready
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token if exists (for login later)
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
