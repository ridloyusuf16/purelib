import environment from "../config/env.js";
import axios from "axios";

const instance = axios.create({
  baseURL: environment.API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 60 * 1000,
});

let accessToken = null;

export const setAccessToken = (token) => {
  accessToken = token;
}

instance.interceptors.request.use((request) => {
  if (accessToken) {
      request.headers.Authorization = `Bearer ${accessToken}`;
    }
    return request;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default instance;

// instance.interceptors.request.use(
//     async (request) => {
//         const session = 'tr';

//         if(session && session.accessToken){
//             request.headers.Authorization = `Bearer ${session.accessToken}`
//         }

//         return request
//     },
//     (error) => {
//         return Promise.reject(error)
//     }
// )

// instance.interceptors.response.use(
//     (response) => response,
//     (error) => {
//         return Promise.reject(error)
//     }
// )
