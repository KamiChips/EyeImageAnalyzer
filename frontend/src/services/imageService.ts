import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export const getAllImages = () => axios.get(`${API}/images`);
export const getImageById = (id: string) => axios.get(`${API}/image/${id}`);
export const getImagesByUserId = (userId: string) => axios.get(`${API}/images/user/${userId}`);
export const getImagesByKeyId = (keyId: string) => axios.get(`${API}/images/key/${keyId}`);

export const createImage = (data: any) => axios.post(`${API}/image`, data);
export const updateImage = (id: string, data: any) => axios.put(`${API}/image/${id}`, data);
export const deleteImage = (id: string) => axios.delete(`${API}/image/${id}`);
