import axios from 'axios';

// ⚠️ GANTI URL INI dengan URL Cloud Run Backend setelah deployment!
// Contoh: https://notes-backend-xxxxxxxxxx-uc.a.run.app
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'https://YOUR-CLOUD-RUN-URL.a.run.app';

const api = axios.create({
  baseURL: `${BACKEND_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Terjadi kesalahan';
    return Promise.reject(new Error(message));
  }
);

export const notesApi = {
  getAll: () => api.get('/notes'),
  getById: (id) => api.get(`/notes/${id}`),
  create: (data) => api.post('/notes', data),
  update: (id, data) => api.put(`/notes/${id}`, data),
  delete: (id) => api.delete(`/notes/${id}`),
};

export default api;
