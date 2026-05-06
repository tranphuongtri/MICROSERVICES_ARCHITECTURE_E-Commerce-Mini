import axios from "axios";

const BASE = import.meta.env.VITE_PRODUCT_SERVICE;

export const getProducts = () => axios.get(`${BASE}/products`);
export const getProductById = (id) => axios.get(`${BASE}/products/${id}`);
export const createProduct = (data) => axios.post(`${BASE}/products`, data);