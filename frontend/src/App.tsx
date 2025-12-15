import { useState } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { PurchaseOrderFilters } from '@/types/purchaseOrder';
import { usePurchaseOrders } from '@/hooks/usePurchaseOrders';
import { PurchaseOrderList } from '@/components/PurchaseOrderList';
import { FilterPanel } from '@/components/FilterPanel';
import { CreateOrderForm } from '@/components/CreateOrderForm';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { ErrorMessage } from '@/components/ErrorMessage';

function App() {
  const [filters, setFilters] = useState<PurchaseOrderFilters>({});
  const [showCreateForm, setShowCreateForm] = useState(false);

  const { data: orders, isLoading, error, refetch } = usePurchaseOrders(filters);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Órdenes de Compra
              </h1>
              <p className="mt-1 text-sm text-gray-600">
                Gestiona y consulta todas tus órdenes de compra
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => refetch()}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <RefreshCw className="w-5 h-5" />
                <span className="hidden sm:inline">Actualizar</span>
              </button>
              <button
                onClick={() => setShowCreateForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-md"
              >
                <Plus className="w-5 h-5" />
                Nueva Orden
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Filters */}
          <FilterPanel onFilterChange={setFilters} />

          {/* Orders List */}
          {isLoading ? (
            <LoadingSpinner />
          ) : error ? (
            <ErrorMessage
              message="Error al cargar las órdenes de compra. Por favor, verifica que el backend esté en ejecución."
              retry={() => refetch()}
            />
          ) : orders ? (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  {orders.length} {orders.length === 1 ? 'orden encontrada' : 'órdenes encontradas'}
                </h2>
              </div>
              <PurchaseOrderList orders={orders} />
            </>
          ) : null}
        </div>
      </main>

      {/* Create Form Modal */}
      {showCreateForm && (
        <CreateOrderForm onClose={() => setShowCreateForm(false)} />
      )}

      {/* Footer */}
      <footer className="mt-12 py-6 text-center text-sm text-gray-500 border-t border-gray-200">
        <p>Purchase Orders Manager © 2025</p>
      </footer>
    </div>
  );
}

export default App;
