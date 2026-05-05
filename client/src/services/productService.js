import axios from 'axios';

const BASE = import.meta.env.VITE_API_URL;

const getHeaders = () => {
  const token = localStorage.getItem('hh_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const productService = {
  getAll: (category = '') => {
    const params = category ? { category } : {};
    return axios.get(`${BASE}/api/products`, { params });
  },

  getById: (id) =>
    axios.get(`${BASE}/api/products/${id}`),

  create: (formData) =>
    axios.post(`${BASE}/api/products`, formData, {
      headers: { ...getHeaders(), 'Content-Type': 'multipart/form-data' },
    }),

  update: (id, formData) =>
    axios.put(`${BASE}/api/products/${id}`, formData, {
      headers: { ...getHeaders(), 'Content-Type': 'multipart/form-data' },
    }),

  delete: (id) =>
    axios.delete(`${BASE}/api/products/${id}`, { headers: getHeaders() }),
};
