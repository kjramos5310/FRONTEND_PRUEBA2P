import axios from 'axios';
import { PurchaseOrder, CreatePurchaseOrderDto, PurchaseOrderFilters } from '@/types/purchaseOrder';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const purchaseOrderService = {
  getAll: async (filters?: PurchaseOrderFilters): Promise<PurchaseOrder[]> => {
    const params = new URLSearchParams();
    
    if (filters?.q) params.append('q', filters.q);
    if (filters?.status) params.append('status', filters.status);
    if (filters?.currency) params.append('currency', filters.currency);
    if (filters?.minTotal !== undefined) params.append('minTotal', filters.minTotal.toString());
    if (filters?.maxTotal !== undefined) params.append('maxTotal', filters.maxTotal.toString());
    if (filters?.from) params.append('from', filters.from);
    if (filters?.to) params.append('to', filters.to);

    const response = await apiClient.get<PurchaseOrder[]>('/purchase-orders', { params });
    return response.data;
  },

  create: async (data: CreatePurchaseOrderDto): Promise<PurchaseOrder> => {
    const response = await apiClient.post<PurchaseOrder>('/purchase-orders', data);
    return response.data;
  },
};
