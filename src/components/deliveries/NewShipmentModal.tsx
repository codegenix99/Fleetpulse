import React, { useState } from 'react';
import { useFleet } from '../../context/FleetContext';
import { Modal } from '../ui/Modal';
import { DeliveryOrder, DeliveryPriority } from '../../types';
import {
  Package,
  MapPin,
  User,
  Clock,
  DollarSign,
  AlertCircle,
  Sparkles,
  Shield,
} from 'lucide-react';

export const NewShipmentModal: React.FC = () => {
  const {
    isNewShipmentModalOpen,
    setIsNewShipmentModalOpen,
    createOrder,
    drivers,
  } = useFleet();

  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    pickupAddress: 'Warehouse SF Depot, 200 Brannan St',
    pickupCity: 'San Francisco',
    pickupZip: '94107',
    destinationAddress: '',
    destinationCity: 'San Francisco',
    destinationZip: '94105',
    destinationContact: '',
    destinationPhone: '',
    priority: 'standard' as DeliveryPriority,
    packageDescription: '',
    weightLbs: 5,
    itemsCount: 1,
    dimensions: '12x8x6 in',
    fragile: false,
    requiresSignature: true,
    assignedDriverId: '',
    notes: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const calculateRates = () => {
    let base = 28.5;
    const weightFee = Math.max(0, (formData.weightLbs - 5) * 1.5);
    let priorityFee = 0;
    if (formData.priority === 'urgent') priorityFee = 25.0;
    if (formData.priority === 'express') priorityFee = 12.0;
    const total = base + weightFee + priorityFee;
    return { base, weightFee, priorityFee, total };
  };

  const pricing = calculateRates();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Customer name is required';
    }
    if (!formData.destinationAddress.trim()) {
      newErrors.destinationAddress = 'Destination delivery address is required';
    }
    if (!formData.packageDescription.trim()) {
      newErrors.packageDescription = 'Package cargo description is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const assignedDriver = drivers.find((d) => d.id === formData.assignedDriverId);

    const newOrder: Omit<DeliveryOrder, 'id' | 'trackingNumber'> = {
      customerName: formData.customerName.trim(),
      customerPhone: formData.customerPhone.trim() || '(415) 555-0100',
      customerEmail: formData.customerEmail.trim() || 'dispatch@client.com',
      pickup: {
        address: formData.pickupAddress.trim(),
        city: formData.pickupCity.trim(),
        postalCode: formData.pickupZip.trim(),
        contactName: 'Depot Dispatcher',
        contactPhone: '(415) 555-0100',
        lat: 37.7858,
        lng: -122.3965,
      },
      destination: {
        address: formData.destinationAddress.trim(),
        city: formData.destinationCity.trim(),
        postalCode: formData.destinationZip.trim(),
        contactName: formData.destinationContact.trim() || formData.customerName.trim(),
        contactPhone: formData.destinationPhone.trim() || formData.customerPhone.trim(),
        lat: 37.775 + (Math.random() - 0.5) * 0.04,
        lng: -122.415 + (Math.random() - 0.5) * 0.04,
      },
      status: formData.assignedDriverId ? 'en_route' : 'pending',
      priority: formData.priority,
      packageDetails: {
        weightLbs: Number(formData.weightLbs) || 5,
        dimensions: formData.dimensions,
        itemsCount: Number(formData.itemsCount) || 1,
        description: formData.packageDescription.trim(),
        fragile: formData.fragile,
        requiresSignature: formData.requiresSignature,
      },
      assignedDriverId: formData.assignedDriverId || null,
      assignedDriverName: assignedDriver?.name || null,
      timestamps: {
        created: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        estimatedDelivery: new Date(Date.now() + 45 * 60000).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
      pricing: {
        baseRate: pricing.base,
        prioritySurcharge: pricing.priorityFee,
        totalAmount: pricing.total,
      },
      currentProgressPct: formData.assignedDriverId ? 15 : 0,
      notes: formData.notes.trim() || undefined,
    };

    createOrder(newOrder);
    setIsNewShipmentModalOpen(false);
    // Reset form
    setFormData({
      customerName: '',
      customerPhone: '',
      customerEmail: '',
      pickupAddress: 'Warehouse SF Depot, 200 Brannan St',
      pickupCity: 'San Francisco',
      pickupZip: '94107',
      destinationAddress: '',
      destinationCity: 'San Francisco',
      destinationZip: '94105',
      destinationContact: '',
      destinationPhone: '',
      priority: 'standard',
      packageDescription: '',
      weightLbs: 5,
      itemsCount: 1,
      dimensions: '12x8x6 in',
      fragile: false,
      requiresSignature: true,
      assignedDriverId: '',
      notes: '',
    });
    setErrors({});
  };

  return (
    <Modal
      id="new-shipment-modal"
      isOpen={isNewShipmentModalOpen}
      onClose={() => setIsNewShipmentModalOpen(false)}
      title="Create & Assign New Delivery Shipment"
      subtitle="Input customer waypoint routing, cargo specs, and assign available fleet driver."
      maxWidth="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {/* Section 1: Customer Account */}
        <div className="p-3.5 bg-[#090d16] border border-slate-800 rounded-md space-y-3">
          <h4 className="font-bold text-slate-300 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-cyan-400" />
            <span>1. Customer & Account Details</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Customer / Company *</label>
              <input
                type="text"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                placeholder="e.g. Apex BioTech Labs"
                className={`w-full bg-[#0d1422] border rounded-sm px-3 py-2 text-white outline-none focus:border-cyan-500 ${
                  errors.customerName ? 'border-rose-500' : 'border-slate-700/80'
                }`}
              />
              {errors.customerName && (
                <span className="text-[10px] text-rose-400 mt-0.5 block">{errors.customerName}</span>
              )}
            </div>
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Contact Phone</label>
              <input
                type="tel"
                value={formData.customerPhone}
                onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                placeholder="e.g. (415) 555-0144"
                className="w-full bg-[#0d1422] border border-slate-700/80 rounded-sm px-3 py-2 text-white outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Billing Email</label>
              <input
                type="email"
                value={formData.customerEmail}
                onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                placeholder="e.g. ops@apexbio.com"
                className="w-full bg-[#0d1422] border border-slate-700/80 rounded-sm px-3 py-2 text-white outline-none focus:border-cyan-500"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Waypoint Routing */}
        <div className="p-3.5 bg-[#090d16] border border-slate-800 rounded-md space-y-3">
          <h4 className="font-bold text-slate-300 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>2. Waypoint Routing</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Pickup Address</label>
              <input
                type="text"
                value={formData.pickupAddress}
                onChange={(e) => setFormData({ ...formData, pickupAddress: e.target.value })}
                className="w-full bg-[#0d1422] border border-slate-700/80 rounded-sm px-3 py-2 text-white outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Destination Address *</label>
              <input
                type="text"
                value={formData.destinationAddress}
                onChange={(e) => setFormData({ ...formData, destinationAddress: e.target.value })}
                placeholder="e.g. 500 Howard St, Suite 400"
                className={`w-full bg-[#0d1422] border rounded-sm px-3 py-2 text-white outline-none focus:border-cyan-500 ${
                  errors.destinationAddress ? 'border-rose-500' : 'border-slate-700/80'
                }`}
              />
              {errors.destinationAddress && (
                <span className="text-[10px] text-rose-400 mt-0.5 block">{errors.destinationAddress}</span>
              )}
            </div>
          </div>
        </div>

        {/* Section 3: Package Cargo & Priority */}
        <div className="p-3.5 bg-[#090d16] border border-slate-800 rounded-md space-y-3">
          <h4 className="font-bold text-slate-300 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
            <Package className="w-3.5 h-3.5 text-cyan-400" />
            <span>3. Cargo Specifications & Priority</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Cargo Description *</label>
              <input
                type="text"
                value={formData.packageDescription}
                onChange={(e) => setFormData({ ...formData, packageDescription: e.target.value })}
                placeholder="e.g. Cold-storage lab specimens"
                className={`w-full bg-[#0d1422] border rounded-sm px-3 py-2 text-white outline-none focus:border-cyan-500 ${
                  errors.packageDescription ? 'border-rose-500' : 'border-slate-700/80'
                }`}
              />
              {errors.packageDescription && (
                <span className="text-[10px] text-rose-400 mt-0.5 block">{errors.packageDescription}</span>
              )}
            </div>
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Weight (lbs)</label>
              <input
                type="number"
                min="0.5"
                step="0.5"
                value={formData.weightLbs}
                onChange={(e) => setFormData({ ...formData, weightLbs: parseFloat(e.target.value) || 1 })}
                className="w-full bg-[#0d1422] border border-slate-700/80 rounded-sm px-3 py-2 text-white outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Dispatch Priority</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value as DeliveryPriority })}
                className="w-full bg-[#0d1422] border border-slate-700/80 rounded-sm px-3 py-2 text-white outline-none cursor-pointer"
              >
                <option value="standard">Standard Dispatch (3-4h)</option>
                <option value="express">Express Corridor (1-2h)</option>
                <option value="urgent">Urgent Priority (&lt;45m)</option>
              </select>
            </div>
          </div>

          {/* Checkboxes */}
          <div className="flex flex-wrap items-center gap-6 pt-1">
            <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fragile}
                onChange={(e) => setFormData({ ...formData, fragile: e.target.checked })}
                className="accent-cyan-500 w-4 h-4 rounded-xs"
              />
              <span>Fragile Cargo (Special Handling)</span>
            </label>
            <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.requiresSignature}
                onChange={(e) => setFormData({ ...formData, requiresSignature: e.target.checked })}
                className="accent-cyan-500 w-4 h-4 rounded-xs"
              />
              <span>Require Recipient Signature on Drop</span>
            </label>
          </div>
        </div>

        {/* Section 4: Driver Assignment & Pricing Preview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Driver select */}
          <div className="p-3.5 bg-[#090d16] border border-slate-800 rounded-md">
            <label className="block text-slate-300 font-bold uppercase text-[11px] mb-1.5">
              4. Assign Available Driver
            </label>
            <select
              value={formData.assignedDriverId}
              onChange={(e) => setFormData({ ...formData, assignedDriverId: e.target.value })}
              className="w-full bg-[#0d1422] border border-slate-700 rounded-sm px-3 py-2 text-white outline-none cursor-pointer"
            >
              <option value="">-- Auto-match / Unassigned (Queue) --</option>
              {drivers.map((drv) => (
                <option key={drv.id} value={drv.id} className="bg-[#0b101b]">
                  {drv.name} ({drv.status === 'active' ? 'Available' : drv.status}) • {drv.vehicle.model}
                </option>
              ))}
            </select>
            <p className="text-[10px] text-slate-400 mt-1.5">
              If unassigned, the shipment enters the Pending queue for intelligent auto-dispatch.
            </p>
          </div>

          {/* Pricing Preview Box */}
          <div className="p-3.5 bg-[#090d16] border border-cyan-500/30 rounded-md flex flex-col justify-between">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span>Base Rate:</span>
                <span className="font-mono-code">${pricing.base.toFixed(2)}</span>
              </div>
              {pricing.priorityFee > 0 && (
                <div className="flex items-center justify-between text-amber-400">
                  <span>Priority Surcharge:</span>
                  <span className="font-mono-code">+${pricing.priorityFee.toFixed(2)}</span>
                </div>
              )}
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <span className="font-bold text-white">Estimated Total:</span>
              <span className="text-base font-bold text-cyan-400 font-mono-code">
                ${pricing.total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Modal Buttons */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
          <button
            type="button"
            onClick={() => setIsNewShipmentModalOpen(false)}
            className="px-4 py-2 bg-slate-850 hover:bg-slate-800 text-slate-300 font-semibold rounded-sm transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-slate-950 font-bold uppercase tracking-wider rounded-sm shadow-lg shadow-cyan-950/60 border border-cyan-300/30 transition-all cursor-pointer"
          >
            Dispatch Shipment
          </button>
        </div>
      </form>
    </Modal>
  );
};
