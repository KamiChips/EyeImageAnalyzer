import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export const getAllPatientKeys = () => axios.get(`${API}/keys`);
export const getPatientKeyById = (id: string) => axios.get(`${API}/key/${id}`);
export const createPatientKey = (data: any) => axios.post(`${API}/key`, data);
export const updatePatientKey = (id: string, data: any) => axios.put(`${API}/key/${id}`, data);
export const deletePatientKey = (id: string) => axios.delete(`${API}/key/${id}`);
