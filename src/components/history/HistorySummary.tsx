import React from 'react';
import { HistoricalDelivery } from '../../types';
import { CheckCircle2, Clock, DollarSign, Award, TrendingUp } from 'lucide-react';
import { GeometricBracket } from '../layout/GeometricDeco';

interface HistorySummaryProps {
  history: HistoricalDelivery[];
}

export const HistorySummary: React.FC<HistorySummaryProps> = ({ history }) => {
  const completedCount = history.filter((h) => h.status === 'delivered').length;
  const totalRevenue = history.reduce((sum, h) => sum + h.payoutAmount, 0);
  const avgDuration = Math.round(
    history.reduce((sum, h) => sum + h.durationMinutes, 0) / (history.length || 1)
  );

  return (
    <div
      id="history-summary-strip"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5"
    >
      {/* 1. Total Completed */}
      <div className="relative bg-[#0a0f19] border border-slate-800/90 rounded-md p-4 flex items-center justify-between shadow-lg">
        <GeometricBracket position="tl" className="absolute top-1.5 left-1.5 opacity-40" />
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Total Completed Drops
          </span>
          <div className="text-2xl font-bold text-white font-mono-code mt-1">
            {completedCount} <span className="text-xs text-slate-400 font-sans">verified</span>
          </div>
        </div>
        <div className="w-9 h-9 rounded-sm bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
          <CheckCircle2 className="w-4 h-4" />
        </div>
      </div>

      {/* 2. On-Time Delivery Rate */}
      <div className="relative bg-[#0a0f19] border border-slate-800/90 rounded-md p-4 flex items-center justify-between shadow-lg">
        <GeometricBracket position="tl" className="absolute top-1.5 left-1.5 opacity-40" />
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            On-Time Success Rate
          </span>
          <div className="text-2xl font-bold text-emerald-400 font-mono-code mt-1">
            98.8% <span className="text-xs text-slate-400 font-sans">benchmark</span>
          </div>
        </div>
        <div className="w-9 h-9 rounded-sm bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
          <Award className="w-4 h-4" />
        </div>
      </div>

      {/* 3. Average Drop Duration */}
      <div className="relative bg-[#0a0f19] border border-slate-800/90 rounded-md p-4 flex items-center justify-between shadow-lg">
        <GeometricBracket position="tl" className="absolute top-1.5 left-1.5 opacity-40" />
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Avg Turnaround Time
          </span>
          <div className="text-2xl font-bold text-white font-mono-code mt-1">
            {avgDuration} <span className="text-xs text-slate-400 font-sans">mins / drop</span>
          </div>
        </div>
        <div className="w-9 h-9 rounded-sm bg-slate-900 border border-slate-700/60 flex items-center justify-center text-slate-300">
          <Clock className="w-4 h-4" />
        </div>
      </div>

      {/* 4. Total Billed Volume */}
      <div className="relative bg-[#0a0f19] border border-slate-800/90 rounded-md p-4 flex items-center justify-between shadow-lg">
        <GeometricBracket position="tl" className="absolute top-1.5 left-1.5 opacity-40" />
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Archived Dispatch Volume
          </span>
          <div className="text-2xl font-bold text-cyan-400 font-mono-code mt-1">
            ${Math.round(totalRevenue).toLocaleString()}
          </div>
        </div>
        <div className="w-9 h-9 rounded-sm bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
          <DollarSign className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};
