import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const checkAuth = async () => {
  try {
    const res = await api.get('/auth/me');

    return res.status === 200;
  } catch (err) {
    return false;
  }
};

export async function loginUser(data) {
  try {
    const response = await api.post('/auth/login', data, { withCredentials: true });
    return response.data;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
}

export async function registerUser(data) {
  try {
    const response = await api.post('/auth/register', data);
    return response.data;
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
}

export async function logoutUser() {
  return api.post('/auth/logout');
}
