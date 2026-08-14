import React from 'react';
import { HistoricalDelivery } from '../../types';
import { Modal } from '../ui/Modal';
import { StatusBadge } from '../ui/StatusBadge';
import { PriorityBadge } from '../ui/PriorityBadge';
import {
  FileText,
  Clock,
  User,
  CheckCircle2,
  ShieldCheck,
  MapPin,
  Camera,
  Signature,
  DollarSign,
  Download,
} from 'lucide-react';
import { GeometricBracket } from '../layout/GeometricDeco';

interface HistoryDetailModalProps {
  record: HistoricalDelivery | null;
  onClose: () => void;
}

export const HistoryDetailModal: React.FC<HistoryDetailModalProps> = ({
  record,
  onClose,
}) => {
  if (!record) return null;

  return (
    <Modal
      id="history-detail-modal"
      isOpen={!!record}
      onClose={onClose}
      title={`Delivery Log & Archival Record: ${record.orderId}`}
      subtitle={`Archive Index #${record.id} • Completed on ${record.deliveryDate}`}
      maxWidth="lg"
    >
      <div className="space-y-4 text-xs">
        {/* Status Strip */}
        <div className="flex items-center justify-between p-3.5 bg-[#090d16] border border-slate-800 rounded-md">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-semibold uppercase text-[11px]">Final Status:</span>
            <StatusBadge status={record.status} size="md" />
          </div>
          <div className="flex items-center gap-2">
            <PriorityBadge priority={record.priority} size="sm" />
            <span className="text-emerald-400 font-mono-code font-bold text-sm">
              ${record.payoutAmount.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Customer & Driver Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 bg-[#090d16] border border-slate-800 rounded-md">
            <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">
              Customer Account
            </span>
            <div className="text-sm font-bold text-white">{record.customerName}</div>
            <div className="text-slate-400 mt-1">Package: {record.packageDescription}</div>
          </div>

          <div className="p-3 bg-[#090d16] border border-slate-800 rounded-md">
            <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">
              Fulfillment Driver
            </span>
            <div className="text-sm font-bold text-white">{record.driverName}</div>
            <div className="text-slate-400 mt-1 font-mono-code">ID: {record.driverId}</div>
          </div>
        </div>

        {/* Route Details */}
        <div className="p-3.5 bg-[#090d16] border border-slate-800 rounded-md space-y-2.5">
          <span className="text-[10px] text-slate-400 uppercase font-bold block">
            Waypoint Logs
          </span>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-slate-500 mt-1 shrink-0" />
              <div>
                <div className="text-slate-400 text-[11px]">Pickup Location ({record.pickupTime})</div>
                <div className="text-slate-200 font-medium">{record.pickupAddress}</div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 mt-1 shrink-0" />
              <div>
                <div className="text-cyan-400 text-[11px]">Delivered Destination ({record.deliveryTime})</div>
                <div className="text-white font-medium">{record.deliveryAddress}</div>
              </div>
            </div>
          </div>
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-slate-400 text-[11px]">
            <span>Transit Duration:</span>
            <strong className="text-white font-mono-code">{record.durationMinutes} Minutes total</strong>
          </div>
        </div>

        {/* Proof of Delivery (POD) Details */}
        <div className="p-3.5 bg-[#090d16] border border-slate-800 rounded-md space-y-2">
          <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs">
            <ShieldCheck className="w-4 h-4" />
            <span>Digital Proof of Delivery Verified</span>
          </div>

          <div className="p-2.5 bg-[#0d1422] border border-slate-850 rounded-sm space-y-1 text-slate-300">
            {record.proofOfDelivery.recipientSignature && (
              <div>
                <span className="text-slate-400">Recipient Signature:</span>{' '}
                <strong className="text-white font-mono-code">{record.proofOfDelivery.recipientSignature}</strong>
              </div>
            )}
            {record.proofOfDelivery.notes && (
              <div>
                <span className="text-slate-400">Courier Note:</span>{' '}
                <span>{record.proofOfDelivery.notes}</span>
              </div>
            )}
          </div>
        </div>

        {/* Modal footer */}
        <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-850 hover:bg-slate-800 text-slate-200 font-semibold rounded-sm transition-colors cursor-pointer"
          >
            Close Receipt
          </button>
        </div>
      </div>
    </Modal>
  );
};
