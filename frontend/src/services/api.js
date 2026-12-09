// import environment from "../config/env.js";
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 60 * 1000,
});

let accessToken = null;

export const setAccessToken = (token) => {
  accessToken = token;
}

api.interceptors.request.use((request) => {
  if (accessToken) {
      request.headers.Authorization = `Bearer ${accessToken}`;
    }
    return request;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
