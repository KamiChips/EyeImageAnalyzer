// UserService.ts
import http from "./http";

export const signup = (data: any) => http.post(`/signup`, data);
export const login = (data: any) => http.post(`/login`, data);
export const getAllUsers = () => http.get(`/users`);
export const getUserById = (id: string) => http.get(`/user/${id}`);
export const updateUser = (id: string, data: any) => http.put(`/user/${id}`, data);
export const deleteUser = (id: string) => http.delete(`/user/${id}`);
export const activateUser = (id: string) => http.put(`/user/activate/${id}`);
export const deactivateUser = (id: string) => http.put(`/user/deactivate/${id}`);
export const getAllActiveUsers = () => http.get(`/users-active`);
export const getAllUnactiveUsers = () => http.get(`/users-unactive`);