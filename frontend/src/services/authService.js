import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/auth`;

const authService = {
  register: (name, email, password) =>
    axios.post(`${API_URL}/register`, { name, email, password }),

  login: (email, password) =>
    axios.post(`${API_URL}/login`, { email, password }),
};

export default authService;
