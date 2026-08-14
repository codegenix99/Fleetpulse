import React, { useState, useMemo } from 'react';
import { useFleet } from '../context/FleetContext';
import { DeliveryFilters } from '../components/deliveries/DeliveryFilters';
import { DeliveryTable } from '../components/deliveries/DeliveryTable';
import { DeliveryMobileCard } from '../components/deliveries/DeliveryMobileCard';
import { OrderDetailDrawer } from '../components/deliveries/OrderDetailDrawer';
import { EmptyState } from '../components/ui/EmptyState';
import { Truck, Plus, CheckCircle2, RotateCcw } from 'lucide-react';
import { GeometricBracket } from '../components/layout/GeometricDeco';

export const Deliveries: React.FC = () => {
  const {
    orders,
    drivers,
    assignDriver,
    updateOrderStatus,
    selectedOrderId,
    setSelectedOrderId,
    setIsNewShipmentModalOpen,
    searchQuery: globalSearchQuery,
  } = useFleet();

  const [localSearch, setLocalSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('newest');

  // Combined search query (from header or local)
  const activeQuery = (localSearch || globalSearchQuery || '').trim();

  // Counts for status tabs
  const counts = useMemo(() => {
    return {
      all: orders.length,
      pending: orders.filter((o) => o.status === 'pending').length,
      en_route: orders.filter((o) => o.status === 'en_route').length,
      delayed: orders.filter((o) => o.status === 'delayed').length,
      delivered: orders.filter((o) => o.status === 'delivered').length,
      cancelled: orders.filter((o) => o.status === 'cancelled').length,
    };
  }, [orders]);

  // Filtered & Sorted orders
  const filteredOrders = useMemo(() => {
    let result = [...orders];

    // Status filter
    if (statusFilter !== 'all') {
      result = result.filter((o) => o.status === statusFilter);
    }

    // Priority filter
    if (priorityFilter !== 'all') {
      result = result.filter((o) => o.priority === priorityFilter);
    }

    // Search query
    if (activeQuery.trim()) {
      const q = activeQuery.toLowerCase().trim();
      result = result.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          (o.assignedDriverName && o.assignedDriverName.toLowerCase().includes(q)) ||
          o.destination.address.toLowerCase().includes(q) ||
          o.pickup.address.toLowerCase().includes(q) ||
          o.trackingNumber.toLowerCase().includes(q)
      );
    }

    // Sorting
    switch (sortBy) {
      case 'priority_desc': {
        const pOrder = { urgent: 3, express: 2, standard: 1 };
        result.sort((a, b) => pOrder[b.priority] - pOrder[a.priority]);
        break;
      }
      case 'customer_asc':
        result.sort((a, b) => a.customerName.localeCompare(b.customerName));
        break;
      case 'status':
        result.sort((a, b) => a.status.localeCompare(b.status));
        break;
      case 'newest':
      default:
        // By ID descending or insertion
        break;
    }

    return result;
  }, [orders, statusFilter, priorityFilter, activeQuery, sortBy]);

  const handleResetFilters = () => {
    setLocalSearch('');
    setStatusFilter('all');
    setPriorityFilter('all');
    setSortBy('newest');
  };

  return (
    <div id="deliveries-page-view" className="space-y-5">
      {/* Top Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Shipment Dispatch & Route Control
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Assign drivers, monitor live transit corridors, modify shipment states, and resolve bottleneck delays.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsNewShipmentModalOpen(true)}
            className="flex items-center gap-1.5 py-2 px-3.5 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-md shadow-lg shadow-cyan-950/60 border border-cyan-300/30 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Assign New Shipment</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <DeliveryFilters
        searchQuery={localSearch}
        onSearchChange={setLocalSearch}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        priorityFilter={priorityFilter}
        onPriorityFilterChange={setPriorityFilter}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        counts={counts}
      />

      {/* Main Table / Mobile Cards / Empty State */}
      {filteredOrders.length === 0 ? (
        <EmptyState
          id="deliveries-empty-state"
          icon={Truck}
          title="No Matching Shipments Found"
          description={
            activeQuery || statusFilter !== 'all' || priorityFilter !== 'all'
              ? 'No shipments match your current filter parameters. Try clearing your filters or search keyword.'
              : 'No shipments currently in the dispatch queue. Click below to create a new delivery order.'
          }
          action={
            activeQuery || statusFilter !== 'all' || priorityFilter !== 'all' ? (
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-sm transition-colors cursor-pointer inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Filters</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsNewShipmentModalOpen(true)}
                className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer inline-flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create First Shipment</span>
              </button>
            )
          }
        />
      ) : (
        <>
          {/* Desktop Table */}
          <DeliveryTable
            orders={filteredOrders}
            drivers={drivers}
            onAssignDriver={assignDriver}
            onUpdateStatus={updateOrderStatus}
            onSelectOrder={setSelectedOrderId}
          />

          {/* Mobile Cards */}
          <DeliveryMobileCard
            orders={filteredOrders}
            drivers={drivers}
            onAssignDriver={assignDriver}
            onUpdateStatus={updateOrderStatus}
            onSelectOrder={setSelectedOrderId}
          />
        </>
      )}

      {/* Order Detail Drawer */}
      <OrderDetailDrawer />
    </div>
  );
};
