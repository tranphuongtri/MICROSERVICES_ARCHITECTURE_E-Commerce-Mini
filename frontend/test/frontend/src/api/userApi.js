import axios from "axios";

const BASE = import.meta.env.VITE_USER_SERVICE;

export const register = (data) => axios.post(`${BASE}/register`, data);
export const login = (data) => axios.post(`${BASE}/login`, data);
export const getUser = (id) => axios.get(`${BASE}/users/${id}`);