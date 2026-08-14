import React from 'react';
import { DeliveryPriority } from '../../types';
import { Zap, Flame, Shield } from 'lucide-react';

interface PriorityBadgeProps {
  priority: DeliveryPriority;
  size?: 'sm' | 'md';
  className?: string;
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({
  priority,
  size = 'md',
  className = '',
}) => {
  const getConfig = () => {
    switch (priority) {
      case 'urgent':
        return {
          label: 'URGENT',
          bg: 'bg-red-950/70 border-red-500/50 text-red-300',
          icon: Flame,
          iconColor: 'text-red-400',
        };
      case 'express':
        return {
          label: 'EXPRESS',
          bg: 'bg-amber-950/60 border-amber-500/40 text-amber-300',
          icon: Zap,
          iconColor: 'text-amber-400',
        };
      case 'standard':
      default:
        return {
          label: 'STANDARD',
          bg: 'bg-slate-900/90 border-slate-700/60 text-slate-300',
          icon: Shield,
          iconColor: 'text-slate-400',
        };
    }
  };

  const config = getConfig();
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 gap-1 tracking-wider font-semibold',
    md: 'text-xs px-2.5 py-0.5 gap-1.5 tracking-wider font-semibold',
  };

  return (
    <span
      id={`priority-badge-${priority}`}
      className={`inline-flex items-center rounded-xs border select-none uppercase ${sizeClasses[size]} ${config.bg} ${className}`}
    >
      <Icon className={`w-3 h-3 ${config.iconColor}`} />
      <span>{config.label}</span>
    </span>
  );
};
