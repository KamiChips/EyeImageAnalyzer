import http from "./http";

export const getAllPatientKeys = () => http.get(`/keys`);
export const getPatientKeyById = (id: string) => http.get(`/key/${id}`);
export const createPatientKey = (data: any) => http.post(`/key`, data);
export const updatePatientKey = (id: string, data: any) => http.put(`/key/${id}`, data);
export const deletePatientKey = (id: string) => http.delete(`/key/${id}`);