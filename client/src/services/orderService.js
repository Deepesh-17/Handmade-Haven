import axios from 'axios';

const BASE = import.meta.env.VITE_API_URL;

const getHeaders = () => {
  const token = localStorage.getItem('hh_token');
  return { Authorization: `Bearer ${token}` };
};

export const orderService = {
  placeOrder: (orderData) =>
    axios.post(`${BASE}/api/orders`, orderData, { headers: getHeaders() }),

  getMyOrders: () =>
    axios.get(`${BASE}/api/orders/my`, { headers: getHeaders() }),

  getAllOrders: () =>
    axios.get(`${BASE}/api/orders`, { headers: getHeaders() }),

  updateStatus: (id, status) =>
    axios.put(`${BASE}/api/orders/${id}/status`, { status }, { headers: getHeaders() }),
};
