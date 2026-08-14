import React, { useState } from 'react';
import { useFleet } from '../../context/FleetContext';
import {
  Navigation,
  MapPin,
  Compass,
  Layers,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Truck,
  Activity,
  AlertTriangle,
} from 'lucide-react';
import { GeometricBracket } from '../layout/GeometricDeco';
import { StatusBadge } from '../ui/StatusBadge';

export const FleetRadarMap: React.FC = () => {
  const {
    drivers,
    orders,
    setSelectedOrderId,
    setSelectedDriverId,
    setCurrentPage,
  } = useFleet();

  const [activeSector, setActiveSector] = useState<'all' | 'downtown' | 'soma' | 'mission_bay'>('all');
  const [filterMode, setFilterMode] = useState<'all' | 'in_transit' | 'delayed'>('all');
  const [hoveredEntity, setHoveredEntity] = useState<string | null>(null);

  // Sector boundaries and landmarks
  const sectors = [
    { id: 'all', label: 'All Sectors (SF Metro)' },
    { id: 'downtown', label: 'Sector A: Financial / SOMA' },
    { id: 'soma', label: 'Sector B: Mission / Potrero' },
    { id: 'mission_bay', label: 'Sector C: Mission Bay Biotech' },
  ];

  // Normalized map coordinates for canvas projection (SF bounding box ~ 37.74 - 37.81 lat, -122.45 - -122.38 lng)
  const projectCoordinates = (lat: number, lng: number) => {
    const minLat = 37.74;
    const maxLat = 37.81;
    const minLng = -122.45;
    const maxLng = -122.38;

    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    const y = 100 - ((lat - minLat) / (maxLat - minLat)) * 100;

    return {
      x: Math.max(5, Math.min(95, x)),
      y: Math.max(8, Math.min(92, y)),
    };
  };

  const activeOrders = orders.filter((o) => {
    if (filterMode === 'in_transit') return o.status === 'en_route';
    if (filterMode === 'delayed') return o.status === 'delayed';
    return o.status === 'en_route' || o.status === 'pending' || o.status === 'delayed';
  });

  const activeDrivers = drivers.filter((d) => d.status === 'on_route' || d.status === 'active');

  return (
    <div
      id="fleet-radar-map-panel"
      className="relative bg-[#0a0f19] border border-slate-800/90 rounded-lg overflow-hidden flex flex-col shadow-xl"
    >
      <GeometricBracket position="tl" className="absolute top-2 left-2 z-10 opacity-70" />
      <GeometricBracket position="tr" className="absolute top-2 right-2 z-10 opacity-70" />
      <GeometricBracket position="bl" className="absolute bottom-2 left-2 z-10 opacity-70" />
      <GeometricBracket position="br" className="absolute bottom-2 right-2 z-10 opacity-70" />

      {/* Map Control Bar Header */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-3 border-b border-slate-800 bg-[#070b13]/90 z-10">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
          <h2 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            Live Fleet Radar & Telemetry Map
          </h2>
          <span className="text-[10px] font-mono-code px-1.5 py-0.2 bg-slate-900 border border-slate-700/80 text-cyan-400 rounded-2xs hidden sm:inline-block">
            GPS REFRESH 200ms
          </span>
        </div>

        {/* Sector and Filter Controls */}
        <div className="flex items-center gap-2 text-xs">
          <select
            id="radar-sector-select"
            value={activeSector}
            onChange={(e) => setActiveSector(e.target.value as any)}
            className="bg-slate-900/90 border border-slate-700/80 rounded-xs text-xs text-slate-200 px-2.5 py-1 outline-none cursor-pointer"
          >
            {sectors.map((s) => (
              <option key={s.id} value={s.id} className="bg-[#0b101b]">
                {s.label}
              </option>
            ))}
          </select>

          <div className="flex items-center rounded-xs border border-slate-800 p-0.5 bg-slate-950">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-2 py-0.5 text-[11px] font-semibold rounded-2xs transition-colors cursor-pointer ${
                filterMode === 'all'
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All ({activeOrders.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('in_transit')}
              className={`px-2 py-0.5 text-[11px] font-semibold rounded-2xs transition-colors cursor-pointer ${
                filterMode === 'in_transit'
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Transit
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('delayed')}
              className={`px-2 py-0.5 text-[11px] font-semibold rounded-2xs transition-colors cursor-pointer ${
                filterMode === 'delayed'
                  ? 'bg-rose-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-rose-300'
              }`}
            >
              Delayed
            </button>
          </div>
        </div>
      </div>

      {/* Map Radar Stage */}
      <div className="relative w-full h-[340px] sm:h-[400px] bg-[#070b14] overflow-hidden fleet-grid-bg select-none">
        {/* Background Operational Grid Lines & Crosshairs */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Concentric radar rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] sm:w-[320px] h-[240px] sm:h-[320px] rounded-full border border-slate-800/60" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] sm:w-[560px] h-[440px] sm:h-[560px] rounded-full border border-slate-800/40" />

          {/* Coordinate axis lines */}
          <div className="absolute top-0 bottom-0 left-1/2 w-px bg-slate-800/40 border-r border-dashed border-slate-700/30" />
          <div className="absolute left-0 right-0 top-1/2 h-px bg-slate-800/40 border-b border-dashed border-slate-700/30" />

          {/* Telemetry Coordinate Label Overlays */}
          <span className="absolute top-3 left-3 text-[10px] font-mono text-slate-400">
            LAT 37.7749° N / LNG -122.4194° W
          </span>
          <span className="absolute top-3 right-3 text-[10px] font-mono text-slate-400">
            RADAR RANGE: 15.0 KM
          </span>
          <span className="absolute bottom-3 left-3 text-[10px] font-mono text-slate-400">
            SECTOR: DOWNTOWN / SF-BAY METRO
          </span>
        </div>

        {/* SVG Route Trajectories and Connection Vectors */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <defs>
            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="delayedGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {activeOrders.map((order) => {
            const p1 = projectCoordinates(order.pickup.lat, order.pickup.lng);
            const p2 = projectCoordinates(order.destination.lat, order.destination.lng);
            const isDelayed = order.status === 'delayed';

            return (
              <g key={`svg-route-${order.id}`}>
                {/* Dashed background trajectory */}
                <line
                  x1={`${p1.x}%`}
                  y1={`${p1.y}%`}
                  x2={`${p2.x}%`}
                  y2={`${p2.y}%`}
                  stroke={isDelayed ? 'url(#delayedGradient)' : 'url(#routeGradient)'}
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  className="opacity-70"
                />

                {/* Animated Waypoint Pulse on Route */}
                {order.status === 'en_route' && (
                  <circle
                    cx={`${p1.x + (p2.x - p1.x) * ((order.currentProgressPct || 50) / 100)}%`}
                    cy={`${p1.y + (p2.y - p1.y) * ((order.currentProgressPct || 50) / 100)}%`}
                    r="4"
                    fill={isDelayed ? '#f43f5e' : '#22d3ee'}
                    className="animate-pulse"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Interactive Order Dropoff Waypoints */}
        {activeOrders.map((order) => {
          const dest = projectCoordinates(order.destination.lat, order.destination.lng);
          const isDelayed = order.status === 'delayed';
          const isHovered = hoveredEntity === order.id;

          return (
            <div
              key={`drop-marker-${order.id}`}
              style={{ left: `${dest.x}%`, top: `${dest.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer group"
              onMouseEnter={() => setHoveredEntity(order.id)}
              onMouseLeave={() => setHoveredEntity(null)}
              onClick={() => {
                setSelectedOrderId(order.id);
                setCurrentPage('deliveries');
              }}
            >
              <div
                className={`relative flex items-center justify-center p-1 rounded-full border transition-transform duration-200 group-hover:scale-125 ${
                  isDelayed
                    ? 'bg-rose-950 border-rose-500 text-rose-300 shadow-md shadow-rose-950'
                    : 'bg-cyan-950 border-cyan-400 text-cyan-300 shadow-md shadow-cyan-950'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span
                  className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ${
                    isDelayed ? 'bg-rose-500 animate-ping' : 'bg-cyan-400'
                  }`}
                />
              </div>

              {/* Waypoint Tooltip */}
              <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 p-2 bg-[#090d16] border border-slate-700 rounded-sm shadow-xl text-xs z-30 pointer-events-none">
                <div className="flex items-center justify-between font-bold text-white mb-1">
                  <span>{order.id}</span>
                  <span className="text-[10px] text-cyan-400 font-mono">
                    {order.priority.toUpperCase()}
                  </span>
                </div>
                <div className="text-[11px] text-slate-300 truncate">
                  {order.customerName}
                </div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5">
                  → {order.destination.address}
                </div>
                {order.assignedDriverName && (
                  <div className="text-[10px] text-slate-300 font-semibold mt-1">
                    Driver: {order.assignedDriverName}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Live Active Driver Vehicles */}
        {activeDrivers.map((driver) => {
          if (!driver.currentLocation) return null;
          const pos = projectCoordinates(driver.currentLocation.lat, driver.currentLocation.lng);
          const isSelected = hoveredEntity === driver.id;

          return (
            <div
              key={`drv-pin-${driver.id}`}
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group"
              onMouseEnter={() => setHoveredEntity(driver.id)}
              onMouseLeave={() => setHoveredEntity(null)}
              onClick={() => {
                setSelectedDriverId(driver.id);
                setCurrentPage('drivers');
              }}
            >
              <div className="relative flex items-center justify-center">
                {/* Vehicle Ping Ripple */}
                <div className="absolute w-8 h-8 rounded-full bg-cyan-500/20 animate-ping" />
                <div className="relative w-6 h-6 rounded-sm bg-slate-950 border border-cyan-400/80 flex items-center justify-center text-cyan-300 shadow-lg shadow-cyan-950/80 group-hover:border-cyan-300 group-hover:scale-115 transition-all">
                  <Navigation
                    className="w-3.5 h-3.5"
                    style={{
                      transform: `rotate(${driver.currentLocation.headingDeg || 0}deg)`,
                    }}
                  />
                </div>

                {/* Driver Tag */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 px-1.5 py-0.2 bg-[#090d16]/90 border border-slate-700/80 rounded-2xs text-[9px] font-mono-code font-bold text-slate-200 whitespace-nowrap">
                  {driver.name.split(' ')[0]} ({driver.currentLocation.currentSpeedMph || 0}mph)
                </div>
              </div>

              {/* Hover card */}
              <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-2.5 bg-[#090d16] border border-slate-700 rounded-sm shadow-2xl text-xs z-40 pointer-events-none">
                <div className="flex items-center gap-2 mb-1.5">
                  <img
                    src={driver.avatarUrl}
                    alt={driver.name}
                    className="w-6 h-6 rounded-full object-cover border border-slate-600"
                  />
                  <div className="min-w-0">
                    <div className="font-bold text-white truncate">{driver.name}</div>
                    <div className="text-[10px] text-cyan-400 font-mono">{driver.vehicle.licensePlate}</div>
                  </div>
                </div>
                <div className="text-[10px] text-slate-300 space-y-0.5 border-t border-slate-800 pt-1.5">
                  <div>Vehicle: {driver.vehicle.model}</div>
                  <div>Load: {driver.vehicle.currentLoadPct}% capacity</div>
                  <div>Speed: {driver.currentLocation.currentSpeedMph} MPH | Battery/Fuel: {driver.vehicle.batteryOrFuelPct}%</div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Map Legend Overlay */}
        <div className="absolute bottom-3 right-3 z-10 flex flex-col gap-1 p-2 bg-[#080d16]/90 border border-slate-800 rounded-sm text-[10px] text-slate-300">
          <div className="font-bold text-slate-400 uppercase tracking-wider mb-0.5">
            Legend
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-slate-950 border border-cyan-400" />
            <span>Driver Vehicle (GPS Ping)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-950 border border-cyan-400" />
            <span>En Route Dropoff</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-950 border border-rose-500" />
            <span>Delayed Dropoff</span>
          </div>
        </div>
      </div>
    </div>
  );
};
