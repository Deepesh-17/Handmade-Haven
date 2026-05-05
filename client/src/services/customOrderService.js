import axios from 'axios';

const BASE = import.meta.env.VITE_API_URL;

const getHeaders = () => {
  const token = localStorage.getItem('hh_token');
  return { Authorization: `Bearer ${token}` };
};

export const customOrderService = {
  submit: (formData) =>
    axios.post(`${BASE}/api/custom`, formData, {
      headers: { ...getHeaders(), 'Content-Type': 'multipart/form-data' },
    }),

  getMyCustomOrders: () =>
    axios.get(`${BASE}/api/custom/my`, { headers: getHeaders() }),

  getAllCustomOrders: () =>
    axios.get(`${BASE}/api/custom`, { headers: getHeaders() }),

  updateStatus: (id, status, adminNote = '') =>
    axios.put(
      `${BASE}/api/custom/${id}/status`,
      { status, adminNote },
      { headers: getHeaders() }
    ),
};
