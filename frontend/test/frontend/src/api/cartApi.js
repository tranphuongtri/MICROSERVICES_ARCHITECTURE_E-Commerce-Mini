import axios from "axios";

const BASE = import.meta.env.VITE_CART_SERVICE;

export const addToCart = (data) => axios.post(`${BASE}/cart/add`, data);
export const getCart = (userId) => axios.get(`${BASE}/cart/${userId}`);
export const removeFromCart = (data) =>
  axios.delete(`${BASE}/cart/item`, { data });