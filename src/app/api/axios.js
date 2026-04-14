import axios from 'axios';
const API_URL ='http://127.0.0.1:8000/api/v1';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});


api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem("refresh_token");

        
        const res = await axios.post(
          "http://127.0.0.1:8000/api/v1/auth/token/refresh/",
          {
            refresh: refreshToken,
          }
        );

       
        localStorage.setItem("access_token", res.data.access);

        originalRequest.headers.Authorization = `Bearer ${res.data.access}`;
        return api(originalRequest);

      } catch {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");

        globalThis.location.href = "/login"; 
      }
    }

    throw error;
  }
);


export default api;