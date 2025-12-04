import axios from 'axios';

const API_URL = import.meta.env.VITE_BASE_API_URL || "http://localhost:3000/api";

const api = axios.create({
    baseURL: API_URL,
});

// Token de seguridad
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// --- SERVICIOS ---

export const patientService = {
    getAll: async () => {
        const response = await api.get('/keys');
        return response.data;
    }
};

export const imageService = {
    upload: async (formData: FormData) => {
        const response = await api.post('/image', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    getAll: async () => {
        const response = await api.get('/images'); 
        return response.data;
    }
};

export const maskService = {
    // Esta es la función que usaremos
    save: async (maskData: any) => {
        const response = await api.post('/mask', maskData);
        return response.data;
    },
    // Para cargar máscaras previas (si se requiere después)
    getByImage: async (imageId: string) => {
        const response = await api.get(`/image/masks/${imageId}`);
        return response.data;
    }
    
};

export default api;