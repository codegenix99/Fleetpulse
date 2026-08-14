import React from 'react';

// Custom technical geometric vector elements for FleetPulse design system
export const GeometricBracket: React.FC<{ className?: string; position?: 'tl' | 'tr' | 'bl' | 'br' }> = ({
  className = '',
  position = 'tl',
}) => {
  const getTransforms = () => {
    switch (position) {
      case 'tr':
        return 'rotate-90 origin-center';
      case 'br':
        return 'rotate-180 origin-center';
      case 'bl':
        return '-rotate-90 origin-center';
      default:
        return '';
    }
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-4 h-4 text-cyan-500/40 pointer-events-none ${getTransforms()} ${className}`}
    >
      <path
        d="M2 14V3C2 2.44772 2.44772 2 3 2H14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="2" cy="14" r="1.5" fill="currentColor" />
      <circle cx="14" cy="2" r="1.5" fill="currentColor" />
    </svg>
  );
};

export const RouteMotif: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none opacity-25 ${className}`}
  >
    <path
      d="M5 30H35L55 10H85L105 30H115"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeDasharray="3 3"
    />
    <circle cx="5" cy="30" r="3" fill="currentColor" />
    <circle cx="55" cy="10" r="3" fill="currentColor" />
    <circle cx="115" cy="30" r="3" fill="currentColor" />
    <path d="M75 10L80 14L85 10" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const TelemetryTicks: React.FC<{ className?: string; count?: number }> = ({
  className = '',
  count = 6,
}) => (
  <div className={`flex items-center gap-1.5 pointer-events-none select-none ${className}`}>
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className={`w-1 h-3 rounded-xs ${
          i === 0 || i === count - 1 ? 'bg-cyan-500/60 h-4' : 'bg-slate-700/60'
        }`}
      />
    ))}
  </div>
);

export const AngularBadgeDeco: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 40 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none ${className}`}
  >
    <polygon points="0,0 32,0 40,16 8,16" fill="currentColor" opacity="0.15" />
    <line x1="4" y1="8" x2="36" y2="8" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
  </svg>
);

export const CrosshairIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-4 h-4 pointer-events-none opacity-40 ${className}`}
  >
    <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
    <line x1="10" y1="1" x2="10" y2="6" stroke="currentColor" strokeWidth="1.5" />
    <line x1="10" y1="14" x2="10" y2="19" stroke="currentColor" strokeWidth="1.5" />
    <line x1="1" y1="10" x2="6" y2="10" stroke="currentColor" strokeWidth="1.5" />
    <line x1="14" y1="10" x2="19" y2="10" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="10" cy="10" r="1.5" fill="currentColor" />
  </svg>
);
