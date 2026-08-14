import React, { useState } from 'react';
import { useFleet } from '../../context/FleetContext';
import { Modal } from '../ui/Modal';
import { Driver, VehicleType, DriverStatus } from '../../types';
import { User, Phone, Mail, Truck, Shield, AlertCircle } from 'lucide-react';

interface AddDriverModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddDriverModal: React.FC<AddDriverModalProps> = ({ isOpen, onClose }) => {
  const { addDriver } = useFleet();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    vehicleType: 'sprinter_van' as VehicleType,
    vehicleModel: '',
    licensePlate: '',
    capacityLbs: 3500,
    emergencyName: '',
    emergencyRelation: 'Spouse',
    emergencyPhone: '',
  });

  const [error, setError] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError('Driver full name is required.');
      return;
    }
    if (!formData.phone.trim()) {
      setError('Valid contact phone is required.');
      return;
    }
    if (!formData.licensePlate.trim()) {
      setError('Vehicle license plate is required.');
      return;
    }

    const randomAvatars = [
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=120&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=120&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80',
    ];

    const newDriver: Omit<Driver, 'id'> = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim() || `${formData.name.toLowerCase().replace(/\s+/g, '.')}@fleetpulse.io`,
      avatarUrl: randomAvatars[Math.floor(Math.random() * randomAvatars.length)],
      status: 'active',
      vehicle: {
        id: `VEH-${Math.floor(100 + Math.random() * 900)}`,
        type: formData.vehicleType,
        model: formData.vehicleModel.trim() || '2024 Ford Transit High Roof',
        licensePlate: formData.licensePlate.trim().toUpperCase(),
        capacityLbs: Number(formData.capacityLbs) || 3500,
        currentLoadPct: 0,
        batteryOrFuelPct: 100,
      },
      currentLocation: {
        lat: 37.7749,
        lng: -122.4194,
        currentSpeedMph: 0,
        headingDeg: 0,
      },
      assignedOrdersCount: 0,
      totalDeliveriesCompleted: 0,
      onTimeRatePct: 100.0,
      rating: 5.0,
      shiftHours: {
        start: '07:00 AM',
        scheduledEnd: '03:30 PM',
        hoursLoggedToday: 0,
      },
      emergencyContact: {
        name: formData.emergencyName || 'Fleet Dispatch Liaison',
        relation: formData.emergencyRelation || 'Contact',
        phone: formData.emergencyPhone || formData.phone,
      },
    };

    addDriver(newDriver);
    onClose();
  };

  return (
    <Modal
      id="add-driver-modal"
      isOpen={isOpen}
      onClose={onClose}
      title="Onboard New Fleet Driver"
      subtitle="Register driver credentials and assign vehicle hardware unit."
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {error && (
          <div className="p-3 bg-rose-950/60 border border-rose-500/50 rounded-sm text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Section 1: Personal Info */}
        <div className="space-y-3 p-3.5 bg-[#090d16] border border-slate-800 rounded-md">
          <h4 className="font-bold text-slate-300 uppercase tracking-wider text-[11px]">
            1. Driver Identity & Contact
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Full Legal Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Gabriel Reyes"
                className="w-full bg-[#0d1422] border border-slate-700/80 rounded-sm px-3 py-2 text-white outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Mobile Phone *</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. (415) 555-0199"
                className="w-full bg-[#0d1422] border border-slate-700/80 rounded-sm px-3 py-2 text-white outline-none focus:border-cyan-500"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Vehicle Hardware */}
        <div className="space-y-3 p-3.5 bg-[#090d16] border border-slate-800 rounded-md">
          <h4 className="font-bold text-slate-300 uppercase tracking-wider text-[11px]">
            2. Assigned Vehicle Asset
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Vehicle Type</label>
              <select
                value={formData.vehicleType}
                onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value as VehicleType })}
                className="w-full bg-[#0d1422] border border-slate-700/80 rounded-sm px-3 py-2 text-white outline-none cursor-pointer"
              >
                <option value="electric_ev">Electric EV Van (Zevo / Rivian)</option>
                <option value="sprinter_van">Sprinter Cargo Van (Mercedes / Ram)</option>
                <option value="box_truck">Medium Box Truck (Freightliner / Isuzu)</option>
                <option value="cargo_van">Cargo Van High Roof (Transit 350)</option>
                <option value="courier_bike">Heavy Cargo E-Bike (Tern GSD)</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-400 font-semibold mb-1">License Plate *</label>
              <input
                type="text"
                required
                value={formData.licensePlate}
                onChange={(e) => setFormData({ ...formData, licensePlate: e.target.value })}
                placeholder="e.g. FLT-9481"
                className="w-full bg-[#0d1422] border border-slate-700/80 rounded-sm px-3 py-2 text-white font-mono-code uppercase outline-none focus:border-cyan-500"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-slate-400 font-semibold mb-1">Vehicle Model & Make</label>
              <input
                type="text"
                value={formData.vehicleModel}
                onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                placeholder="e.g. 2025 BrightDrop Zevo 600 EV"
                className="w-full bg-[#0d1422] border border-slate-700/80 rounded-sm px-3 py-2 text-white outline-none focus:border-cyan-500"
              />
            </div>
          </div>
        </div>

        {/* Modal Buttons */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-850 hover:bg-slate-800 text-slate-300 font-semibold rounded-sm transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold uppercase tracking-wider rounded-sm shadow-md transition-colors cursor-pointer"
          >
            Register Driver
          </button>
        </div>
      </form>
    </Modal>
  );
};
