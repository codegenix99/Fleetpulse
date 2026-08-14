import React from 'react';
import { useFleet } from '../../context/FleetContext';
import { ActivePage } from '../../types';
import {
  LayoutDashboard,
  Truck,
  Users,
  History,
} from 'lucide-react';

export const MobileNav: React.FC = () => {
  const { currentPage, setCurrentPage, orders, drivers } = useFleet();

  const activeOrdersCount = orders.filter(
    (o) => o.status === 'en_route' || o.status === 'pending' || o.status === 'delayed'
  ).length;
  const onDutyDriversCount = drivers.filter(
    (d) => d.status === 'active' || d.status === 'on_route'
  ).length;

  const tabs: { id: ActivePage; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    {
      id: 'dashboard',
      label: 'Overview',
      icon: LayoutDashboard,
    },
    {
      id: 'deliveries',
      label: 'Dispatch',
      icon: Truck,
      badge: activeOrdersCount,
    },
    {
      id: 'drivers',
      label: 'Drivers',
      icon: Users,
      badge: onDutyDriversCount,
    },
    {
      id: 'history',
      label: 'History',
      icon: History,
    },
  ];

  return (
    <nav
      id="mobile-bottom-nav"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#090d16]/95 backdrop-blur-md border-t border-slate-800/90 px-2 py-1.5 flex items-center justify-around select-none"
    >
      {tabs.map((tab) => {
        const isActive = currentPage === tab.id;
        const Icon = tab.icon;

        return (
          <button
            key={tab.id}
            id={`mobile-tab-${tab.id}`}
            type="button"
            onClick={() => setCurrentPage(tab.id)}
            className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-md text-[10px] font-semibold transition-all cursor-pointer min-w-[64px] ${
              isActive
                ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className="relative">
              <Icon className="w-4 h-4 mb-0.5" />
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="absolute -top-1.5 -right-2.5 min-w-[14px] h-[14px] px-1 rounded-full bg-cyan-500 text-slate-950 font-mono text-[9px] font-black flex items-center justify-center">
                  {tab.badge}
                </span>
              )}
            </div>
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
