import instance from "./api.js"
import environment from "../config/env.js"

const bookService = {
    getBooks: async () => {
        const response = await instance.get(`${environment.API_URL}/book`);

        return response.data;
    },
    getBook: async (id) => {
        const response = await instance.get(`${environment.API_URL}/book/${id}`);

        return response.data;
    },
    createBook: async (payload) => {
        const response = await instance.post(`${environment.API_URL}/book`, payload);

        return response.data
    },
    deleteBook: async (payload) => {
        const response = await instance.delete(`${environment.API_URL}/book/${payload}`);
        
        return response;
    }
}

export default bookService;