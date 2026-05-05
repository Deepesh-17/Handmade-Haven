import axios from 'axios';

const BASE = import.meta.env.VITE_API_URL;

const getHeaders = () => {
  const token = localStorage.getItem('hh_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const authService = {
  register: (name, email, password) =>
    axios.post(`${BASE}/api/auth/register`, { name, email, password }),

  login: (email, password) =>
    axios.post(`${BASE}/api/auth/login`, { email, password }),

  getMe: () =>
    axios.get(`${BASE}/api/auth/me`, { headers: getHeaders() }),
};
