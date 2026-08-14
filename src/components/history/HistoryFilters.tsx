import React from 'react';
import { SearchInput } from '../ui/SearchInput';
import { Download, Calendar, Filter } from 'lucide-react';

interface HistoryFiltersProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  dateRange: string;
  onDateRangeChange: (range: string) => void;
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
  onExportCsv: () => void;
}

export const HistoryFilters: React.FC<HistoryFiltersProps> = ({
  searchQuery,
  onSearchChange,
  dateRange,
  onDateRangeChange,
  statusFilter,
  onStatusFilterChange,
  onExportCsv,
}) => {
  return (
    <div id="history-filters-bar" className="space-y-3 mb-4">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search */}
        <div className="flex-1 max-w-md">
          <SearchInput
            id="history-search-input"
            value={searchQuery}
            onChange={onSearchChange}
            placeholder="Search by Order ID, Customer name, or Driver..."
          />
        </div>

        {/* Filters and Export */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Date range presets */}
          <div className="relative">
            <select
              id="history-date-filter"
              value={dateRange}
              onChange={(e) => onDateRangeChange(e.target.value)}
              className="appearance-none bg-[#0d1422] border border-slate-700/80 hover:border-slate-600 focus:border-cyan-500/80 rounded-md text-xs text-slate-200 pl-3 pr-8 py-2 outline-none cursor-pointer"
            >
              <option value="all">Date: All Archive</option>
              <option value="today">Today (Aug 14)</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
          </div>

          {/* Status filter */}
          <div className="relative">
            <select
              id="history-status-filter"
              value={statusFilter}
              onChange={(e) => onStatusFilterChange(e.target.value)}
              className="appearance-none bg-[#0d1422] border border-slate-700/80 hover:border-slate-600 focus:border-cyan-500/80 rounded-md text-xs text-slate-200 pl-3 pr-8 py-2 outline-none cursor-pointer"
            >
              <option value="all">Status: All (Delivered/Cancelled)</option>
              <option value="delivered">Delivered Successfully</option>
              <option value="cancelled">Cancelled</option>
              <option value="returned">Returned to Depot</option>
            </select>
          </div>

          {/* Export CSV Button */}
          <button
            type="button"
            onClick={onExportCsv}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 text-xs font-semibold rounded-md transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>
    </div>
  );
};
