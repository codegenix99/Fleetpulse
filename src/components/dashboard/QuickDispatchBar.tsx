import React from 'react';
import { useFleet } from '../../context/FleetContext';
import { Plus, Radio, Zap, Navigation, Send } from 'lucide-react';
import { GeometricBracket, TelemetryTicks } from '../layout/GeometricDeco';

export const QuickDispatchBar: React.FC = () => {
  const {
    setIsNewShipmentModalOpen,
    isSimulationRunning,
    toggleSimulation,
    triggerSimulationStep,
    showToast,
  } = useFleet();

  const handleBroadcast = () => {
    showToast('Fleet Broadcast Transmitted', 'All on-duty drivers notified of updated dispatch corridors.', 'success');
  };

  return (
    <div
      id="quick-dispatch-bar"
      className="relative bg-gradient-to-r from-[#0d1524] to-[#0a101d] border border-cyan-500/30 rounded-lg p-4 sm:p-5 mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg shadow-black/40"
    >
      <GeometricBracket position="tl" className="absolute top-2 left-2 opacity-80" />
      <GeometricBracket position="br" className="absolute bottom-2 right-2 opacity-80" />

      {/* Left: Dispatch Status Info */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 rounded-sm bg-cyan-950/80 border border-cyan-400/60 flex items-center justify-center text-cyan-300 shrink-0">
          <Navigation className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
              Rapid Dispatch & Route Assignment
            </h3>
            <span className="text-[10px] font-mono-code px-1.5 py-0.2 bg-cyan-950 border border-cyan-500/50 text-cyan-300 rounded-2xs">
              READY
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-0.5">
            Instant courier routing, automated cargo matching, and dynamic driver assignment.
          </p>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
        <button
          type="button"
          onClick={handleBroadcast}
          className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 rounded-md text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
        >
          <Send className="w-3.5 h-3.5 text-cyan-400" />
          <span>Broadcast Update</span>
        </button>

        <button
          type="button"
          onClick={triggerSimulationStep}
          className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 rounded-md text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
          title="Simulate 1 step of route progression"
        >
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>Sim Step</span>
        </button>

        <button
          type="button"
          onClick={() => setIsNewShipmentModalOpen(true)}
          className="w-full sm:w-auto flex items-center justify-center gap-2 py-2 px-4 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 active:scale-[0.98] text-slate-950 font-bold text-xs uppercase tracking-wider rounded-md shadow-lg shadow-cyan-950/60 border border-cyan-300/40 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Assign New Shipment</span>
        </button>
      </div>
    </div>
  );
};
