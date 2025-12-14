import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface Sweet {
  _id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

export interface User {
  _id: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
}

export const authAPI = {
  register: async (username: string, email: string, password: string) => {
    const response = await api.post('/auth/register', { username, email, password });
    return response.data;
  },
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  }
};

export const sweetsAPI = {
  getAll: async (): Promise<{ sweets: Sweet[]; count: number }> => {
    const response = await api.get('/sweets');
    return response.data;
  },
  search: async (params: { name?: string; category?: string; minPrice?: number; maxPrice?: number }): Promise<{ sweets: Sweet[]; count: number }> => {
    const response = await api.get('/sweets/search', { params });
    return response.data;
  },
  create: async (sweet: Omit<Sweet, '_id'>): Promise<Sweet> => {
    const response = await api.post('/sweets', sweet);
    return response.data;
  },
  update: async (id: string, updates: Partial<Sweet>): Promise<Sweet> => {
    const response = await api.put(`/sweets/${id}`, updates);
    return response.data;
  },
  delete: async (id: string): Promise<void> => {
    await api.delete(`/sweets/${id}`);
  },
  purchase: async (id: string, quantity: number): Promise<Sweet> => {
    const response = await api.post(`/sweets/${id}/purchase`, { quantity });
    return response.data;
  },
  restock: async (id: string, quantity: number): Promise<Sweet> => {
    const response = await api.post(`/sweets/${id}/restock`, { quantity });
    return response.data;
  }
};

export default api;

