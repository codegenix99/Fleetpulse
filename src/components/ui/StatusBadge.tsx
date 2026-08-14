import React from 'react';
import { DeliveryStatus, DriverStatus } from '../../types';
import { Clock, Navigation, CheckCircle2, XCircle, AlertTriangle, UserCheck, ShieldAlert, Moon } from 'lucide-react';

interface StatusBadgeProps {
  status: DeliveryStatus | DriverStatus | string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  showIcon = true,
  className = '',
}) => {
  const getConfig = () => {
    switch (status) {
      case 'en_route':
      case 'on_route':
        return {
          label: status === 'en_route' ? 'En Route' : 'On Route',
          bg: 'bg-cyan-950/70 border-cyan-500/40 text-cyan-300',
          dot: 'bg-cyan-400 animate-pulse',
          icon: Navigation,
        };
      case 'pending':
        return {
          label: 'Pending Dispatch',
          bg: 'bg-amber-950/60 border-amber-500/40 text-amber-300',
          dot: 'bg-amber-400',
          icon: Clock,
        };
      case 'delivered':
        return {
          label: 'Delivered',
          bg: 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300',
          dot: 'bg-emerald-400',
          icon: CheckCircle2,
        };
      case 'delayed':
        return {
          label: 'Delayed',
          bg: 'bg-rose-950/60 border-rose-500/50 text-rose-300',
          dot: 'bg-rose-500 animate-ping',
          icon: AlertTriangle,
        };
      case 'cancelled':
        return {
          label: 'Cancelled',
          bg: 'bg-slate-900 border-slate-700/60 text-slate-400',
          dot: 'bg-slate-500',
          icon: XCircle,
        };
      // Driver states
      case 'active':
        return {
          label: 'Available (On Duty)',
          bg: 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300',
          dot: 'bg-emerald-400',
          icon: UserCheck,
        };
      case 'on_break':
        return {
          label: 'On Break',
          bg: 'bg-amber-950/60 border-amber-500/40 text-amber-300',
          dot: 'bg-amber-400',
          icon: Clock,
        };
      case 'offline':
        return {
          label: 'Offline',
          bg: 'bg-slate-900 border-slate-700/60 text-slate-400',
          dot: 'bg-slate-600',
          icon: Moon,
        };
      default:
        return {
          label: status,
          bg: 'bg-slate-800 border-slate-700 text-slate-300',
          dot: 'bg-slate-400',
          icon: ShieldAlert,
        };
    }
  };

  const config = getConfig();
  const IconComponent = config.icon;

  const sizeClasses = {
    sm: 'text-[11px] px-2 py-0.5 gap-1.5 font-medium',
    md: 'text-xs px-2.5 py-1 gap-1.5 font-medium',
    lg: 'text-sm px-3 py-1.5 gap-2 font-semibold',
  };

  return (
    <span
      id={`status-badge-${status}`}
      className={`inline-flex items-center rounded-sm border select-none whitespace-nowrap transition-colors ${sizeClasses[size]} ${config.bg} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${config.dot}`} />
      {showIcon && <IconComponent className="w-3.5 h-3.5 shrink-0 opacity-85" />}
      <span>{config.label}</span>
    </span>
  );
};
