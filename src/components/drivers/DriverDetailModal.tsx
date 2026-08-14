import React from 'react';
import { useFleet } from '../../context/FleetContext';
import { Modal } from '../ui/Modal';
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
  Shield,
  MapPin,
  Calendar,
  AlertCircle,
  Navigation,
} from 'lucide-react';
import { GeometricBracket } from '../layout/GeometricDeco';

export const DriverDetailModal: React.FC = () => {
  const {
    selectedDriverId,
    setSelectedDriverId,
    drivers,
    orders,
    setSelectedOrderId,
    setCurrentPage,
    updateDriverStatus,
  } = useFleet();

  const driver = drivers.find((d) => d.id === selectedDriverId);
  const assignedOrders = orders.filter((o) => o.assignedDriverId === selectedDriverId);

  if (!driver) return null;

  return (
    <Modal
      id="driver-detail-modal"
      isOpen={!!selectedDriverId}
      onClose={() => setSelectedDriverId(null)}
      title={`Driver Profile: ${driver.name}`}
      subtitle={`ID: ${driver.id} • Vehicle: ${driver.vehicle.licensePlate}`}
      maxWidth="2xl"
    >
      <div className="space-y-5">
        {/* Top Header Card */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-[#090d16] border border-slate-800 rounded-md">
          <div className="flex items-center gap-3.5">
            <img
              src={driver.avatarUrl}
              alt={driver.name}
              className="w-14 h-14 rounded-full object-cover border-2 border-cyan-400 shrink-0"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-tight">
                  {driver.name}
                </h3>
                <StatusBadge status={driver.status} size="sm" />
              </div>
              <div className="text-xs text-slate-400 font-mono-code mt-0.5 flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <Phone className="w-3 h-3 text-slate-400" />
                  {driver.phone}
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3 h-3 text-slate-400" />
                  {driver.email}
                </span>
              </div>
            </div>
          </div>

          {/* Quick status switch */}
          <div className="w-full sm:w-auto">
            <select
              value={driver.status}
              onChange={(e) => updateDriverStatus(driver.id, e.target.value as any)}
              className="w-full sm:w-auto bg-[#0d1422] border border-slate-700 rounded-sm text-xs py-1.5 px-3 text-slate-200 font-semibold outline-none cursor-pointer"
            >
              <option value="active">Available (On Duty)</option>
              <option value="on_route">On Route</option>
              <option value="on_break">On Break</option>
              <option value="offline">Offline</option>
            </select>
          </div>
        </div>

        {/* 4 Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-[#090d16] border border-slate-800 rounded-md text-center">
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">
              Driver Rating
            </span>
            <span className="text-lg font-bold text-amber-400 font-mono-code flex items-center justify-center gap-1 mt-1">
              <Star className="w-4 h-4 fill-amber-400" />
              {driver.rating}
            </span>
          </div>

          <div className="p-3 bg-[#090d16] border border-slate-800 rounded-md text-center">
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">
              On-Time Rate
            </span>
            <span className="text-lg font-bold text-emerald-400 font-mono-code mt-1 block">
              {driver.onTimeRatePct}%
            </span>
          </div>

          <div className="p-3 bg-[#090d16] border border-slate-800 rounded-md text-center">
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">
              Lifetime Drops
            </span>
            <span className="text-lg font-bold text-white font-mono-code mt-1 block">
              {driver.totalDeliveriesCompleted}
            </span>
          </div>

          <div className="p-3 bg-[#090d16] border border-slate-800 rounded-md text-center">
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">
              Shift Logged
            </span>
            <span className="text-lg font-bold text-cyan-300 font-mono-code mt-1 block">
              {driver.shiftHours.hoursLoggedToday}h
            </span>
          </div>
        </div>

        {/* Vehicle Telemetry Specs */}
        <div className="p-4 bg-[#090d16] border border-slate-800 rounded-md space-y-3">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Assigned Vehicle & Hardware Telemetry
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-2.5 bg-[#0d1422] rounded-sm border border-slate-850">
              <div className="text-slate-400 text-[11px]">Vehicle Model</div>
              <div className="font-bold text-white mt-0.5">{driver.vehicle.model}</div>
              <div className="text-cyan-400 font-mono-code mt-0.5">Plate: {driver.vehicle.licensePlate}</div>
            </div>

            <div className="p-2.5 bg-[#0d1422] rounded-sm border border-slate-850">
              <div className="text-slate-400 text-[11px]">Max Payload Capacity</div>
              <div className="font-bold text-white mt-0.5">{driver.vehicle.capacityLbs.toLocaleString()} lbs</div>
              <div className="text-slate-400 text-[10px] mt-0.5">Current load: {driver.vehicle.currentLoadPct}%</div>
            </div>
          </div>

          {/* Battery / Fuel & Speed */}
          <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
            <div>
              <div className="flex items-center justify-between text-slate-400 mb-1 text-[11px]">
                <span className="flex items-center gap-1">
                  <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
                  Fuel / Battery Level
                </span>
                <span className="font-mono-code font-bold text-slate-200">{driver.vehicle.batteryOrFuelPct}%</span>
              </div>
              <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-850">
                <div
                  className="bg-emerald-400 h-full rounded-full"
                  style={{ width: `${driver.vehicle.batteryOrFuelPct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-slate-400 mb-1 text-[11px]">
                <span className="flex items-center gap-1">
                  <Navigation className="w-3.5 h-3.5 text-cyan-400" />
                  Current Telemetry Speed
                </span>
                <span className="font-mono-code font-bold text-cyan-300">
                  {driver.currentLocation?.currentSpeedMph || 0} MPH
                </span>
              </div>
              <div className="text-[10px] text-slate-400 font-mono-code truncate">
                Coords: {driver.currentLocation?.lat.toFixed(4)}, {driver.currentLocation?.lng.toFixed(4)}
              </div>
            </div>
          </div>
        </div>

        {/* Assigned Orders Manifest */}
        <div className="p-4 bg-[#090d16] border border-slate-800 rounded-md">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Active Manifest ({assignedOrders.length} shipments assigned)
            </h4>
          </div>

          {assignedOrders.length === 0 ? (
            <div className="text-center py-4 text-xs text-slate-400">
              No orders actively assigned to this driver.
            </div>
          ) : (
            <div className="space-y-2">
              {assignedOrders.map((ord) => (
                <div
                  key={ord.id}
                  onClick={() => {
                    setSelectedOrderId(ord.id);
                    setSelectedDriverId(null);
                    setCurrentPage('deliveries');
                  }}
                  className="flex items-center justify-between p-2.5 bg-[#0d1422] hover:bg-slate-800/80 border border-slate-800 rounded-sm text-xs transition-colors cursor-pointer"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white font-mono-code">{ord.id}</span>
                      <StatusBadge status={ord.status} size="sm" />
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5 truncate max-w-sm">
                      {ord.customerName} → {ord.destination.address}
                    </div>
                  </div>
                  <span className="text-[11px] text-cyan-400 font-semibold">Inspect →</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Emergency Contact */}
        <div className="p-3 bg-[#090d16] border border-slate-800 rounded-md text-xs flex items-center justify-between">
          <span className="text-slate-400">
            Emergency Contact: <strong className="text-white">{driver.emergencyContact.name} ({driver.emergencyContact.relation})</strong>
          </span>
          <span className="font-mono-code text-slate-300 font-bold">{driver.emergencyContact.phone}</span>
        </div>
      </div>
    </Modal>
  );
};
