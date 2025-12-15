import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { X, Save, Loader2 } from 'lucide-react';
import { CreatePurchaseOrderDto, OrderStatus, Currency } from '@/types/purchaseOrder';
import { useCreatePurchaseOrder } from '@/hooks/usePurchaseOrders';

interface CreateOrderFormProps {
  onClose: () => void;
}

export const CreateOrderForm = ({ onClose }: CreateOrderFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const createMutation = useCreatePurchaseOrder();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreatePurchaseOrderDto>({
    defaultValues: {
      status: OrderStatus.DRAFT,
      currency: Currency.USD,
    },
  });

  const onSubmit = async (data: CreatePurchaseOrderDto) => {
    setIsSubmitting(true);
    try {
      await createMutation.mutateAsync(data);
      onClose();
    } catch (error) {
      console.error('Error creating order:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">
            Nueva Orden de Compra
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Order Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Número de Orden <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                {...register('orderNumber', {
                  required: 'El número de orden es obligatorio',
                  pattern: {
                    value: /^[A-Z0-9-]+$/,
                    message: 'Solo mayúsculas, números y guiones',
                  },
                })}
                placeholder="PO-001"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              {errors.orderNumber && (
                <p className="mt-1 text-sm text-red-600">{errors.orderNumber.message}</p>
              )}
            </div>

            {/* Supplier Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del Proveedor <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                {...register('supplierName', {
                  required: 'El nombre del proveedor es obligatorio',
                  minLength: {
                    value: 3,
                    message: 'Mínimo 3 caracteres',
                  },
                })}
                placeholder="Proveedor XYZ"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              {errors.supplierName && (
                <p className="mt-1 text-sm text-red-600">{errors.supplierName.message}</p>
              )}
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estado <span className="text-red-500">*</span>
              </label>
              <select
                {...register('status', { required: 'El estado es obligatorio' })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {Object.values(OrderStatus).map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              {errors.status && (
                <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
              )}
            </div>

            {/* Currency */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Moneda <span className="text-red-500">*</span>
              </label>
              <select
                {...register('currency', { required: 'La moneda es obligatoria' })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {Object.values(Currency).map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
              {errors.currency && (
                <p className="mt-1 text-sm text-red-600">{errors.currency.message}</p>
              )}
            </div>

            {/* Total Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Monto Total <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                {...register('totalAmount', {
                  required: 'El monto total es obligatorio',
                  min: {
                    value: 0,
                    message: 'El monto debe ser mayor o igual a 0',
                  },
                  valueAsNumber: true,
                })}
                placeholder="1500.50"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              {errors.totalAmount && (
                <p className="mt-1 text-sm text-red-600">{errors.totalAmount.message}</p>
              )}
            </div>

            {/* Expected Delivery Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha de Entrega Esperada
              </label>
              <input
                type="date"
                {...register('expectedDeliveryDate')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Guardando...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Guardar
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
