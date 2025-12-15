import { PurchaseOrder } from '@/types/purchaseOrder';
import { PurchaseOrderCard } from './PurchaseOrderCard';
import { Package } from 'lucide-react';

interface PurchaseOrderListProps {
  orders: PurchaseOrder[];
}

export const PurchaseOrderList = ({ orders }: PurchaseOrderListProps) => {
  if (orders.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
        <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-600 mb-2">
          No hay órdenes de compra
        </h3>
        <p className="text-gray-500">
          Crea una nueva orden para comenzar
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {orders.map((order) => (
        <PurchaseOrderCard key={order.id} order={order} />
      ))}
    </div>
  );
};
