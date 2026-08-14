import React from 'react';
import { DeliveryOrder, Driver, DeliveryStatus } from '../../types';
import { StatusBadge } from '../ui/StatusBadge';
import { PriorityBadge } from '../ui/PriorityBadge';
import {
  User,
  MapPin,
  Clock,
  ChevronRight,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  MoreVertical,
  Navigation,
} from 'lucide-react';
import { GeometricBracket } from '../layout/GeometricDeco';

interface DeliveryTableProps {
  orders: DeliveryOrder[];
  drivers: Driver[];
  onAssignDriver: (orderId: string, driverId: string | null) => void;
  onUpdateStatus: (orderId: string, status: DeliveryStatus, notes?: string) => void;
  onSelectOrder: (orderId: string) => void;
}

export const DeliveryTable: React.FC<DeliveryTableProps> = ({
  orders,
  drivers,
  onAssignDriver,
  onUpdateStatus,
  onSelectOrder,
}) => {
  return (
    <div
      id="desktop-deliveries-table-container"
      className="hidden md:block bg-[#0a0f19] border border-slate-800/90 rounded-lg overflow-hidden shadow-xl"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          {/* Table Header */}
          <thead>
            <tr className="border-b border-slate-800 bg-[#070b13] text-[11px] font-bold uppercase tracking-wider text-slate-400 select-none">
              <th className="py-3 px-4 w-32">Order ID / Priority</th>
              <th className="py-3 px-4 min-w-[180px]">Customer / Cargo</th>
              <th className="py-3 px-4 min-w-[220px]">Route (Pickup → Destination)</th>
              <th className="py-3 px-4 w-36">Status</th>
              <th className="py-3 px-4 w-52">Assigned Driver</th>
              <th className="py-3 px-4 w-28">Est. Delivery</th>
              <th className="py-3 px-4 w-24 text-right">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-slate-800/60">
            {orders.map((order) => {
              const isAssigned = !!order.assignedDriverId;
              const assignedDriver = drivers.find((d) => d.id === order.assignedDriverId);

              return (
                <tr
                  key={order.id}
                  id={`delivery-row-${order.id}`}
                  className="hover:bg-slate-800/40 transition-colors group cursor-pointer"
                  onClick={() => onSelectOrder(order.id)}
                >
                  {/* Order ID & Priority */}
                  <td className="py-3.5 px-4 font-mono-code">
                    <div className="flex flex-col gap-1">
                      <span className="font-bold text-white tracking-wide group-hover:text-cyan-300 transition-colors">
                        {order.id}
                      </span>
                      <PriorityBadge priority={order.priority} size="sm" />
                    </div>
                  </td>

                  {/* Customer & Cargo */}
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-100 truncate max-w-[190px]">
                      {order.customerName}
                    </div>
                    <div className="text-[11px] text-slate-400 truncate max-w-[190px] mt-0.5">
                      {order.packageDetails.description} ({order.packageDetails.weightLbs} lbs)
                    </div>
                  </td>

                  {/* Route */}
                  <td className="py-3.5 px-4">
                    <div className="flex flex-col gap-1 text-[11px] text-slate-300">
                      <div className="flex items-center gap-1.5 truncate max-w-[230px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-500 shrink-0" />
                        <span className="text-slate-400 truncate">{order.pickup.address}</span>
                      </div>
                      <div className="flex items-center gap-1.5 truncate max-w-[230px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                        <span className="font-semibold text-slate-200 truncate">{order.destination.address}</span>
                      </div>
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="py-3.5 px-4">
                    <StatusBadge status={order.status} size="sm" />
                  </td>

                  {/* In-Table Driver Assignment Dropdown */}
                  <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                    <div className="relative">
                      <select
                        id={`driver-select-${order.id}`}
                        value={order.assignedDriverId || ''}
                        disabled={order.status === 'delivered' || order.status === 'cancelled'}
                        onChange={(e) => onAssignDriver(order.id, e.target.value || null)}
                        className={`w-full appearance-none bg-[#0d1422] border rounded-sm text-xs py-1.5 pl-2.5 pr-7 transition-colors cursor-pointer outline-none ${
                          isAssigned
                            ? 'border-slate-700 text-slate-200 hover:border-cyan-500/60'
                            : 'border-amber-500/50 text-amber-300 bg-amber-950/20'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        <option value="" className="bg-[#0b101b] text-slate-400">
                          -- Unassigned (Select Driver) --
                        </option>
                        {drivers.map((drv) => {
                          const isCurrent = drv.id === order.assignedDriverId;
                          const isAvailable = drv.status === 'active' || isCurrent;
                          return (
                            <option
                              key={drv.id}
                              value={drv.id}
                              className="bg-[#0b101b] text-slate-200"
                            >
                              {drv.name} ({drv.status === 'active' ? 'Available' : drv.status.replace('_', ' ')}) - {drv.assignedOrdersCount} active
                            </option>
                          );
                        })}
                      </select>
                      <User className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                    </div>
                  </td>

                  {/* Est. Delivery */}
                  <td className="py-3.5 px-4 text-[11px] font-mono-code text-slate-300">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{order.timestamps.estimatedDelivery}</span>
                    </div>
                    {order.status === 'delayed' && (
                      <span className="text-[10px] text-rose-400 font-sans font-semibold">
                        +20m delay
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1">
                      {order.status !== 'delivered' && order.status !== 'cancelled' && (
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(order.id, 'delivered')}
                          className="p-1.5 bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 rounded-sm transition-colors cursor-pointer"
                          title="Mark as Delivered"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onSelectOrder(order.id)}
                        className="p-1.5 text-slate-400 hover:text-cyan-300 hover:bg-slate-800 rounded-sm transition-colors cursor-pointer"
                        title="View Full Order Details"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
