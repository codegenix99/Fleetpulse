import React from 'react';
import { useFleet } from '../../context/FleetContext';
import { Drawer } from '../ui/Drawer';
import { StatusBadge } from '../ui/StatusBadge';
import { PriorityBadge } from '../ui/PriorityBadge';
import {
  MapPin,
  Clock,
  User,
  Phone,
  Mail,
  Box,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FileText,
  Navigation,
  DollarSign,
} from 'lucide-react';
import { GeometricBracket, RouteMotif } from '../layout/GeometricDeco';

export const OrderDetailDrawer: React.FC = () => {
  const {
    selectedOrderId,
    setSelectedOrderId,
    orders,
    drivers,
    assignDriver,
    updateOrderStatus,
    setSelectedDriverId,
    setCurrentPage,
  } = useFleet();

  const order = orders.find((o) => o.id === selectedOrderId);
  const assignedDriver = drivers.find((d) => d.id === order?.assignedDriverId);

  if (!order) return null;

  return (
    <Drawer
      id="order-detail-drawer"
      isOpen={!!selectedOrderId}
      onClose={() => setSelectedOrderId(null)}
      title={`Order Inspection: ${order.id}`}
      subtitle={`Tracking ID: ${order.trackingNumber}`}
      width="lg"
    >
      <div className="space-y-6">
        {/* Top Status & Priority Strip */}
        <div className="flex items-center justify-between gap-3 p-3.5 bg-[#090d16] border border-slate-800 rounded-md">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-semibold uppercase">Status:</span>
            <StatusBadge status={order.status} size="md" />
          </div>
          <PriorityBadge priority={order.priority} size="md" />
        </div>

        {/* Route Progression Progress Bar */}
        {order.status === 'en_route' && (
          <div className="p-3 bg-cyan-950/30 border border-cyan-500/30 rounded-md">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-cyan-300 flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 animate-pulse" />
                Transit Route Progression
              </span>
              <span className="font-mono-code font-bold text-cyan-400">
                {order.currentProgressPct || 45}%
              </span>
            </div>
            <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-850">
              <div
                className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${order.currentProgressPct || 45}%` }}
              />
            </div>
          </div>
        )}

        {/* Route Stops / Waypoints */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            Dispatch Waypoint Routing
          </h3>
          <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-700">
            {/* Pickup */}
            <div className="relative">
              <span className="absolute -left-6 top-0.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-slate-400 flex items-center justify-center" />
              <div className="p-3 bg-[#090d16] border border-slate-800 rounded-md">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-slate-300">ORIGIN PICKUP</span>
                  <span className="text-[10px] text-slate-400 font-mono-code">{order.timestamps.created}</span>
                </div>
                <div className="text-xs font-semibold text-white">{order.pickup.address}</div>
                <div className="text-[11px] text-slate-400">{order.pickup.city}, {order.pickup.postalCode}</div>
                {order.pickup.contactName && (
                  <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                    <User className="w-3 h-3 text-slate-400" />
                    Contact: {order.pickup.contactName} ({order.pickup.contactPhone})
                  </div>
                )}
              </div>
            </div>

            {/* Destination */}
            <div className="relative">
              <span className="absolute -left-6 top-0.5 w-4 h-4 rounded-full bg-cyan-950 border-2 border-cyan-400 flex items-center justify-center" />
              <div className="p-3 bg-[#090d16] border border-cyan-500/30 rounded-md">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-cyan-300">FINAL DESTINATION</span>
                  <span className="text-[10px] text-cyan-400 font-mono-code">Est: {order.timestamps.estimatedDelivery}</span>
                </div>
                <div className="text-xs font-semibold text-white">{order.destination.address}</div>
                <div className="text-[11px] text-slate-400">{order.destination.city}, {order.destination.postalCode}</div>
                {order.destination.contactName && (
                  <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                    <User className="w-3 h-3 text-slate-400" />
                    Recipient: {order.destination.contactName} ({order.destination.contactPhone})
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Assigned Driver Panel */}
        <div className="p-4 bg-[#090d16] border border-slate-800 rounded-md">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Assigned Driver
            </h3>
            {assignedDriver && (
              <button
                type="button"
                onClick={() => {
                  setSelectedDriverId(assignedDriver.id);
                  setCurrentPage('drivers');
                  setSelectedOrderId(null);
                }}
                className="text-[11px] text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer"
              >
                View Driver Profile →
              </button>
            )}
          </div>

          {assignedDriver ? (
            <div className="flex items-center gap-3">
              <img
                src={assignedDriver.avatarUrl}
                alt={assignedDriver.name}
                className="w-10 h-10 rounded-full object-cover border border-slate-700"
              />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <span>{assignedDriver.name}</span>
                  <StatusBadge status={assignedDriver.status} size="sm" />
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  {assignedDriver.vehicle.model} ({assignedDriver.vehicle.licensePlate})
                </div>
                <div className="text-[11px] text-slate-400">
                  {assignedDriver.phone} • {assignedDriver.onTimeRatePct}% On-Time
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-3">
              <p className="text-xs text-amber-300 font-semibold mb-2">
                No driver currently assigned to this shipment.
              </p>
            </div>
          )}

          {/* Quick Reassign Driver dropdown */}
          <div className="mt-3 pt-3 border-t border-slate-800/80">
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">
              Reassign Driver:
            </label>
            <select
              value={order.assignedDriverId || ''}
              onChange={(e) => assignDriver(order.id, e.target.value || null)}
              className="w-full bg-[#0d1422] border border-slate-700 rounded-sm text-xs py-1.5 px-2.5 text-slate-200 outline-none cursor-pointer"
            >
              <option value="">-- Unassigned --</option>
              {drivers.map((drv) => (
                <option key={drv.id} value={drv.id} className="bg-[#0b101b]">
                  {drv.name} ({drv.status.replace('_', ' ')}) - {drv.vehicle.type}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Cargo & Package Specifications */}
        <div className="p-4 bg-[#090d16] border border-slate-800 rounded-md space-y-2 text-xs">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Cargo & Package Specifications
          </h3>
          <div className="grid grid-cols-2 gap-2 text-slate-300">
            <div>
              <span className="text-slate-400">Description:</span>{' '}
              <strong className="text-white font-medium">{order.packageDetails.description}</strong>
            </div>
            <div>
              <span className="text-slate-400">Weight:</span>{' '}
              <strong className="text-white font-mono-code font-bold">{order.packageDetails.weightLbs} lbs</strong>
            </div>
            <div>
              <span className="text-slate-400">Items:</span>{' '}
              <strong className="text-white font-mono-code font-bold">{order.packageDetails.itemsCount} units</strong>
            </div>
            <div>
              <span className="text-slate-400">Dimensions:</span>{' '}
              <strong className="text-white">{order.packageDetails.dimensions}</strong>
            </div>
            <div>
              <span className="text-slate-400">Fragile:</span>{' '}
              <strong className={order.packageDetails.fragile ? 'text-amber-400 font-bold' : 'text-slate-400'}>
                {order.packageDetails.fragile ? 'YES (Handle with care)' : 'No'}
              </strong>
            </div>
            <div>
              <span className="text-slate-400">Signature:</span>{' '}
              <strong className={order.packageDetails.requiresSignature ? 'text-cyan-400 font-bold' : 'text-slate-400'}>
                {order.packageDetails.requiresSignature ? 'Required on drop' : 'Standard'}
              </strong>
            </div>
          </div>
        </div>

        {/* Pricing & Billing */}
        <div className="p-4 bg-[#090d16] border border-slate-800 rounded-md text-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400">Base Dispatch Tariff:</span>
            <span className="font-mono-code text-slate-200">${order.pricing.baseRate.toFixed(2)}</span>
          </div>
          {order.pricing.prioritySurcharge > 0 && (
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-400">Priority Surcharge:</span>
              <span className="font-mono-code text-amber-400">+${order.pricing.prioritySurcharge.toFixed(2)}</span>
            </div>
          )}
          <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-sm font-bold">
            <span className="text-white">Total Delivery Fee:</span>
            <span className="font-mono-code text-cyan-400">${order.pricing.totalAmount.toFixed(2)}</span>
          </div>
        </div>

        {/* Operational Notes */}
        {order.notes && (
          <div className="p-3 bg-[#0d1422] border border-slate-800 rounded-md text-xs">
            <span className="font-bold text-slate-400 block mb-1">Dispatcher Special Instructions:</span>
            <p className="text-slate-300 leading-relaxed">{order.notes}</p>
          </div>
        )}

        {/* Status Modification Controls */}
        <div className="pt-2 space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Dispatcher Quick Actions
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => updateOrderStatus(order.id, 'en_route')}
              className="py-2 px-3 bg-cyan-950/70 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-300 text-xs font-bold rounded-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Mark En Route</span>
            </button>
            <button
              type="button"
              onClick={() => updateOrderStatus(order.id, 'delivered')}
              className="py-2 px-3 bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-500/50 text-emerald-300 text-xs font-bold rounded-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Mark Delivered</span>
            </button>
            <button
              type="button"
              onClick={() => updateOrderStatus(order.id, 'delayed', 'Traffic delay reported by courier')}
              className="py-2 px-3 bg-rose-950/70 hover:bg-rose-900 border border-rose-500/50 text-rose-300 text-xs font-bold rounded-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Flag Delayed</span>
            </button>
            <button
              type="button"
              onClick={() => updateOrderStatus(order.id, 'cancelled')}
              className="py-2 px-3 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold rounded-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>Cancel Order</span>
            </button>
          </div>
        </div>
      </div>
    </Drawer>
  );
};
