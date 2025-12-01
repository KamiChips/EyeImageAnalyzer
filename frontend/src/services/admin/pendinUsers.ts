import axios from "axios";

const API_URL = import.meta.env.BASE_API_URL;

export const getPendingUsers = async () => {
  const res = await axios.get(`${API_URL}/pending-users`);
  return res.data;
};

export const approveRequest = async (id: string) => {
  const res = await axios.post(`${API_URL}/pending-users/${id}/approve`);
  return res.data;
};

export const denyRequest = async (id: string) => {
  const res = await axios.post(`${API_URL}/pending-users/${id}/deny`);
  return res.data;
};
