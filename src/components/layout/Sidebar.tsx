import React from 'react';
import { useFleet } from '../../context/FleetContext';
import { ActivePage } from '../../types';
import {
  LayoutDashboard,
  Truck,
  Users,
  History,
  Activity,
  Radio,
  Plus,
  Zap,
} from 'lucide-react';
import { GeometricBracket } from './GeometricDeco';

export const Sidebar: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    orders,
    drivers,
    setIsNewShipmentModalOpen,
    isSimulationRunning,
    toggleSimulation,
  } = useFleet();

  const activeOrdersCount = orders.filter(
    (o) => o.status === 'en_route' || o.status === 'pending' || o.status === 'delayed'
  ).length;
  const delayedOrdersCount = orders.filter((o) => o.status === 'delayed').length;
  const onDutyDriversCount = drivers.filter(
    (d) => d.status === 'active' || d.status === 'on_route'
  ).length;

  const navItems: { id: ActivePage; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number; alertBadge?: boolean }[] = [
    {
      id: 'dashboard',
      label: 'Fleet Overview',
      icon: LayoutDashboard,
    },
    {
      id: 'deliveries',
      label: 'Dispatch & Orders',
      icon: Truck,
      badge: activeOrdersCount,
      alertBadge: delayedOrdersCount > 0,
    },
    {
      id: 'drivers',
      label: 'Driver Roster',
      icon: Users,
      badge: onDutyDriversCount,
    },
    {
      id: 'history',
      label: 'Delivery History',
      icon: History,
    },
  ];

  return (
    <aside
      id="desktop-sidebar"
      className="hidden lg:flex flex-col w-64 bg-[#090d16] border-r border-slate-800/90 h-screen fixed left-0 top-0 shrink-0 select-none z-30"
    >
      {/* Brand Header */}
      <div className="relative px-5 py-4 border-b border-slate-800/80 bg-[#070a11]/90">
        <GeometricBracket position="tl" className="absolute top-1.5 left-1.5 opacity-40" />
        <GeometricBracket position="tr" className="absolute top-1.5 right-1.5 opacity-40" />

        <div className="flex items-center gap-3">
          {/* Custom Original Geometric Logo */}
          <div className="relative w-9 h-9 rounded-sm bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center shadow-md shadow-cyan-950/50 p-1.5">
            <svg viewBox="0 0 32 32" fill="none" className="w-full h-full text-slate-950">
              <path
                d="M4 16H10L14 6L18 26L22 16H28"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="14" cy="6" r="2.5" fill="#ffffff" />
              <circle cx="18" cy="26" r="2.5" fill="#ffffff" />
            </svg>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 border-2 border-[#090d16] rounded-full" />
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-extrabold tracking-tight text-white font-mono-code">
                FLEET<span className="text-cyan-400">PULSE</span>
              </span>
              <span className="text-[9px] font-bold px-1 py-0.2 bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 rounded-2xs">
                OPS
              </span>
            </div>
            <p className="text-[11px] text-slate-400 tracking-wide">
              Dispatch Terminal SF-01
            </p>
          </div>
        </div>
      </div>

      {/* Primary Action Button */}
      <div className="p-4 pb-2">
        <button
          id="sidebar-assign-shipment-btn"
          type="button"
          onClick={() => setIsNewShipmentModalOpen(true)}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 active:scale-[0.98] text-slate-950 font-bold text-xs uppercase tracking-wider rounded-md shadow-lg shadow-cyan-950/60 border border-cyan-300/30 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Assign New Shipment</span>
        </button>
      </div>

      {/* Navigation Links */}
      <div className="px-3 py-3 space-y-1 flex-1 overflow-y-auto">
        <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400">
          Core Operations
        </div>

        {navItems.map((item) => {
          const isActive = currentPage === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              type="button"
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md text-xs font-semibold tracking-wide transition-all group cursor-pointer ${
                isActive
                  ? 'bg-cyan-950/50 text-cyan-300 border border-cyan-500/30 shadow-xs'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-7 h-7 rounded-sm flex items-center justify-center transition-colors ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-400'
                      : 'text-slate-400 group-hover:text-slate-300 bg-slate-900/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="truncate">{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <div className="flex items-center gap-1">
                  {item.alertBadge && (
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                  )}
                  <span
                    className={`px-2 py-0.5 rounded-2xs text-[11px] font-mono-code font-bold ${
                      isActive
                        ? 'bg-cyan-500/30 text-cyan-200'
                        : 'bg-slate-800/80 text-slate-400 group-hover:text-slate-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>
              )}
            </button>
          );
        })}

        {/* Live Simulation Quick Toggle */}
        <div className="pt-4 pb-1 px-1">
          <div className="p-3 bg-[#0c121e] border border-slate-800 rounded-md">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <Radio className={`w-3.5 h-3.5 ${isSimulationRunning ? 'text-emerald-400 animate-pulse' : 'text-slate-400'}`} />
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Telemetry Stream
                </span>
              </div>
              <span className={`text-[10px] font-mono-code px-1.5 py-0.5 rounded-2xs ${isSimulationRunning ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30' : 'bg-slate-900 text-slate-400'}`}>
                {isSimulationRunning ? 'LIVE' : 'STANDBY'}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 leading-tight mb-2.5">
              Simulates live GPS route pings and automated delivery completions.
            </p>
            <button
              id="sidebar-toggle-simulation-btn"
              type="button"
              onClick={toggleSimulation}
              className={`w-full flex items-center justify-center gap-1.5 py-1.5 px-2 text-[11px] font-semibold rounded-xs border transition-colors cursor-pointer ${
                isSimulationRunning
                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300 hover:bg-emerald-900/60'
                  : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Zap className="w-3 h-3" />
              {isSimulationRunning ? 'Pause Telemetry' : 'Start Live Telemetry'}
            </button>
          </div>
        </div>
      </div>

      {/* Dispatcher Station Footer */}
      <div className="p-3.5 border-t border-slate-800/80 bg-[#070a11]/90">
        <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
          <span className="flex items-center gap-1 text-slate-400">
            <Activity className="w-3 h-3 text-cyan-400" />
            Gateway Status
          </span>
          <span className="text-emerald-400 font-mono-code font-bold">ONLINE</span>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-sm bg-cyan-900/40 border border-cyan-500/30 flex items-center justify-center text-cyan-300 font-mono-code text-xs font-bold">
            OP
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-slate-200 truncate">
              Alex Sterling
            </div>
            <div className="text-[10px] text-slate-400 truncate">
              Senior Dispatcher
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
