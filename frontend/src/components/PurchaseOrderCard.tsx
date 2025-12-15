import { PurchaseOrder } from '@/types/purchaseOrder';
import { formatCurrency, formatDateTime, getStatusColor, getStatusLabel } from '@/utils/formatters';
import { Package, Calendar, DollarSign, Building2, Clock } from 'lucide-react';

interface PurchaseOrderCardProps {
  order: PurchaseOrder;
}

export const PurchaseOrderCard = ({ order }: PurchaseOrderCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary-100 rounded-lg">
            <Package className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900">{order.orderNumber}</h3>
            <p className="text-sm text-gray-500">ID: {order.id}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
          {getStatusLabel(order.status)}
        </span>
      </div>

      {/* Details */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-gray-700">
          <Building2 className="w-4 h-4 text-gray-400" />
          <span className="text-sm">{order.supplierName}</span>
        </div>

        <div className="flex items-center gap-2 text-gray-700">
          <DollarSign className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-semibold">
            {formatCurrency(order.totalAmount, order.currency)}
          </span>
        </div>

        <div className="flex items-center gap-2 text-gray-700">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-xs text-gray-500">
            Creada: {formatDateTime(order.createdAt)}
          </span>
        </div>

        {order.expectedDeliveryDate && (
          <div className="flex items-center gap-2 text-gray-700">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-xs text-gray-500">
              Entrega esperada: {new Date(order.expectedDeliveryDate).toLocaleDateString('es-ES')}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
