import http from "./http";

export const assignRoleToUser = (data: any) => http.post(`/assignRole`, data);
export const getUserRoles = (id: string) => http.get(`/user/roles/${id}`);
export const getRoleUsers = (id: string) => http.get(`/roles/users/${id}`);
export const revokeRole = (userId: string, roleId: string) => 
  http.delete(`/user/roles/${userId}/${roleId}`);