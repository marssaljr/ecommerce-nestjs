import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  register: (data: { email: string; password: string; name: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
};

export const productsApi = {
  getAll: (category?: string) =>
    api.get('/products', { params: { category } }),
  getById: (id: string) => api.get(`/products/${id}`),
};

export const cartApi = {
  getCart: () => api.get('/cart'),
  addItem: (productId: string, quantity: number) =>
    api.post('/cart/items', { productId, quantity }),
  updateItem: (productId: string, quantity: number) =>
    api.put(`/cart/items/${productId}`, { quantity }),
  removeItem: (productId: string) => api.delete(`/cart/items/${productId}`),
  clearCart: () => api.delete('/cart'),
};

export const ordersApi = {
  getOrders: () => api.get('/orders'),
  getOrder: (id: string) => api.get(`/orders/${id}`),
  createOrder: () => api.post('/orders'),
  createPaymentIntent: (orderId: string) =>
    api.post('/orders/payment-intent', { orderId }),
  confirmPayment: (orderId: string, paymentIntentId: string) =>
    api.post('/orders/confirm', { orderId, paymentIntentId }),
};
