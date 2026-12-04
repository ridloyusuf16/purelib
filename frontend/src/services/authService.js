import instance from "../libs/axios.js";
import environment from "../config/env.js";

const authService = {
  login: async (payload) => {
    const response = await instance.post(`${environment.API_URL}/auth/login`, payload);
    console.log("response", response.data);
    return response.data;
  },
  me: async () => {
    const response = await instance.get(`${environment.API_URL}/auth/me`);

    return response.data;
  },
};

export default authService;
