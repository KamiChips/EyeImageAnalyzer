import http from "./http";

export const getAllMasksByImageId = (imageId: string) => http.get(`/image/masks/${imageId}`);
export const getMaskById = (id: string) => http.get(`/mask/${id}`);
export const createMask = (data: any) => http.post(`/mask`, data);
export const updateMask = (id: string, data: any) => http.put(`/mask/${id}`, data);
export const deleteMask = (id: string) => http.delete(`/mask/${id}`);