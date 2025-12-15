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

export async function changePassword(data) {
  try {
    const response = await api.put('/settings/change-password', data, { withCredentials: true });
    return response.data;
  } catch (error) {
    console.error('Password error:', error);
    throw error;
  }
}

export async function settingProfile(data) {
  try {
    // data harus berisi { fullname, name, email }
    const response = await api.put("/settings/profile", data, {
      withCredentials: true, // kirim cookie (jika server set cookie httpOnly)
    });
    return response.data;
  } catch (error) {
    // lebih informatif
    console.error("settingProfile error:", error?.response?.data || error.message);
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
