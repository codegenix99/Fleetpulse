import React from 'react';
import { LucideIcon, Inbox, RefreshCw } from 'lucide-react';
import { GeometricBracket } from '../layout/GeometricDeco';

interface EmptyStateProps {
  id?: string;
  icon?: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  id = 'empty-state',
  icon: Icon = Inbox,
  title,
  description,
  actionLabel,
  onAction,
  className = '',
}) => {
  return (
    <div
      id={id}
      className={`relative flex flex-col items-center justify-center p-8 text-center bg-[#0a0f19]/80 border border-dashed border-slate-800 rounded-md my-4 ${className}`}
    >
      <GeometricBracket position="tl" className="absolute top-2 left-2 opacity-40" />
      <GeometricBracket position="br" className="absolute bottom-2 right-2 opacity-40" />

      <div className="w-12 h-12 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 mb-3">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-sm font-bold text-white tracking-wide mb-1">
        {title}
      </h3>
      <p className="text-xs text-slate-400 max-w-sm mb-4 leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-sm transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          {actionLabel}
        </button>
      )}
    </div>
  );
};
