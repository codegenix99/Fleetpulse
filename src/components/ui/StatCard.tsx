import React from 'react';
import { TrendingUp, TrendingDown, LucideIcon } from 'lucide-react';
import { GeometricBracket } from '../layout/GeometricDeco';

interface StatCardProps {
  id: string;
  label: string;
  value: string | number;
  subValue?: string;
  delta?: {
    value: number;
    periodText: string;
    isGoodWhenPositive?: boolean;
  };
  icon: LucideIcon;
  accentColor?: 'cyan' | 'emerald' | 'amber' | 'rose' | 'slate';
  statusIndicator?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  id,
  label,
  value,
  subValue,
  delta,
  icon: Icon,
  accentColor = 'cyan',
  statusIndicator,
  onClick,
  className = '',
}) => {
  const getAccentBorder = () => {
    switch (accentColor) {
      case 'emerald':
        return 'hover:border-emerald-500/50 group-hover:text-emerald-400';
      case 'amber':
        return 'hover:border-amber-500/50 group-hover:text-amber-400';
      case 'rose':
        return 'hover:border-rose-500/50 group-hover:text-rose-400';
      case 'cyan':
      default:
        return 'hover:border-cyan-500/50 group-hover:text-cyan-400';
    }
  };

  const isPositive = delta ? delta.value >= 0 : false;
  const isGood = delta?.isGoodWhenPositive !== false ? isPositive : !isPositive;

  return (
    <div
      id={id}
      onClick={onClick}
      className={`relative group bg-[#0c121e] border border-slate-800/80 rounded-md p-4 transition-all duration-200 ${
        onClick ? 'cursor-pointer' : ''
      } ${getAccentBorder()} ${className}`}
    >
      {/* Corner Bracket Accent */}
      <GeometricBracket position="tl" className="absolute top-1.5 left-1.5 opacity-60 group-hover:opacity-100 transition-opacity" />
      <GeometricBracket position="br" className="absolute bottom-1.5 right-1.5 opacity-40 group-hover:opacity-80 transition-opacity" />

      {/* Header */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 truncate">
          {label}
        </span>
        <div className="flex items-center gap-1.5">
          {statusIndicator}
          <div className="w-7 h-7 rounded-sm bg-slate-900 border border-slate-700/60 flex items-center justify-center text-slate-300 group-hover:text-cyan-300 transition-colors">
            <Icon className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* Main KPI Value */}
      <div className="flex items-baseline gap-2 mb-1.5">
        <span className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-mono-code">
          {value}
        </span>
        {subValue && (
          <span className="text-xs text-slate-400 font-medium">
            {subValue}
          </span>
        )}
      </div>

      {/* Context / Delta */}
      {delta && (
        <div className="flex items-center gap-1.5 text-xs">
          <span
            className={`inline-flex items-center gap-0.5 font-semibold ${
              isGood ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            {Math.abs(delta.value)}%
          </span>
          <span className="text-slate-400 truncate">{delta.periodText}</span>
        </div>
      )}
    </div>
  );
};
