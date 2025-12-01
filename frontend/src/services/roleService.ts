import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export const getAllRoles = () => axios.get(`${API}/roles`);
export const getRoleById = (id: string) => axios.get(`${API}/role/${id}`);
export const createRole = (data: any) => axios.post(`${API}/role`, data);
export const updateRole = (id: string, data: any) => axios.put(`${API}/role/${id}`, data);
export const deleteRole = (id: string) => axios.delete(`${API}/role/${id}`);
