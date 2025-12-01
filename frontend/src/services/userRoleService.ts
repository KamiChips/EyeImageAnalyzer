import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export const assignRoleToUser = (data: any) => axios.post(`${API}/assignRole`, data);
export const getUserRoles = (id: string) => axios.get(`${API}/user/roles/${id}`);
export const getRoleUsers = (id: string) => axios.get(`${API}/roles/users/${id}`);
export const revokeRole = (userId: string, roleId: string) => axios.delete(`${API}/user/roles/${userId}/${roleId}`);
