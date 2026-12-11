import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to append JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('chattrix_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to format errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      if (window.location.pathname !== '/login' && window.location.pathname !== '/signup' && window.location.pathname !== '/') {
        localStorage.removeItem('chattrix_token');
        localStorage.removeItem('chattrix_user');
        window.location.href = '/login';
      }
    }
    const message = error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

export const authAPI = {
  signup: (userData) => api.post('/auth/signup', userData),
  login: (credentials) => api.post('/auth/login', credentials),
};

export const userAPI = {
  getLoggedUser: () => api.get('/user/get-logged-user'),
  getAllUsers: () => api.get('/user/get-all-users'),
  updateProfile: (profileData) => api.put('/user/update-profile', profileData),
};

export const chatAPI = {
  createNewChat: (members) => api.post('/chat/create-new-chat', { members }),
  getAllChats: () => api.post('/chat/get-all-chats', {}),
  clearUnread: (chatId) => api.post('/chat/clear-unread-message', { chatId }),
};

export const messageAPI = {
  sendMessage: (messageData) => api.post('/message/new-message', messageData),
  getAllMessages: (chatId) => api.get(`/message/get-all-messages/${chatId}`),
};

export default api;
