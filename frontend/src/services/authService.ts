import axios from "axios";

const API_URL = import.meta.env.BASE_API_URL;

export const loginRequest = (email: string, password: string) => {
    return axios.post(`${API_URL}/auth/login`, {email,password});
};