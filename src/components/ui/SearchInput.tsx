import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  shortcutHint?: string;
  className?: string;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  id,
  value,
  onChange,
  placeholder = 'Search by ID, customer, or driver...',
  shortcutHint,
  className = '',
}) => {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Search className="absolute left-3 w-4 h-4 text-slate-400 pointer-events-none" />
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[#0d1422] border border-slate-700/80 hover:border-slate-600 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/50 rounded-md pl-9 pr-14 py-2 text-sm text-slate-100 placeholder-slate-400 transition-all outline-none"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-2.5 p-1 text-slate-400 hover:text-white rounded-xs cursor-pointer"
          aria-label="Clear search"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      ) : shortcutHint ? (
        <kbd className="absolute right-2.5 hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-800/90 border border-slate-700 rounded-xs select-none pointer-events-none">
          {shortcutHint}
        </kbd>
      ) : null}
    </div>
  );
};
