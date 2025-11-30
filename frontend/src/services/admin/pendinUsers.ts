import axios from "axios";

const API_URL = import.meta.env.BASE_API_URL;

export const getPendingUsers = async () => {
  const { data } = await axios.get(`${API_URL}/users-unactive`); // usuarios con active = FALSE
  return data.data;
};

export const approveRequest = async (id: string) => {
  await axios.put(`${API_URL}/user/activate/${id}`);
};

export const denyRequest = async (id: string) => {
  await axios.put(`${API_URL}/user/deactivate/${id}`);
};
