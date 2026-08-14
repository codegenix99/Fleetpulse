import React, { useState, useMemo } from 'react';
import { useFleet } from '../context/FleetContext';
import { HistorySummary } from '../components/history/HistorySummary';
import { HistoryFilters } from '../components/history/HistoryFilters';
import { HistoryTable } from '../components/history/HistoryTable';
import { HistoryDetailModal } from '../components/history/HistoryDetailModal';
import { EmptyState } from '../components/ui/EmptyState';
import { HistoricalDelivery } from '../types';
import { History as HistoryIcon, RotateCcw, CheckCircle } from 'lucide-react';

export const DeliveryHistory: React.FC = () => {
  const {
    history,
    searchQuery: globalSearchQuery,
    showToast,
  } = useFleet();

  const [localSearch, setLocalSearch] = useState<string>('');
  const [dateRange, setDateRange] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedRecord, setSelectedRecord] = useState<HistoricalDelivery | null>(null);

  const activeQuery = (localSearch || globalSearchQuery || '').trim();

  // Filtered History Records
  const filteredHistory = useMemo(() => {
    let result = [...history];

    if (statusFilter !== 'all') {
      result = result.filter((h) => h.status === statusFilter);
    }

    if (dateRange === 'today') {
      result = result.filter((h) => h.deliveryDate === 'Today, Aug 14');
    } else if (dateRange === '7d') {
      result = result.slice(0, 15);
    }

    if (activeQuery.trim()) {
      const q = activeQuery.toLowerCase().trim();
      result = result.filter(
        (h) =>
          h.orderId.toLowerCase().includes(q) ||
          h.customerName.toLowerCase().includes(q) ||
          h.driverName.toLowerCase().includes(q) ||
          h.deliveryAddress.toLowerCase().includes(q) ||
          h.pickupAddress.toLowerCase().includes(q)
      );
    }

    return result;
  }, [history, statusFilter, dateRange, activeQuery]);

  // Export CSV Handler
  const handleExportCsv = () => {
    const headers = ['Order ID', 'Customer', 'Driver', 'Pickup Address', 'Delivery Address', 'Delivery Date', 'Duration (min)', 'Status', 'Payout Amount'];
    const rows = filteredHistory.map((h) => [
      h.orderId,
      `"${h.customerName}"`,
      `"${h.driverName}"`,
      `"${h.pickupAddress}"`,
      `"${h.deliveryAddress}"`,
      `"${h.deliveryDate}"`,
      h.durationMinutes,
      h.status,
      h.payoutAmount,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `fleetpulse_history_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('CSV Export Generated', `Exported ${filteredHistory.length} delivery records to CSV file.`, 'success');
  };

  const handleResetFilters = () => {
    setLocalSearch('');
    setDateRange('all');
    setStatusFilter('all');
  };

  return (
    <div id="history-page-view" className="space-y-5">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <HistoryIcon className="w-5 h-5 text-cyan-400" />
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Delivery History & Archival Audits
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Historical manifests, proof of delivery timestamps, recipient signatures, and courier payout records.
          </p>
        </div>
      </div>

      {/* 1. Summary Strip */}
      <HistorySummary history={history} />

      {/* 2. Filters & Export Bar */}
      <HistoryFilters
        searchQuery={localSearch}
        onSearchChange={setLocalSearch}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        onExportCsv={handleExportCsv}
      />

      {/* 3. Table or Empty State */}
      {filteredHistory.length === 0 ? (
        <EmptyState
          id="history-empty-state"
          icon={HistoryIcon}
          title="No Archival Records Found"
          description="No historical delivery records matched your current query or date range filter."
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
        <HistoryTable
          history={filteredHistory}
          onSelectRecord={setSelectedRecord}
        />
      )}

      {/* Detail / Proof of Delivery Modal */}
      <HistoryDetailModal
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
      />
    </div>
  );
};
