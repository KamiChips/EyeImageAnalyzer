import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export const getAllMasksByImageId = (imageId: string) => axios.get(`${API}/image/masks/${imageId}`);
export const getMaskById = (id: string) => axios.get(`${API}/mask/${id}`);

export const createMask = (data: any) => axios.post(`${API}/mask`, data);
export const updateMask = (id: string, data: any) => axios.put(`${API}/mask/${id}`, data);
export const deleteMask = (id: string) => axios.delete(`${API}/mask/${id}`);
