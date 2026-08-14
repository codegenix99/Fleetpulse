import React from 'react';
import { DeliveryOrder, Driver, DeliveryStatus } from '../../types';
import { StatusBadge } from '../ui/StatusBadge';
import { PriorityBadge } from '../ui/PriorityBadge';
import {
  MapPin,
  Clock,
  User,
  CheckCircle2,
  ChevronRight,
  Navigation,
} from 'lucide-react';
import { GeometricBracket } from '../layout/GeometricDeco';

interface DeliveryMobileCardProps {
  orders: DeliveryOrder[];
  drivers: Driver[];
  onAssignDriver: (orderId: string, driverId: string | null) => void;
  onUpdateStatus: (orderId: string, status: DeliveryStatus, notes?: string) => void;
  onSelectOrder: (orderId: string) => void;
}

export const DeliveryMobileCard: React.FC<DeliveryMobileCardProps> = ({
  orders,
  drivers,
  onAssignDriver,
  onUpdateStatus,
  onSelectOrder,
}) => {
  return (
    <div id="mobile-delivery-cards-list" className="md:hidden space-y-3">
      {orders.map((order) => {
        const isAssigned = !!order.assignedDriverId;

        return (
          <div
            key={order.id}
            id={`mobile-delivery-card-${order.id}`}
            onClick={() => onSelectOrder(order.id)}
            className="relative bg-[#0c121e] border border-slate-800 rounded-lg p-4 shadow-md transition-colors hover:border-slate-700 cursor-pointer"
          >
            <GeometricBracket position="tl" className="absolute top-1.5 left-1.5 opacity-40" />

            {/* Top Bar: Order ID, Priority, Status */}
            <div className="flex items-start justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white font-mono-code text-sm">
                  {order.id}
                </span>
                <PriorityBadge priority={order.priority} size="sm" />
              </div>
              <StatusBadge status={order.status} size="sm" />
            </div>

            {/* Customer & Cargo */}
            <div className="mb-2.5">
              <div className="font-bold text-slate-100 text-xs truncate">
                {order.customerName}
              </div>
              <div className="text-[11px] text-slate-400 truncate mt-0.5">
                {order.packageDetails.description} ({order.packageDetails.weightLbs} lbs)
              </div>
            </div>

            {/* Route addresses */}
            <div className="space-y-1 text-xs text-slate-300 mb-3 bg-[#080c14] p-2 rounded-xs border border-slate-850">
              <div className="flex items-start gap-1.5 truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500 mt-1 shrink-0" />
                <span className="text-slate-400 truncate">{order.pickup.address}</span>
              </div>
              <div className="flex items-start gap-1.5 truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1 shrink-0" />
                <span className="font-semibold text-slate-200 truncate">{order.destination.address}</span>
              </div>
            </div>

            {/* Driver Assignment & Quick Action */}
            <div
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 pt-2 border-t border-slate-800/80"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Driver select */}
              <div className="relative flex-1">
                <select
                  value={order.assignedDriverId || ''}
                  disabled={order.status === 'delivered' || order.status === 'cancelled'}
                  onChange={(e) => onAssignDriver(order.id, e.target.value || null)}
                  className={`w-full appearance-none bg-[#090d16] border rounded-xs text-xs py-1.5 pl-2.5 pr-7 text-slate-200 outline-none ${
                    isAssigned
                      ? 'border-slate-700'
                      : 'border-amber-500/60 text-amber-300'
                  }`}
                >
                  <option value="">-- Assign Driver --</option>
                  {drivers.map((drv) => (
                    <option key={drv.id} value={drv.id} className="bg-[#0b101b]">
                      {drv.name} ({drv.status === 'active' ? 'Available' : drv.status})
                    </option>
                  ))}
                </select>
                <User className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1.5 justify-end">
                {order.status !== 'delivered' && order.status !== 'cancelled' && (
                  <button
                    type="button"
                    onClick={() => onUpdateStatus(order.id, 'delivered')}
                    className="flex-1 sm:flex-initial py-1.5 px-2.5 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 rounded-xs text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Delivered</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onSelectOrder(order.id)}
                  className="p-1.5 bg-slate-850 hover:bg-slate-800 text-slate-300 rounded-xs transition-colors cursor-pointer"
                  aria-label="Inspect details"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
