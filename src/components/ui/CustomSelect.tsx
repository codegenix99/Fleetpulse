import React from 'react';
import { ChevronDown } from 'lucide-react';

interface OptionItem {
  value: string;
  label: string;
  sublabel?: string;
  disabled?: boolean;
}

interface CustomSelectProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: OptionItem[];
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  id,
  value,
  onChange,
  options,
  label,
  placeholder,
  disabled = false,
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'py-1 pl-2.5 pr-8 text-xs',
    md: 'py-2 pl-3 pr-9 text-sm',
  };

  return (
    <div className={`relative ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className={`w-full appearance-none bg-[#0d1422] border border-slate-700/80 hover:border-slate-600 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/50 rounded-md text-slate-100 transition-all outline-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses[size]}`}
        >
          {placeholder && (
            <option value="" disabled className="bg-[#0b101b] text-slate-400">
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              disabled={opt.disabled}
              className="bg-[#0b101b] text-slate-100 py-1.5"
            >
              {opt.label} {opt.sublabel ? `(${opt.sublabel})` : ''}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
      </div>
    </div>
  );
};
