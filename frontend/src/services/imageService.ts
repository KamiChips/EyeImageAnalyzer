import http from "./http";

export const getAllImages = () => http.get(`/images`);
export const getImageById = (id: string) => http.get(`/image/${id}`);
export const getImagesByUserId = (userId: string) => http.get(`/images/user/${userId}`);
export const getImagesByKeyId = (keyId: string) => http.get(`/images/key/${keyId}`);
export const createImage = (data: any) => http.post(`/image`, data);
export const updateImage = (id: string, data: any) => http.put(`/image/${id}`, data);
export const deleteImage = (id: string) => http.delete(`/image/${id}`);