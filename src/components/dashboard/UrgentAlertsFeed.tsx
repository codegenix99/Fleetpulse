import React from 'react';
import { useFleet } from '../../context/FleetContext';
import {
  AlertTriangle,
  Flame,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { GeometricBracket } from '../layout/GeometricDeco';

export const UrgentAlertsFeed: React.FC = () => {
  const { alerts, dismissAlert, clearAllAlerts, setSelectedOrderId, setCurrentPage } = useFleet();

  return (
    <div
      id="urgent-alerts-feed-card"
      className="relative bg-[#0a0f19] border border-slate-800/90 rounded-lg p-4 sm:p-5 flex flex-col shadow-xl"
    >
      <GeometricBracket position="tl" className="absolute top-2 left-2 opacity-60" />
      <GeometricBracket position="br" className="absolute bottom-2 right-2 opacity-60" />

      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-3.5 pb-2.5 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">
            Active Urgent Queue & Telemetry
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono-code font-bold">
            {alerts.length} Pending
          </span>
          {alerts.length > 0 && (
            <button
              type="button"
              onClick={clearAllAlerts}
              className="text-[11px] text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
              title="Clear all alerts"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Alert Feed List */}
      <div className="space-y-2.5 flex-1 overflow-y-auto max-h-80">
        {alerts.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-400 flex flex-col items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mb-2 opacity-80" />
            <span className="font-semibold text-slate-300">All Systems Nominal</span>
            <span className="text-[11px] text-slate-400 mt-0.5">No bottleneck delays or unassigned orders.</span>
          </div>
        ) : (
          alerts.map((alert) => {
            const getBadge = () => {
              switch (alert.level) {
                case 'critical':
                  return {
                    bg: 'bg-rose-950/40 border-rose-500/40 text-rose-300',
                    icon: Flame,
                    tag: 'CRITICAL',
                  };
                case 'warning':
                  return {
                    bg: 'bg-amber-950/40 border-amber-500/40 text-amber-300',
                    icon: AlertTriangle,
                    tag: 'BOTTLENECK',
                  };
                case 'success':
                  return {
                    bg: 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300',
                    icon: CheckCircle2,
                    tag: 'RESOLVED',
                  };
                default:
                  return {
                    bg: 'bg-slate-900/90 border-slate-700/60 text-slate-300',
                    icon: Clock,
                    tag: 'INFO',
                  };
              }
            };

            const config = getBadge();
            const Icon = config.icon;

            return (
              <div
                key={alert.id}
                className={`p-3 rounded-md border text-xs transition-all ${config.bg}`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="font-bold text-white tracking-tight">
                      {alert.title}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono-code">
                    {alert.timestamp}
                  </span>
                </div>

                <p className="text-[11px] text-slate-300 leading-relaxed mb-2">
                  {alert.message}
                </p>

                <div className="flex items-center justify-between pt-1.5 border-t border-slate-800/60 text-[11px]">
                  {alert.orderId ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedOrderId(alert.orderId!);
                        setCurrentPage('deliveries');
                      }}
                      className="text-cyan-400 hover:text-cyan-300 font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Take Action ({alert.orderId})</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  ) : (
                    <span className="text-slate-400">System event</span>
                  )}

                  <button
                    type="button"
                    onClick={() => dismissAlert(alert.id)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
