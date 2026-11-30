import axios from 'axios';

export const API_BASE_URL = (process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api').replace(/\/$/, '');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('vep_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('vep_token');
      localStorage.removeItem('vep_user');
      window.dispatchEvent(new Event('vep-auth-expired'));
    }
    return Promise.reject(error);
  }
);

export const getEvents = () => apiClient.get('/events').then(r => r.data);
export const getEvent = (id) => apiClient.get(`/events/${id}`).then(r => r.data);
export const createEvent = (event) => apiClient.post('/events', event).then(r => r.data);
export const updateEvent = (id, event) => apiClient.put(`/events/${id}`, event).then(r => r.data);
export const deleteEvent = (id) => apiClient.delete(`/events/${id}`).then(r => r.data);
export const publishEvent = (id) => apiClient.post(`/events/${id}/publish`).then(r => r.data);
export const changeEventStatus = (id, status) => apiClient.put(`/events/${id}/status?status=${encodeURIComponent(status)}`).then(r => r.data);
export const rsvpToEvent = (id, attendee) => apiClient.post(`/events/${id}/rsvp`, { attendeeName: attendee }).then(r => r.data);
export const registerUser = (data) => apiClient.post('/auth/register', data).then(r => r.data);
export const loginUser = (data) => apiClient.post('/auth/login', data).then(r => r.data);
export const getProfile = () => apiClient.get('/auth/profile').then(r => r.data);
export const updateProfile = (data) => apiClient.put('/auth/profile', data).then(r => r.data);
export const getSessions = (id) => apiClient.get(`/events/${id}/sessions`).then(r => r.data);
export const getBooths = (id) => apiClient.get(`/events/${id}/booths`).then(r => r.data);
export const createSession = (id, data) => apiClient.post(`/events/${id}/sessions`, data).then(r => r.data);
export const createBooth = (id, data) => apiClient.post(`/events/${id}/booths`, data).then(r => r.data);
export const getDashboard = () => apiClient.get('/analytics/dashboard').then(r => r.data);
export const getEventAnalytics = (id) => apiClient.get(`/analytics/events/${id}`).then(r => r.data);
export const getErrorMessage = (error, fallback = 'Something went wrong.') => {
  if (!error) return fallback;
  if (error.response?.data?.fields) {
    return Object.entries(error.response.data.fields).map(([k, v]) => `${k}: ${v}`).join(' | ');
  }
  return error.response?.data?.error || error.message || fallback;
};

export default apiClient;
