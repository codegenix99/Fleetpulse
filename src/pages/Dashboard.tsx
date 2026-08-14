import React from 'react';
import { useFleet } from '../context/FleetContext';
import { KPIOverview } from '../components/dashboard/KPIOverview';
import { QuickDispatchBar } from '../components/dashboard/QuickDispatchBar';
import { FleetRadarMap } from '../components/dashboard/FleetRadarMap';
import { VolumeChart } from '../components/dashboard/VolumeChart';
import { UrgentAlertsFeed } from '../components/dashboard/UrgentAlertsFeed';
import { StatusBadge } from '../components/ui/StatusBadge';
import { PriorityBadge } from '../components/ui/PriorityBadge';
import {
  Activity,
  Radio,
  Clock,
  ArrowRight,
  TrendingUp,
  MapPin,
  Shield,
  Layers,
} from 'lucide-react';
import { GeometricBracket } from '../components/layout/GeometricDeco';

export const Dashboard: React.FC = () => {
  const { orders, setSelectedOrderId, setCurrentPage, isSimulationRunning } = useFleet();

  const highPriorityOrders = orders
    .filter((o) => o.status === 'delayed' || o.priority === 'urgent' || o.status === 'en_route')
    .slice(0, 4);

  return (
    <div id="dashboard-page-view" className="space-y-6">
      {/* Top Banner / Sector Live Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Operational Fleet Command
            </h1>
            <span className="text-[10px] font-mono-code px-2 py-0.5 bg-slate-900 border border-slate-700 text-cyan-300 rounded-2xs">
              PORTAL ACTIVE
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time multi-corridor dispatch telemetry, courier coordinates, and volume analytics.
          </p>
        </div>

        {/* Status Indicators */}
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#090d16] border border-slate-800 rounded-md">
            <span className="text-slate-400">Stream:</span>
            <span className="font-mono-code text-cyan-400 font-bold">
              {isSimulationRunning ? 'SIMULATING (LIVE)' : 'STABLE'}
            </span>
          </div>
        </div>
      </div>

      {/* 1. KPIs */}
      <KPIOverview />

      {/* 2. Quick Dispatch Action Bar */}
      <QuickDispatchBar />

      {/* 3. Main Operational Grid: Radar Map + Alerts + Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left 2 Cols: Live Radar Map & Weekly Volume Chart */}
        <div className="xl:col-span-2 space-y-6">
          <FleetRadarMap />
          <VolumeChart />
        </div>

        {/* Right 1 Col: Urgent Queue & Priority Watchlist */}
        <div className="space-y-6">
          <UrgentAlertsFeed />

          {/* Priority Watchlist Card */}
          <div
            id="priority-watchlist-card"
            className="relative bg-[#0a0f19] border border-slate-800/90 rounded-lg p-4 sm:p-5 flex flex-col shadow-xl"
          >
            <GeometricBracket position="tl" className="absolute top-2 left-2 opacity-50" />
            <GeometricBracket position="br" className="absolute bottom-2 right-2 opacity-50" />

            <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-slate-800/80">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Critical Dispatch Watchlist
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCurrentPage('deliveries')}
                className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <span>All Orders</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-2.5 flex-1">
              {highPriorityOrders.map((order) => (
                <div
                  key={order.id}
                  onClick={() => {
                    setSelectedOrderId(order.id);
                    setCurrentPage('deliveries');
                  }}
                  className="p-3 bg-[#0d1422] hover:bg-slate-800/60 border border-slate-800 hover:border-slate-700 rounded-md transition-colors cursor-pointer group"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-white font-mono-code text-xs group-hover:text-cyan-300 transition-colors">
                        {order.id}
                      </span>
                      <PriorityBadge priority={order.priority} size="sm" />
                    </div>
                    <StatusBadge status={order.status} size="sm" />
                  </div>

                  <div className="text-xs font-semibold text-slate-200 truncate">
                    {order.customerName}
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1.5 pt-1.5 border-t border-slate-800/60 font-mono-code">
                    <span className="truncate max-w-[170px]">
                      → {order.destination.address}
                    </span>
                    <span className="text-cyan-400 shrink-0">
                      {order.timestamps.estimatedDelivery}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
