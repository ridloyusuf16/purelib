import instance from "../../services/api.js";
import environment from "../../config/env.js";

const authService = {
  register: async (payload) => {
    const response = await instance.post(`${environment.API_URL}/auth/register`, payload);

    return response.data;
  },
  login: async (payload) => {
    const response = await instance.post(`${environment.API_URL}/auth/login`, payload);

    return response.data;
  },
  
  me: async () => {
    const response = await instance.get(`${environment.API_URL}/auth/me`);

    return response.data;
  },

  activation: async (payload) => instance.post(`${environment.API_URL}/auth/activation`, payload)
};

export default authService;
