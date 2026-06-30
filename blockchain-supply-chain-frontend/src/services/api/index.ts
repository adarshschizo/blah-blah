import axios from 'axios';
import { ENV } from '../../config/env';

const api = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Products
export const fetchProducts = async () => {
  const res = await api.get('/products');
  return res.data;
};
export const fetchProductById = async (id: string) => {
  const res = await api.get(`/products/${id}`);
  return res.data;
};
export const createProductApi = async (data: any) => {
  const res = await api.post('/products', data);
  return res.data;
};
export const updateProduct = async (id: string, data: any) => {
  const res = await api.put(`/products/${id}`, data);
  return res.data;
};
export const deleteProduct = async (id: string) => {
  const res = await api.delete(`/products/${id}`);
  return res.data;
};

// Shipments
export const fetchShipments = async () => {
  const res = await api.get('/shipments');
  return res.data;
};
export const fetchShipmentById = async (id: string) => {
  const res = await api.get(`/shipments/${id}`);
  return res.data;
};
export const createShipment = async (data: any) => {
  const res = await api.post('/shipments', data);
  return res.data;
};
export const updateShipment = async (id: string, data: any) => {
  const res = await api.put(`/shipments/${id}`, data);
  return res.data;
};

// Roles
export const fetchRoles = async () => {
  const res = await api.get('/roles');
  return res.data;
};
export const assignRole = async (data: any) => {
  const res = await api.post('/roles', data);
  return res.data;
};
export const revokeRole = async (id: string) => {
  const res = await api.delete(`/roles/${id}`);
  return res.data;
};

export default api;