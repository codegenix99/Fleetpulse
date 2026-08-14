import React from 'react';
import { SearchInput } from '../ui/SearchInput';
import { LayoutGrid, List, Plus, UserCheck, Shield } from 'lucide-react';

interface DriverFiltersProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
  vehicleTypeFilter: string;
  onVehicleTypeFilterChange: (vType: string) => void;
  viewMode: 'grid' | 'table';
  onViewModeChange: (mode: 'grid' | 'table') => void;
  onAddDriver: () => void;
  counts: {
    all: number;
    active: number;
    on_route: number;
    on_break: number;
    offline: number;
  };
}

export const DriverFilters: React.FC<DriverFiltersProps> = ({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  vehicleTypeFilter,
  onVehicleTypeFilterChange,
  viewMode,
  onViewModeChange,
  onAddDriver,
  counts,
}) => {
  const statusTabs = [
    { id: 'all', label: 'All Drivers', count: counts.all },
    { id: 'active', label: 'Available', count: counts.active },
    { id: 'on_route', label: 'On Route', count: counts.on_route },
    { id: 'on_break', label: 'On Break', count: counts.on_break },
    { id: 'offline', label: 'Offline', count: counts.offline },
  ];

  return (
    <div id="driver-filters-bar" className="space-y-3 mb-5">
      {/* Top Search & Actions */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex-1 max-w-md">
          <SearchInput
            id="driver-search-input"
            value={searchQuery}
            onChange={onSearchChange}
            placeholder="Search driver name, vehicle plate, phone..."
          />
        </div>

        <div className="flex items-center gap-2">
          {/* Vehicle Type Filter */}
          <div className="relative">
            <select
              id="driver-vehicle-filter"
              value={vehicleTypeFilter}
              onChange={(e) => onVehicleTypeFilterChange(e.target.value)}
              className="appearance-none bg-[#0d1422] border border-slate-700/80 hover:border-slate-600 focus:border-cyan-500/80 rounded-md text-xs text-slate-200 pl-3 pr-8 py-2 outline-none cursor-pointer"
            >
              <option value="all">Vehicle: All Fleet</option>
              <option value="electric_ev">Electric EV Van</option>
              <option value="sprinter_van">Sprinter Cargo Van</option>
              <option value="box_truck">Box Truck Medium</option>
              <option value="cargo_van">Cargo Van High Roof</option>
              <option value="courier_bike">Courier E-Bike</option>
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center rounded-md border border-slate-700/80 p-0.5 bg-[#0d1422]">
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              className={`p-1.5 rounded-xs transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('table')}
              className={`p-1.5 rounded-xs transition-colors cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Table View"
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Add Driver Button */}
          <button
            type="button"
            onClick={onAddDriver}
            className="flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 active:scale-[0.98] text-slate-950 font-bold text-xs uppercase tracking-wider rounded-md border border-cyan-300/30 transition-all cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Onboard Driver</span>
          </button>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 select-none">
        {statusTabs.map((tab) => {
          const isActive = statusFilter === tab.id;
          return (
            <button
              key={tab.id}
              id={`driver-status-tab-${tab.id}`}
              type="button"
              onClick={() => onStatusFilterChange(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                isActive
                  ? 'bg-cyan-950/70 border-cyan-500/60 text-cyan-200'
                  : 'bg-[#0c121e] border-slate-800/90 text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.2 rounded-2xs text-[10px] font-mono-code ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'bg-slate-900 text-slate-400'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
