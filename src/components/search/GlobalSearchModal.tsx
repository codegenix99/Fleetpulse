import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useFleet } from '../../context/FleetContext';
import { Search, X, Truck, User, ArrowRight, CornerDownLeft, MapPin } from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge';
import { PriorityBadge } from '../ui/PriorityBadge';

export const GlobalSearchModal: React.FC = () => {
  const {
    isSearchModalOpen,
    setIsSearchModalOpen,
    orders,
    drivers,
    setSelectedOrderId,
    setSelectedDriverId,
    setCurrentPage,
  } = useFleet();

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchModalOpen) {
      setQuery('');
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isSearchModalOpen]);

  const results = useMemo(() => {
    const q = (query || '').toLowerCase().trim();
    if (!q) {
      return {
        orders: orders.slice(0, 4),
        drivers: drivers.slice(0, 3),
        totalCount: 7,
      };
    }

    const matchedOrders = orders.filter(
      (o) =>
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        (o.assignedDriverName && o.assignedDriverName.toLowerCase().includes(q)) ||
        o.destination.address.toLowerCase().includes(q) ||
        o.trackingNumber.toLowerCase().includes(q)
    );

    const matchedDrivers = drivers.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.phone.toLowerCase().includes(q) ||
        d.vehicle.licensePlate.toLowerCase().includes(q) ||
        d.vehicle.model.toLowerCase().includes(q)
    );

    return {
      orders: matchedOrders.slice(0, 6),
      drivers: matchedDrivers.slice(0, 4),
      totalCount: matchedOrders.length + matchedDrivers.length,
    };
  }, [query, orders, drivers]);

  if (!isSearchModalOpen) return null;

  return (
    <div
      id="global-search-backdrop"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/75 backdrop-blur-xs"
      onClick={() => setIsSearchModalOpen(false)}
    >
      <div
        id="global-search-dialog"
        className="w-full max-w-2xl bg-[#090d16] border border-slate-700/80 rounded-lg shadow-2xl shadow-cyan-950/40 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800 bg-[#070a11]">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            id="global-search-modal-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Quick search orders, drivers, addresses, tracking numbers..."
            className="w-full bg-transparent text-slate-100 text-sm font-medium placeholder-slate-500 focus:outline-hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-white rounded-xs transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-800 rounded-xs border border-slate-700">
            ESC
          </span>
        </div>

        {/* Search Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
          {/* Orders Section */}
          {results.orders.length > 0 && (
            <div>
              <div className="flex items-center justify-between px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-cyan-400" />
                  Shipments ({results.orders.length})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIsSearchModalOpen(false);
                    setCurrentPage('deliveries');
                  }}
                  className="text-[10px] text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>View all orders</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="space-y-1.5 mt-1">
                {results.orders.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => {
                      setSelectedOrderId(o.id);
                      setIsSearchModalOpen(false);
                      setCurrentPage('deliveries');
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-md bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 hover:border-cyan-500/30 transition-all text-left group cursor-pointer"
                  >
                    <div className="min-w-0 flex-1 pr-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-cyan-300">
                          {o.id}
                        </span>
                        <span className="text-xs text-white font-medium truncate">
                          {o.customerName}
                        </span>
                        <PriorityBadge priority={o.priority} />
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-1 truncate">
                        <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                        <span className="truncate">{o.destination.address}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <StatusBadge status={o.status} />
                      <CornerDownLeft className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Drivers Section */}
          {results.drivers.length > 0 && (
            <div>
              <div className="flex items-center justify-between px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-emerald-400" />
                  Couriers ({results.drivers.length})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIsSearchModalOpen(false);
                    setCurrentPage('drivers');
                  }}
                  className="text-[10px] text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>View roster</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="space-y-1.5 mt-1">
                {results.drivers.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      setSelectedDriverId(d.id);
                      setIsSearchModalOpen(false);
                      setCurrentPage('drivers');
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-md bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 hover:border-emerald-500/30 transition-all text-left group cursor-pointer"
                  >
                    <div className="min-w-0 flex-1 pr-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-white font-bold">{d.name}</span>
                        <span className="text-[10px] font-mono text-slate-400">
                          {d.vehicle.licensePlate}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          • {d.vehicle.model}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {d.phone} • {d.totalDeliveriesCompleted} completed drops
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-xs border ${
                          d.status === 'active'
                            ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40'
                            : d.status === 'on_route'
                            ? 'bg-cyan-950/60 text-cyan-300 border-cyan-500/40'
                            : 'bg-slate-900 text-slate-400 border-slate-700'
                        }`}
                      >
                        {d.status.replace('_', ' ')}
                      </span>
                      <CornerDownLeft className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 transition-colors" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.totalCount === 0 && (
            <div className="py-10 text-center text-slate-400 text-xs">
              No matching orders or drivers found for "{query}".
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-[#070a11] border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <span>Click any item to inspect details</span>
          <div className="flex items-center gap-3">
            <span>Esc to close</span>
          </div>
        </div>
      </div>
    </div>
  );
};
