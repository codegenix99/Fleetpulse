import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Area,
  ComposedChart,
  Line,
} from 'recharts';
import { WEEKLY_VOLUME_DATA } from '../../data/mockData';
import { GeometricBracket } from '../layout/GeometricDeco';
import { BarChart3, TrendingUp, Calendar } from 'lucide-react';

export const VolumeChart: React.FC = () => {
  const [chartType, setChartType] = useState<'volume' | 'breakdown'>('volume');
  const [timeRange, setTimeRange] = useState<'current_week' | 'last_week'>('current_week');

  const totalCompleted = WEEKLY_VOLUME_DATA.reduce((sum, d) => sum + d.completed, 0);
  const totalRevenue = WEEKLY_VOLUME_DATA.reduce((sum, d) => sum + d.revenue, 0);

  // Custom Dark Operational Tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#0b101b] border border-slate-700/90 rounded-md p-3 shadow-2xl text-xs z-50">
          <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-1.5 mb-2">
            <span className="font-bold text-white font-mono-code">{data.day} ({data.date})</span>
            <span className="text-[10px] text-cyan-400 font-mono font-bold">${data.revenue.toLocaleString()}</span>
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-4 text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-xs bg-cyan-400" />
                Completed:
              </span>
              <span className="font-bold text-white font-mono-code">{data.completed}</span>
            </div>
            <div className="flex items-center justify-between gap-4 text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-xs bg-rose-400" />
                Delayed:
              </span>
              <span className="font-bold text-rose-300 font-mono-code">{data.delayed}</span>
            </div>
            <div className="flex items-center justify-between gap-4 text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-xs bg-slate-500" />
                Cancelled:
              </span>
              <span className="font-bold text-slate-400 font-mono-code">{data.cancelled}</span>
            </div>
            <div className="flex items-center justify-between gap-4 pt-1.5 border-t border-slate-800 text-slate-200 font-semibold">
              <span>Total Volume:</span>
              <span className="text-cyan-300 font-mono-code">{data.totalVolume} shipments</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div
      id="weekly-volume-chart-card"
      className="relative bg-[#0a0f19] border border-slate-800/90 rounded-lg p-4 sm:p-5 flex flex-col shadow-xl"
    >
      <GeometricBracket position="tl" className="absolute top-2 left-2 opacity-60" />
      <GeometricBracket position="br" className="absolute bottom-2 right-2 opacity-60" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
              Weekly Order Volume & Dispatch Throughput
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Total of <strong className="text-slate-200 font-mono-code">{totalCompleted}</strong> fulfilled orders (${totalRevenue.toLocaleString()} volume) this rolling 7-day period.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-xs border border-slate-800 p-0.5 bg-slate-950 text-xs">
            <button
              type="button"
              onClick={() => setChartType('volume')}
              className={`px-2.5 py-1 rounded-2xs font-semibold transition-colors cursor-pointer ${
                chartType === 'volume'
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Volume Curve
            </button>
            <button
              type="button"
              onClick={() => setChartType('breakdown')}
              className={`px-2.5 py-1 rounded-2xs font-semibold transition-colors cursor-pointer ${
                chartType === 'breakdown'
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Status Breakdown
            </button>
          </div>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="w-full h-64 sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'volume' ? (
            <ComposedChart data={WEEKLY_VOLUME_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="volumeArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis
                dataKey="day"
                stroke="#64748b"
                tick={{ fill: '#94a3b8', fontSize: 12, fontFamily: 'Plus Jakarta Sans' }}
                tickLine={false}
              />
              <YAxis
                stroke="#64748b"
                tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="totalVolume"
                name="Total Volume"
                stroke="#06b6d4"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#volumeArea)"
              />
              <Bar
                dataKey="completed"
                name="Completed Drops"
                fill="#0284c7"
                radius={[4, 4, 0, 0]}
                barSize={20}
              />
            </ComposedChart>
          ) : (
            <BarChart data={WEEKLY_VOLUME_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis
                dataKey="day"
                stroke="#64748b"
                tick={{ fill: '#94a3b8', fontSize: 12, fontFamily: 'Plus Jakarta Sans' }}
                tickLine={false}
              />
              <YAxis
                stroke="#64748b"
                tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ paddingTop: 8, fontSize: 12, color: '#94a3b8' }}
                iconType="circle"
              />
              <Bar dataKey="completed" name="Completed" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
              <Bar dataKey="delayed" name="Delayed" stackId="a" fill="#f43f5e" radius={[0, 0, 0, 0]} />
              <Bar dataKey="cancelled" name="Cancelled" stackId="a" fill="#475569" radius={[4, 4, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Chart Footer summary ticks */}
      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-3 border-t border-slate-800/80 mt-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-xs bg-cyan-400" />
            Avg Daily Throughput: <strong className="text-slate-200 font-mono-code">163 pkgs</strong>
          </span>
          <span className="hidden sm:flex items-center gap-1">
            <span className="w-2 h-2 rounded-xs bg-emerald-400" />
            Peak Day: <strong className="text-slate-200 font-mono-code">Friday (219 drops)</strong>
          </span>
        </div>
        <span className="font-mono-code text-cyan-400 font-semibold">98.2% ON-TIME RATE</span>
      </div>
    </div>
  );
};
