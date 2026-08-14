import React from 'react';
import { useFleet } from '../../context/FleetContext';
import { StatCard } from '../ui/StatCard';
import { Truck, Users, AlertTriangle, DollarSign } from 'lucide-react';

export const KPIOverview: React.FC = () => {
  const { kpis, setCurrentPage } = useFleet();

  return (
    <div id="kpi-overview-grid" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 mb-6">
      {/* 1. Active Deliveries */}
      <StatCard
        id="kpi-active-deliveries"
        label="Active Deliveries"
        value={kpis.activeDeliveries}
        subValue="in pipeline"
        delta={{
          value: kpis.activeDeliveriesDeltaPct,
          periodText: 'vs yesterday',
          isGoodWhenPositive: true,
        }}
        icon={Truck}
        accentColor="cyan"
        statusIndicator={
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" title="Live streaming" />
        }
        onClick={() => setCurrentPage('deliveries')}
      />

      {/* 2. On-Duty / Available Drivers */}
      <StatCard
        id="kpi-on-duty-drivers"
        label="On-Duty / Available Drivers"
        value={`${kpis.onDutyDrivers} / ${kpis.totalDrivers}`}
        subValue={`(${kpis.availableDrivers} unassigned)`}
        delta={{
          value: Math.round((kpis.onDutyDrivers / kpis.totalDrivers) * 100),
          periodText: '% fleet deployed',
          isGoodWhenPositive: true,
        }}
        icon={Users}
        accentColor="emerald"
        statusIndicator={
          <span className="w-2 h-2 rounded-full bg-emerald-400" title="Active fleet capacity" />
        }
        onClick={() => setCurrentPage('drivers')}
      />

      {/* 3. Delayed Shipments */}
      <StatCard
        id="kpi-delayed-shipments"
        label="Delayed Shipments"
        value={kpis.delayedShipments}
        subValue="requiring attention"
        delta={{
          value: kpis.delayedShipmentsDeltaPct,
          periodText: 'vs last shift',
          isGoodWhenPositive: false,
        }}
        icon={AlertTriangle}
        accentColor={kpis.delayedShipments > 0 ? 'rose' : 'slate'}
        statusIndicator={
          kpis.delayedShipments > 0 ? (
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" title="Urgent delay" />
          ) : (
            <span className="w-2 h-2 rounded-full bg-slate-600" />
          )
        }
        onClick={() => setCurrentPage('deliveries')}
      />

      {/* 4. Daily Revenue */}
      <StatCard
        id="kpi-daily-revenue"
        label="Daily Revenue"
        value={`$${kpis.dailyRevenue.toLocaleString()}`}
        subValue="projected $14.2k"
        delta={{
          value: kpis.dailyRevenueDeltaPct,
          periodText: 'above target',
          isGoodWhenPositive: true,
        }}
        icon={DollarSign}
        accentColor="emerald"
        statusIndicator={
          <span className="text-[10px] font-mono-code text-emerald-400 font-bold">
            +{kpis.onTimeRateOverall}% OTP
          </span>
        }
        onClick={() => setCurrentPage('history')}
      />
    </div>
  );
};
