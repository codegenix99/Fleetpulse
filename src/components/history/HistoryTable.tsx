import React, { useState } from 'react';
import { HistoricalDelivery } from '../../types';
import { StatusBadge } from '../ui/StatusBadge';
import { PriorityBadge } from '../ui/PriorityBadge';
import { Pagination } from '../ui/Pagination';
import {
  FileText,
  Clock,
  User,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import { GeometricBracket } from '../layout/GeometricDeco';

interface HistoryTableProps {
  history: HistoricalDelivery[];
  onSelectRecord: (record: HistoricalDelivery) => void;
}

export const HistoryTable: React.FC<HistoryTableProps> = ({
  history,
  onSelectRecord,
}) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  const totalPages = Math.ceil(history.length / pageSize) || 1;
  const paginatedData = history.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div
      id="delivery-history-container"
      className="bg-[#0a0f19] border border-slate-800/90 rounded-lg overflow-hidden shadow-xl"
    >
      {/* Desktop & Tablet Table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-800 bg-[#070b13] text-[11px] font-bold uppercase tracking-wider text-slate-400 select-none">
              <th className="py-3 px-4 w-32">Order ID</th>
              <th className="py-3 px-4">Customer</th>
              <th className="py-3 px-4">Driver</th>
              <th className="py-3 px-4">Delivery Route & Timestamp</th>
              <th className="py-3 px-4 w-28">Duration</th>
              <th className="py-3 px-4 w-32">Status / Proof</th>
              <th className="py-3 px-4 w-24 text-right">Fee</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {paginatedData.map((rec) => (
              <tr
                key={rec.id}
                id={`history-row-${rec.id}`}
                onClick={() => onSelectRecord(rec)}
                className="hover:bg-slate-800/40 transition-colors group cursor-pointer"
              >
                {/* Order ID */}
                <td className="py-3.5 px-4 font-mono-code">
                  <div className="flex flex-col gap-1">
                    <span className="font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {rec.orderId}
                    </span>
                    <PriorityBadge priority={rec.priority} size="sm" />
                  </div>
                </td>

                {/* Customer */}
                <td className="py-3.5 px-4">
                  <div className="font-bold text-slate-100 truncate max-w-[180px]">
                    {rec.customerName}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5 truncate max-w-[180px]">
                    Log ID: {rec.id}
                  </div>
                </td>

                {/* Driver */}
                <td className="py-3.5 px-4">
                  <div className="font-semibold text-slate-200">
                    {rec.driverName}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono-code">
                    {rec.driverId}
                  </div>
                </td>

                {/* Route & Timestamps */}
                <td className="py-3.5 px-4">
                  <div className="space-y-0.5 text-[11px] text-slate-300">
                    <div className="flex items-center gap-1 truncate max-w-[220px]">
                      <span className="text-slate-400">To:</span>{' '}
                      <span className="truncate">{rec.deliveryAddress}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono-code">
                      Delivered: {rec.deliveryTime}
                    </div>
                  </div>
                </td>

                {/* Duration */}
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-1 text-slate-300 font-mono-code font-semibold">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{rec.durationMinutes} mins</span>
                  </div>
                </td>

                {/* Status & Proof */}
                <td className="py-3.5 px-4">
                  <div className="space-y-1">
                    <StatusBadge status={rec.status} size="sm" />
                    {rec.proofOfDelivery.recipientSignature && (
                      <div className="text-[10px] text-emerald-400 flex items-center gap-1 font-semibold">
                        <ShieldCheck className="w-3 h-3" />
                        <span>Signed by {rec.proofOfDelivery.recipientSignature}</span>
                      </div>
                    )}
                  </div>
                </td>

                {/* Payout */}
                <td className="py-3.5 px-4 text-right">
                  <span className="font-bold text-white font-mono-code text-xs">
                    ${rec.payoutAmount.toFixed(2)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Rows */}
      <div className="sm:hidden divide-y divide-slate-800">
        {paginatedData.map((rec) => (
          <div
            key={rec.id}
            onClick={() => onSelectRecord(rec)}
            className="p-4 space-y-2 hover:bg-slate-800/40 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white font-mono-code">{rec.orderId}</span>
                <PriorityBadge priority={rec.priority} size="sm" />
              </div>
              <span className="font-bold text-cyan-400 font-mono-code">${rec.payoutAmount.toFixed(2)}</span>
            </div>
            <div className="text-xs font-semibold text-slate-200">{rec.customerName}</div>
            <div className="text-xs text-slate-400">Driver: {rec.driverName} • {rec.durationMinutes} mins</div>
            <div className="text-[11px] text-slate-400 truncate">{rec.deliveryAddress}</div>
            <div className="flex items-center justify-between pt-1 border-t border-slate-850">
              <StatusBadge status={rec.status} size="sm" />
              <span className="text-[10px] text-slate-400 font-mono-code">{rec.deliveryTime}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Bar */}
      <Pagination
        id="history-table-pagination"
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={history.length}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={(sz) => {
          setPageSize(sz);
          setCurrentPage(1);
        }}
      />
    </div>
  );
};
