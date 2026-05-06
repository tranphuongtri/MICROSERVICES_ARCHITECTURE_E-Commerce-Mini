import axios from "axios";

const BASE = import.meta.env.VITE_ORDER_SERVICE;

export const createOrder = (data) => axios.post(`${BASE}/orders`, data);
export const getOrders = () => axios.get(`${BASE}/orders`);
export const createPayment = (data) => axios.post(`${BASE}/payments`, data);