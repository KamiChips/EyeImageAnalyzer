import http from "./http";

export const getAllRoles = () => http.get(`/roles`);
export const getRoleById = (id: string) => http.get(`/role/${id}`);
export const createRole = (data: any) => http.post(`/role`, data);
export const updateRole = (id: string, data: any) => http.put(`/role/${id}`, data);
export const deleteRole = (id: string) => http.delete(`/role/${id}`);