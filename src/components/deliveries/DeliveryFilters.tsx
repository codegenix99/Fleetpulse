import React from 'react';
import { SearchInput } from '../ui/SearchInput';
import { DeliveryStatus, DeliveryPriority } from '../../types';
import { Filter, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface DeliveryFiltersProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
  priorityFilter: string;
  onPriorityFilterChange: (priority: string) => void;
  sortBy: string;
  onSortByChange: (sort: string) => void;
  counts: {
    all: number;
    pending: number;
    en_route: number;
    delayed: number;
    delivered: number;
    cancelled: number;
  };
}

export const DeliveryFilters: React.FC<DeliveryFiltersProps> = ({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  sortBy,
  onSortByChange,
  counts,
}) => {
  const statusTabs: { id: string; label: string; count: number; alert?: boolean }[] = [
    { id: 'all', label: 'All Orders', count: counts.all },
    { id: 'pending', label: 'Pending', count: counts.pending },
    { id: 'en_route', label: 'En Route', count: counts.en_route },
    { id: 'delayed', label: 'Delayed', count: counts.delayed, alert: counts.delayed > 0 },
    { id: 'delivered', label: 'Delivered', count: counts.delivered },
    { id: 'cancelled', label: 'Cancelled', count: counts.cancelled },
  ];

  return (
    <div id="delivery-filters-bar" className="space-y-3 mb-4">
      {/* Top Search & Filter Dropdowns */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex-1 max-w-md">
          <SearchInput
            id="delivery-search-input"
            value={searchQuery}
            onChange={onSearchChange}
            placeholder="Search by Order ID, Driver, Customer, or Address..."
            shortcutHint="⌘K"
          />
        </div>

        <div className="flex items-center gap-2">
          {/* Priority filter */}
          <div className="relative">
            <select
              id="delivery-priority-select"
              value={priorityFilter}
              onChange={(e) => onPriorityFilterChange(e.target.value)}
              className="appearance-none bg-[#0d1422] border border-slate-700/80 hover:border-slate-600 focus:border-cyan-500/80 rounded-md text-xs text-slate-200 pl-3 pr-8 py-2 outline-none cursor-pointer"
            >
              <option value="all">Priority: All</option>
              <option value="urgent">Urgent Priority</option>
              <option value="express">Express Priority</option>
              <option value="standard">Standard Priority</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="relative">
            <select
              id="delivery-sort-select"
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value)}
              className="appearance-none bg-[#0d1422] border border-slate-700/80 hover:border-slate-600 focus:border-cyan-500/80 rounded-md text-xs text-slate-200 pl-3 pr-8 py-2 outline-none cursor-pointer"
            >
              <option value="newest">Sort: Newest First</option>
              <option value="priority_desc">Sort: Highest Priority</option>
              <option value="customer_asc">Sort: Customer (A-Z)</option>
              <option value="status">Sort: Status</option>
            </select>
          </div>
        </div>
      </div>

      {/* Status Badges Filter Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 select-none">
        {statusTabs.map((tab) => {
          const isActive = statusFilter === tab.id;
          return (
            <button
              key={tab.id}
              id={`filter-tab-${tab.id}`}
              type="button"
              onClick={() => onStatusFilterChange(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                isActive
                  ? 'bg-cyan-950/70 border-cyan-500/60 text-cyan-200'
                  : 'bg-[#0c121e] border-slate-800/90 text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
              }`}
            >
              {tab.alert && (
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
              )}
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
