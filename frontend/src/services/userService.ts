import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export const signup = (data: any) => axios.post(`${API}/signup`, data);
export const login = (data: any) => axios.post(`${API}/login`, data);

export const getAllUsers = () => axios.get(`${API}/users`);
export const getUserById = (id: string) => axios.get(`${API}/user/${id}`);
export const updateUser = (id: string, data: any) => axios.put(`${API}/user/${id}`, data);
export const deleteUser = (id: string) => axios.delete(`${API}/user/${id}`);

export const activateUser = (id: string) => axios.put(`${API}/user/activate/${id}`);
export const deactivateUser = (id: string) => axios.put(`${API}/user/deactivate/${id}`);

export const getAllActiveUsers = () => axios.get(`${API}/users-active`);
export const getAllUnactiveUsers = () => axios.get(`${API}/users-unactive`);
