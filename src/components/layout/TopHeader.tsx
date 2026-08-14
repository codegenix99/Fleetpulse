import React, { useState, useEffect, useRef } from 'react';
import { useFleet } from '../../context/FleetContext';
import {
  Bell,
  Search,
  Plus,
  Clock,
  Radio,
  AlertTriangle,
  Check,
  Trash2,
  Zap,
} from 'lucide-react';
import { GeometricBracket } from './GeometricDeco';

export const TopHeader: React.FC = () => {
  const {
    currentPage,
    alerts,
    dismissAlert,
    clearAllAlerts,
    setIsNewShipmentModalOpen,
    setIsSearchModalOpen,
    isSimulationRunning,
    toggleSimulation,
    setSelectedOrderId,
    setCurrentPage,
  } = useFleet();

  const [timeStr, setTimeStr] = useState<string>('');
  const [isAlertsOpen, setIsAlertsOpen] = useState<boolean>(false);
  const alertsRef = useRef<HTMLDivElement>(null);

  // Live ticking clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Click outside to close alerts dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (alertsRef.current && !alertsRef.current.contains(e.target as Node)) {
        setIsAlertsOpen(false);
      }
    };
    if (isAlertsOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isAlertsOpen]);

  const getPageMeta = () => {
    switch (currentPage) {
      case 'deliveries':
        return {
          title: 'Dispatch & Order Management',
          category: 'Active Logistics',
          tag: 'LIVE ROUTING',
        };
      case 'drivers':
        return {
          title: 'Driver Roster & Availability',
          category: 'Fleet Personnel',
          tag: 'CAPACITY MONITOR',
        };
      case 'history':
        return {
          title: 'Delivery History & Analytics',
          category: 'Operations Archive',
          tag: 'VERIFIED DROPS',
        };
      case 'dashboard':
      default:
        return {
          title: 'Fleet Overview Dashboard',
          category: 'Real-time Control',
          tag: 'SECTOR SF-NORTH',
        };
    }
  };

  const meta = getPageMeta();
  const unreadAlerts = alerts.length;

  return (
    <header
      id="top-header"
      className="sticky top-0 z-20 bg-[#080c14]/95 backdrop-blur-md border-b border-slate-800/90 px-4 sm:px-6 py-3"
    >
      <div className="flex items-center justify-between gap-4">
        {/* Left: Page Title & Operational Badge */}
        <div className="flex items-center gap-3 min-w-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {meta.category}
              </span>
              <span className="text-slate-400">/</span>
              <span className="hidden sm:inline-block text-[10px] font-mono-code font-bold px-1.5 py-0.2 bg-slate-900 border border-slate-700/80 text-cyan-400 rounded-2xs">
                {meta.tag}
              </span>
            </div>
            <h1 className="text-base sm:text-lg font-bold text-white tracking-tight truncate">
              {meta.title}
            </h1>
          </div>
        </div>

        {/* Right: Controls, Clock, Alerts & Search */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live Digital Clock */}
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#0c121e] border border-slate-800 text-xs font-mono-code text-slate-300">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-semibold">{timeStr || '12:00:00 PM'}</span>
            <span className="text-[10px] text-slate-400">PST</span>
          </div>

          {/* Quick Telemetry simulation trigger */}
          <button
            id="top-header-simulation-toggle"
            type="button"
            onClick={toggleSimulation}
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-xs font-semibold border transition-all cursor-pointer ${
              isSimulationRunning
                ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-300'
                : 'bg-slate-900 border-slate-700/80 text-slate-300 hover:bg-slate-800'
            }`}
            title="Toggle live movement simulation"
          >
            <Radio className={`w-3 h-3 ${isSimulationRunning ? 'text-emerald-400 animate-pulse' : 'text-slate-400'}`} />
            <span>{isSimulationRunning ? 'Sim: ON' : 'Sim: OFF'}</span>
          </button>

          {/* Global Search Button */}
          <button
            id="top-header-search-btn"
            type="button"
            onClick={() => setIsSearchModalOpen(true)}
            className="flex items-center gap-2 px-2.5 py-1.5 bg-[#0d1422] hover:bg-slate-800 border border-slate-700/80 rounded-md text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search (Orders, Drivers)</span>
            <kbd className="hidden sm:inline-block px-1 text-[10px] font-mono bg-slate-800 border border-slate-700 text-slate-400 rounded-2xs">
              ⌘K
            </kbd>
          </button>

          {/* Notifications / Alerts Popover */}
          <div className="relative" ref={alertsRef}>
            <button
              id="top-header-alerts-btn"
              type="button"
              onClick={() => setIsAlertsOpen(!isAlertsOpen)}
              className="relative p-2 bg-[#0d1422] hover:bg-slate-800 border border-slate-700/80 rounded-md text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Dispatch Alerts"
            >
              <Bell className="w-4 h-4" />
              {unreadAlerts > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-slate-950 font-mono text-[10px] font-black flex items-center justify-center border-2 border-[#080c14] animate-pulse">
                  {unreadAlerts}
                </span>
              )}
            </button>

            {/* Alerts Dropdown Panel */}
            {isAlertsOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#0c121e] border border-slate-700/90 rounded-lg shadow-2xl z-50 overflow-hidden animate-scaleUp">
                <GeometricBracket position="tl" className="absolute top-2 left-2 opacity-50" />
                <GeometricBracket position="tr" className="absolute top-2 right-2 opacity-50" />

                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-[#090d16]">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                      Live Dispatch Alerts ({alerts.length})
                    </h3>
                  </div>
                  {alerts.length > 0 && (
                    <button
                      type="button"
                      onClick={clearAllAlerts}
                      className="text-[11px] text-slate-400 hover:text-rose-400 flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      Clear All
                    </button>
                  )}
                </div>

                <div className="max-h-72 overflow-y-auto p-2 space-y-1.5">
                  {alerts.length === 0 ? (
                    <div className="py-6 text-center text-xs text-slate-400">
                      No active alerts. All fleet telemetry nominal.
                    </div>
                  ) : (
                    alerts.map((alt) => (
                      <div
                        key={alt.id}
                        className={`p-2.5 rounded-sm border text-xs transition-colors ${
                          alt.level === 'critical'
                            ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                            : alt.level === 'warning'
                            ? 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                            : alt.level === 'success'
                            ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                            : 'bg-slate-900/90 border-slate-800 text-slate-200'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <span className="font-bold text-white truncate">
                            {alt.title}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono-code shrink-0">
                            {alt.timestamp}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-300 leading-snug mb-2">
                          {alt.message}
                        </p>
                        <div className="flex items-center justify-between pt-1 border-t border-slate-800/60">
                          {alt.orderId ? (
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedOrderId(alt.orderId!);
                                setCurrentPage('deliveries');
                                setIsAlertsOpen(false);
                              }}
                              className="text-[10px] font-bold text-cyan-400 hover:text-cyan-300 underline cursor-pointer"
                            >
                              Inspect Order {alt.orderId}
                            </button>
                          ) : (
                            <span />
                          )}
                          <button
                            type="button"
                            onClick={() => dismissAlert(alt.id)}
                            className="text-[10px] text-slate-400 hover:text-white flex items-center gap-0.5 cursor-pointer"
                          >
                            <Check className="w-3 h-3" /> Dismiss
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Quick Action Button (Desktop & Mobile) */}
          <button
            id="top-header-new-shipment-btn"
            type="button"
            onClick={() => setIsNewShipmentModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 active:scale-[0.98] text-slate-950 font-bold text-xs uppercase tracking-wider rounded-md border border-cyan-300/30 transition-all cursor-pointer shrink-0 shadow-md shadow-cyan-950/40"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span className="hidden sm:inline">New Shipment</span>
            <span className="sm:hidden">New</span>
          </button>
        </div>
      </div>
    </header>
  );
};
