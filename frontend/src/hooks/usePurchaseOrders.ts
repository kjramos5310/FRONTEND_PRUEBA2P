import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { purchaseOrderService } from '@/services/api';
import { PurchaseOrderFilters, CreatePurchaseOrderDto } from '@/types/purchaseOrder';
import { toast } from 'react-toastify';

export const usePurchaseOrders = (filters?: PurchaseOrderFilters) => {
  return useQuery({
    queryKey: ['purchaseOrders', filters],
    queryFn: () => purchaseOrderService.getAll(filters),
    staleTime: 30000, // 30 seconds
  });
};

export const useCreatePurchaseOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePurchaseOrderDto) => purchaseOrderService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['purchaseOrders'] });
      toast.success('Orden de compra creada exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Error al crear la orden de compra';
      toast.error(message);
    },
  });
};
