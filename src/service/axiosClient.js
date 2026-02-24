import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Gắn token nếu có
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ❗ BẮT LỖI TOÀN CỤC
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error); // ✅ GIỮ response
  }
);


export default axiosClient;
