import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // wajib untuk cookie
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {

      if (originalRequest.url.includes('/auth/refresh-token')) {
        // Biarkan error ini di-reject. karna ditangkap oleh checkAuth().catch(err)
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      try {
        await api.post('/auth/refresh-token', {}, { withCredentials: true });

        return api(originalRequest);

      } catch (err) {
        // Biarkan error ini di-reject. karna akan ditangkap oleh checkAuth().catch(err)
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);


export const checkAuth = async () => {
  try {
    const res = await api.get('/auth/me', { withCredentials: true });
    return res.status === 200;
    // return res.data.user;
  } catch (err) {
    return false;
  }
};

export async function loginUser(data) {
  const res = await api.post('/auth/login', data, { withCredentials: true });
  return res.data;
}

export async function registerUser(data) {
  const res = await api.post('/auth/register', data);
  return res.data;
}

export async function logoutUser() {
  return api.post('/auth/logout', {}, { withCredentials: true });
}