import { OrderStatus, Currency } from '@/types/purchaseOrder';

export const getStatusColor = (status: OrderStatus): string => {
  const colors: Record<OrderStatus, string> = {
    [OrderStatus.DRAFT]: 'bg-gray-100 text-gray-800 border-gray-300',
    [OrderStatus.SUBMITTED]: 'bg-blue-100 text-blue-800 border-blue-300',
    [OrderStatus.APPROVED]: 'bg-green-100 text-green-800 border-green-300',
    [OrderStatus.REJECTED]: 'bg-red-100 text-red-800 border-red-300',
    [OrderStatus.CANCELLED]: 'bg-orange-100 text-orange-800 border-orange-300',
  };
  return colors[status];
};

export const getStatusLabel = (status: OrderStatus): string => {
  const labels: Record<OrderStatus, string> = {
    [OrderStatus.DRAFT]: 'Borrador',
    [OrderStatus.SUBMITTED]: 'Enviada',
    [OrderStatus.APPROVED]: 'Aprobada',
    [OrderStatus.REJECTED]: 'Rechazada',
    [OrderStatus.CANCELLED]: 'Cancelada',
  };
  return labels[status];
};

export const formatCurrency = (amount: number, currency: Currency): string => {
  const formatter = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
  });
  return formatter.format(amount);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
};

export const formatDateTime = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};
