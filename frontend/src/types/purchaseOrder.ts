export enum OrderStatus {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED'
}

export enum Currency {
  USD = 'USD',
  EUR = 'EUR'
}

export interface PurchaseOrder {
  id: number;
  orderNumber: string;
  supplierName: string;
  status: OrderStatus;
  totalAmount: number;
  currency: Currency;
  createdAt: string;
  expectedDeliveryDate?: string;
}

export interface CreatePurchaseOrderDto {
  orderNumber: string;
  supplierName: string;
  status: OrderStatus;
  totalAmount: number;
  currency: Currency;
  expectedDeliveryDate?: string;
}

export interface PurchaseOrderFilters {
  q?: string;
  status?: OrderStatus;
  currency?: Currency;
  minTotal?: number;
  maxTotal?: number;
  from?: string;
  to?: string;
}
