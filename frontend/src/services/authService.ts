import axios from "axios";

const API_URL = import.meta.env.BASE_API_URL;

export const loginRequest = async (email: string, password: string) => {
    const res = await axios.post(`${API_URL}/auth/login`, {email,password});
    return res.data;
};

export const signUpRequest = (data: {
    nombre: string;
    apellido : string;
    email : string;
    password: string;
    area: string;
}) => {
    return axios.post(`${API_URL}/auth/signup`, data);
};

