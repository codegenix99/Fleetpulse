import React, { useState, useMemo } from 'react';
import { useFleet } from '../context/FleetContext';
import { DriverFilters } from '../components/drivers/DriverFilters';
import { DriverGrid } from '../components/drivers/DriverGrid';
import { DriverDetailModal } from '../components/drivers/DriverDetailModal';
import { AddDriverModal } from '../components/drivers/AddDriverModal';
import { EmptyState } from '../components/ui/EmptyState';
import { Users, Plus, RotateCcw } from 'lucide-react';

export const Drivers: React.FC = () => {
  const {
    drivers,
    selectedDriverId,
    setSelectedDriverId,
    updateDriverStatus,
    searchQuery: globalSearchQuery,
  } = useFleet();

  const [localSearch, setLocalSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [vehicleTypeFilter, setVehicleTypeFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  const activeQuery = (localSearch || globalSearchQuery || '').trim();

  // Counts
  const counts = useMemo(() => {
    return {
      all: drivers.length,
      active: drivers.filter((d) => d.status === 'active').length,
      on_route: drivers.filter((d) => d.status === 'on_route').length,
      on_break: drivers.filter((d) => d.status === 'on_break').length,
      offline: drivers.filter((d) => d.status === 'offline').length,
    };
  }, [drivers]);

  // Filtered drivers
  const filteredDrivers = useMemo(() => {
    let result = [...drivers];

    if (statusFilter !== 'all') {
      result = result.filter((d) => d.status === statusFilter);
    }

    if (vehicleTypeFilter !== 'all') {
      result = result.filter((d) => d.vehicle.type === vehicleTypeFilter);
    }

    if (activeQuery.trim()) {
      const q = activeQuery.toLowerCase().trim();
      result = result.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.phone.toLowerCase().includes(q) ||
          d.vehicle.licensePlate.toLowerCase().includes(q) ||
          d.vehicle.model.toLowerCase().includes(q)
      );
    }

    return result;
  }, [drivers, statusFilter, vehicleTypeFilter, activeQuery]);

  const handleResetFilters = () => {
    setLocalSearch('');
    setStatusFilter('all');
    setVehicleTypeFilter('all');
  };

  return (
    <div id="drivers-page-view" className="space-y-5">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Fleet Driver Roster & Telemetry
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time courier availability, vehicle payload capacities, performance metrics, and shift statuses.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 py-2 px-3.5 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-md shadow-lg shadow-cyan-950/60 border border-cyan-300/30 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Onboard New Driver</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <DriverFilters
        searchQuery={localSearch}
        onSearchChange={setLocalSearch}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        vehicleTypeFilter={vehicleTypeFilter}
        onVehicleTypeFilterChange={setVehicleTypeFilter}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onAddDriver={() => setIsAddModalOpen(true)}
        counts={counts}
      />

      {/* Driver List or Empty State */}
      {filteredDrivers.length === 0 ? (
        <EmptyState
          id="drivers-empty-state"
          icon={Users}
          title="No Drivers Matching Filter"
          description="No drivers found matching your search keyword or selected vehicle status filter."
          action={
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-sm transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          }
        />
      ) : (
        <DriverGrid
          drivers={filteredDrivers}
          viewMode={viewMode}
          onSelectDriver={setSelectedDriverId}
          onUpdateStatus={updateDriverStatus}
        />
      )}

      {/* Driver Detail Inspection Modal */}
      <DriverDetailModal />

      {/* Add Driver Onboarding Modal */}
      <AddDriverModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
};
