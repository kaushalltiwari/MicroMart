import axios from 'axios';

const API_GATEWAY = 'http://localhost'; // Will be Nginx later. For now we might need to point to specific ports if Nginx isnt set up yet.
// OR we can define direct services
const AUTH_URL = 'http://localhost:3001/auth';
const PRODUCT_URL = 'http://localhost:3002/products';
const ORDER_URL = 'http://localhost:3003/orders';

export const authApi = axios.create({ baseURL: AUTH_URL });
export const productApi = axios.create({ baseURL: PRODUCT_URL });
export const orderApi = axios.create({ baseURL: ORDER_URL });

// Interceptor for attaching token
authApi.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});
