import React, { useEffect } from 'react';
import { FleetProvider, useFleet } from './context/FleetContext';
import { Sidebar } from './components/layout/Sidebar';
import { TopHeader } from './components/layout/TopHeader';
import { MobileNav } from './components/layout/MobileNav';
import { ToastContainer } from './components/ui/Toast';
import { NewShipmentModal } from './components/deliveries/NewShipmentModal';
import { GlobalSearchModal } from './components/search/GlobalSearchModal';

import { Dashboard } from './pages/Dashboard';
import { Deliveries } from './pages/Deliveries';
import { Drivers } from './pages/Drivers';
import { DeliveryHistory } from './pages/DeliveryHistory';

const MainLayout: React.FC = () => {
  const { currentPage, setCurrentPage, setIsNewShipmentModalOpen, isSidebarCollapsed } = useFleet();

  // Global keyboard shortcuts (1: Overview, 2: Dispatch, 3: Drivers, 4: History, N: New Shipment)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input or textarea
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.tagName === 'SELECT'
      ) {
        return;
      }

      if (e.key === '1') {
        setCurrentPage('dashboard');
      } else if (e.key === '2') {
        setCurrentPage('deliveries');
      } else if (e.key === '3') {
        setCurrentPage('drivers');
      } else if (e.key === '4') {
        setCurrentPage('history');
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setIsNewShipmentModalOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setCurrentPage, setIsNewShipmentModalOpen]);

  const renderActivePage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'deliveries':
        return <Deliveries />;
      case 'drivers':
        return <Drivers />;
      case 'history':
        return <DeliveryHistory />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col antialiased selection:bg-cyan-500 selection:text-slate-950">
      {/* Desktop Sidebar Navigation */}
      <Sidebar />

      {/* Main Workspace Container (Pushes right for desktop sidebar) */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          isSidebarCollapsed ? 'lg:pl-16' : 'lg:pl-64'
        }`}
      >
        {/* Top Operational Header */}
        <TopHeader />

        {/* Dynamic Page Stage */}
        <main
          id="main-content-viewport"
          className="flex-1 px-3.5 sm:px-6 lg:px-8 py-5 pb-24 lg:pb-8 max-w-[1600px] w-full mx-auto"
        >
          {renderActivePage()}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <MobileNav />

      {/* Global New Shipment Modal */}
      <NewShipmentModal />

      {/* Global Search Dialog Modal */}
      <GlobalSearchModal />

      {/* Global Toast Notification System */}
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <FleetProvider>
      <MainLayout />
    </FleetProvider>
  );
}
