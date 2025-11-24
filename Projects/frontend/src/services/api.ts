import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

// Auth API
export const authAPI = {
  register: async (data: { email: string; password: string; name?: string }) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },
  login: async (data: { email: string; password: string }) => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },
};

// Listings API
export const listingsAPI = {
  getPopular: async (limit?: number) => {
    const response = await api.get('/listings/popular', {
      params: { limit },
    });
    return response.data;
  },
  search: async (query: string, limit?: number) => {
    const response = await api.get('/listings/search', {
      params: { q: query, limit },
    });
    return response.data;
  },
  getProperty: async (id: string) => {
    const response = await api.get(`/property/${id}`);
    return response.data;
  },
  getProject: async (id: string) => {
    const response = await api.get(`/project/${id}`);
    return response.data;
  },
  getLand: async (id: string) => {
    const response = await api.get(`/land/${id}`);
    return response.data;
  },
};

// Agent Contact API
export const agentContactAPI = {
  create: async (data: {
    listingType: 'property' | 'project' | 'land';
    listingId: string;
    message?: string;
  }) => {
    const response = await api.post('/agent-contact', data);
    return response.data;
  },
};

