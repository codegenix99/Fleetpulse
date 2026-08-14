import React from 'react';
import { Driver, DriverStatus } from '../../types';
import { StatusBadge } from '../ui/StatusBadge';
import {
  Phone,
  Mail,
  Truck,
  Star,
  Clock,
  BatteryCharging,
  Package,
  Award,
  ChevronRight,
  UserCheck,
} from 'lucide-react';
import { GeometricBracket } from '../layout/GeometricDeco';

interface DriverGridProps {
  drivers: Driver[];
  viewMode: 'grid' | 'table';
  onSelectDriver: (driverId: string) => void;
  onUpdateStatus: (driverId: string, status: DriverStatus) => void;
}

export const DriverGrid: React.FC<DriverGridProps> = ({
  drivers,
  viewMode,
  onSelectDriver,
  onUpdateStatus,
}) => {
  const getVehicleBadge = (type: string) => {
    switch (type) {
      case 'electric_ev':
        return { label: 'Electric EV', color: 'text-emerald-400 bg-emerald-950/60 border-emerald-500/40' };
      case 'sprinter_van':
        return { label: 'Sprinter Van', color: 'text-cyan-400 bg-cyan-950/60 border-cyan-500/40' };
      case 'box_truck':
        return { label: 'Box Truck', color: 'text-amber-400 bg-amber-950/60 border-amber-500/40' };
      case 'courier_bike':
        return { label: 'Cargo E-Bike', color: 'text-purple-400 bg-purple-950/60 border-purple-500/40' };
      case 'cargo_van':
      default:
        return { label: 'Cargo Van', color: 'text-slate-300 bg-slate-900 border-slate-700' };
    }
  };

  if (viewMode === 'table') {
    return (
      <div className="bg-[#0a0f19] border border-slate-800/90 rounded-lg overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-[#070b13] text-[11px] font-bold uppercase tracking-wider text-slate-400 select-none">
                <th className="py-3 px-4">Driver Profile</th>
                <th className="py-3 px-4">Status & Shift</th>
                <th className="py-3 px-4">Vehicle & Telemetry</th>
                <th className="py-3 px-4">Active Orders</th>
                <th className="py-3 px-4">Performance</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {drivers.map((driver) => {
                const vBadge = getVehicleBadge(driver.vehicle.type);

                return (
                  <tr
                    key={driver.id}
                    className="hover:bg-slate-800/40 transition-colors group cursor-pointer"
                    onClick={() => onSelectDriver(driver.id)}
                  >
                    {/* Profile */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={driver.avatarUrl}
                          alt={driver.name}
                          className="w-9 h-9 rounded-full object-cover border border-slate-700 shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
                            {driver.name}
                          </div>
                          <div className="text-[11px] text-slate-400 font-mono-code">
                            {driver.phone}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Status & Shift */}
                    <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                      <div className="space-y-1">
                        <select
                          value={driver.status}
                          onChange={(e) => onUpdateStatus(driver.id, e.target.value as DriverStatus)}
                          className="bg-[#0d1422] border border-slate-700/80 rounded-xs text-[11px] font-semibold text-slate-200 py-1 px-2 outline-none cursor-pointer"
                        >
                          <option value="active">Available (On Duty)</option>
                          <option value="on_route">On Route</option>
                          <option value="on_break">On Break</option>
                          <option value="offline">Offline</option>
                        </select>
                        <div className="text-[10px] text-slate-400 font-mono-code">
                          Shift: {driver.shiftHours.start} - {driver.shiftHours.scheduledEnd}
                        </div>
                      </div>
                    </td>

                    {/* Vehicle */}
                    <td className="py-3.5 px-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[10px] font-bold px-1.5 py-0.2 border rounded-2xs ${vBadge.color}`}>
                            {vBadge.label}
                          </span>
                          <span className="text-[11px] font-mono-code text-slate-300 font-bold">
                            {driver.vehicle.licensePlate}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 truncate max-w-[180px]">
                          {driver.vehicle.model}
                        </div>
                      </div>
                    </td>

                    {/* Active Orders */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5 font-mono-code font-bold text-slate-200">
                        <Package className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{driver.assignedOrdersCount} assigned</span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        Capacity load: {driver.vehicle.currentLoadPct}%
                      </div>
                    </td>

                    {/* Performance */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-0.5 text-amber-400 font-mono-code font-bold text-xs">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span>{driver.rating}</span>
                        </div>
                        <span className="text-slate-400">•</span>
                        <span className="text-emerald-400 font-mono-code font-bold text-xs">
                          {driver.onTimeRatePct}% OTP
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5 font-mono-code">
                        {driver.totalDeliveriesCompleted} total drops
                      </div>
                    </td>

                    {/* Action */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => onSelectDriver(driver.id)}
                        className="p-1.5 text-slate-400 hover:text-cyan-300 hover:bg-slate-800 rounded-sm transition-colors cursor-pointer"
                        aria-label="Inspect driver"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Grid View (Default)
  return (
    <div
      id="driver-roster-grid"
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4"
    >
      {drivers.map((driver) => {
        const vBadge = getVehicleBadge(driver.vehicle.type);

        return (
          <div
            key={driver.id}
            id={`driver-card-${driver.id}`}
            onClick={() => onSelectDriver(driver.id)}
            className="relative group bg-[#0a0f19] border border-slate-800/90 hover:border-cyan-500/50 rounded-lg p-4 shadow-xl transition-all duration-200 cursor-pointer flex flex-col justify-between"
          >
            <GeometricBracket position="tl" className="absolute top-2 left-2 opacity-50 group-hover:opacity-100 transition-opacity" />
            <GeometricBracket position="br" className="absolute bottom-2 right-2 opacity-40 group-hover:opacity-80 transition-opacity" />

            {/* Top Driver Info */}
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={driver.avatarUrl}
                      alt={driver.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-slate-700 group-hover:border-cyan-400 transition-colors"
                    />
                    <span
                      className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#0a0f19] ${
                        driver.status === 'active'
                          ? 'bg-emerald-400'
                          : driver.status === 'on_route'
                          ? 'bg-cyan-400 animate-pulse'
                          : driver.status === 'on_break'
                          ? 'bg-amber-400'
                          : 'bg-slate-600'
                      }`}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
                      {driver.name}
                    </h3>
                    <div className="text-xs text-slate-400 font-mono-code flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3 text-slate-400" />
                      <span>{driver.phone}</span>
                    </div>
                  </div>
                </div>

                <StatusBadge status={driver.status} size="sm" />
              </div>

              {/* Vehicle & Specs */}
              <div className="p-2.5 bg-[#070b13] border border-slate-850 rounded-sm mb-3 text-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold px-1.5 py-0.2 border rounded-2xs ${vBadge.color}`}>
                    {vBadge.label}
                  </span>
                  <span className="font-mono-code text-slate-200 font-bold">
                    {driver.vehicle.licensePlate}
                  </span>
                </div>
                <div className="text-[11px] text-slate-300 truncate">
                  {driver.vehicle.model}
                </div>
                {/* Vehicle Capacity Bar */}
                <div className="pt-1">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                    <span>Payload Load</span>
                    <span className="font-mono-code text-slate-200 font-bold">{driver.vehicle.currentLoadPct}% capacity</span>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className={`h-full rounded-full ${
                        driver.vehicle.currentLoadPct > 80
                          ? 'bg-amber-400'
                          : 'bg-cyan-400'
                      }`}
                      style={{ width: `${driver.vehicle.currentLoadPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Operational Metrics Grid */}
              <div className="grid grid-cols-3 gap-2 text-center p-2 bg-[#0d1422] rounded-sm mb-3 text-xs border border-slate-800">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Active</div>
                  <div className="font-bold text-white font-mono-code text-sm mt-0.5">
                    {driver.assignedOrdersCount}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Total Drops</div>
                  <div className="font-bold text-white font-mono-code text-sm mt-0.5">
                    {driver.totalDeliveriesCompleted}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">On-Time</div>
                  <div className="font-bold text-emerald-400 font-mono-code text-sm mt-0.5">
                    {driver.onTimeRatePct}%
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Status Control & Inspect */}
            <div
              className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              <select
                value={driver.status}
                onChange={(e) => onUpdateStatus(driver.id, e.target.value as DriverStatus)}
                className="bg-[#080d16] border border-slate-700/80 rounded-xs text-[11px] font-semibold text-slate-200 py-1 px-2 outline-none cursor-pointer flex-1"
              >
                <option value="active">Status: Available</option>
                <option value="on_route">Status: On Route</option>
                <option value="on_break">Status: On Break</option>
                <option value="offline">Status: Offline</option>
              </select>

              <button
                type="button"
                onClick={() => onSelectDriver(driver.id)}
                className="p-1.5 text-slate-400 hover:text-cyan-300 hover:bg-slate-800 rounded-sm transition-colors cursor-pointer"
                title="Inspect Driver Profile"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
