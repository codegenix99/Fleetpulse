import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  DeliveryOrder,
  Driver,
  HistoricalDelivery,
  OperationalKPIs,
  DeliveryStatus,
  DriverStatus,
  DispatchAlert,
  ActivePage,
} from '../types';
import {
  INITIAL_DRIVERS,
  INITIAL_ORDERS,
  INITIAL_HISTORY,
  INITIAL_ALERTS,
} from '../data/mockData';

interface ToastItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
}

interface FleetContextType {
  currentPage: ActivePage;
  setCurrentPage: (page: ActivePage) => void;
  orders: DeliveryOrder[];
  drivers: Driver[];
  history: HistoricalDelivery[];
  alerts: DispatchAlert[];
  kpis: OperationalKPIs;
  
  // Search & Navigation States
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  
  // Selection States for Drawers/Modals
  selectedOrderId: string | null;
  setSelectedOrderId: (id: string | null) => void;
  selectedDriverId: string | null;
  setSelectedDriverId: (id: string | null) => void;
  isNewShipmentModalOpen: boolean;
  setIsNewShipmentModalOpen: (open: boolean) => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;
  
  // Actions
  assignDriver: (orderId: string, driverId: string | null) => void;
  updateOrderStatus: (orderId: string, status: DeliveryStatus, notes?: string) => void;
  addOrder: (order: Omit<DeliveryOrder, 'id' | 'trackingNumber'>) => void;
  createOrder: (order: Omit<DeliveryOrder, 'id' | 'trackingNumber'>) => void;
  addDriver: (driver: Omit<Driver, 'id'>) => void;
  updateDriverStatus: (driverId: string, status: DriverStatus) => void;
  dismissAlert: (alertId: string) => void;
  clearAllAlerts: () => void;
  
  // Simulation Controls
  isSimulationRunning: boolean;
  toggleSimulation: () => void;
  triggerSimulationStep: () => void;
  
  // Toasts
  toasts: ToastItem[];
  showToast: (title: string, message: string, type?: ToastItem['type']) => void;
  removeToast: (id: string) => void;
}

const FleetContext = createContext<FleetContextType | undefined>(undefined);

export const FleetProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<ActivePage>('dashboard');
  const [orders, setOrders] = useState<DeliveryOrder[]>(INITIAL_ORDERS);
  const [drivers, setDrivers] = useState<Driver[]>(INITIAL_DRIVERS);
  const [history, setHistory] = useState<HistoricalDelivery[]>(INITIAL_HISTORY);
  const [alerts, setAlerts] = useState<DispatchAlert[]>(INITIAL_ALERTS);
  
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null);
  const [isNewShipmentModalOpen, setIsNewShipmentModalOpen] = useState<boolean>(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false);
  const [isSimulationRunning, setIsSimulationRunning] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((title: string, message: string, type: ToastItem['type'] = 'info') => {
    const newToast: ToastItem = {
      id: `toast-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      title,
      message,
      type,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setToasts((prev) => [newToast, ...prev.slice(0, 4)]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Keyboard shortcut listener for CMD/CTRL + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchModalOpen((prev) => !prev);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setIsNewShipmentModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Compute live KPIs
  const kpis: OperationalKPIs = useMemo(() => {
    const activeOrders = orders.filter((o) => o.status === 'en_route' || o.status === 'pending');
    const delayedOrders = orders.filter((o) => o.status === 'delayed');
    const onDuty = drivers.filter((d) => d.status === 'active' || d.status === 'on_route');
    const available = drivers.filter((d) => d.status === 'active');
    
    // Revenue calculations
    const todayActiveRevenue = orders
      .filter((o) => o.status !== 'cancelled')
      .reduce((sum, o) => sum + o.pricing.totalAmount, 0);
    const todayHistoricalRevenue = 5880; // Baseline logged so far
    const totalDailyRevenue = todayHistoricalRevenue + todayActiveRevenue;

    return {
      activeDeliveries: activeOrders.length,
      activeDeliveriesDeltaPct: 8.4,
      onDutyDrivers: onDuty.length,
      totalDrivers: drivers.length,
      availableDrivers: available.length,
      delayedShipments: delayedOrders.length,
      delayedShipmentsDeltaPct: -12.5,
      dailyRevenue: totalDailyRevenue,
      dailyRevenueDeltaPct: 14.2,
      onTimeRateOverall: 98.2,
      averageDeliveryDurationMin: 34,
    };
  }, [orders, drivers]);

  // Assign or reassign driver
  const assignDriver = useCallback((orderId: string, driverId: string | null) => {
    let assignedDriverName: string | undefined;
    
    if (driverId) {
      const driver = drivers.find((d) => d.id === driverId);
      if (driver) {
        assignedDriverName = driver.name;
      }
    }

    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          const newStatus: DeliveryStatus = driverId && order.status === 'pending' ? 'en_route' : order.status;
          return {
            ...order,
            assignedDriverId: driverId,
            assignedDriverName: assignedDriverName || undefined,
            status: newStatus,
            timestamps: {
              ...order.timestamps,
              dispatchedAt: driverId && !order.timestamps.dispatchedAt ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : order.timestamps.dispatchedAt,
            },
          };
        }
        return order;
      })
    );

    // Update driver assigned order counts
    setDrivers((prev) =>
      prev.map((driver) => {
        const orderCount = orders.filter(
          (o) => (o.id === orderId ? driverId === driver.id : o.assignedDriverId === driver.id) && o.status !== 'delivered' && o.status !== 'cancelled'
        ).length;
        return {
          ...driver,
          assignedOrdersCount: orderCount,
        };
      })
    );

    if (driverId && assignedDriverName) {
      showToast(
        'Driver Assigned',
        `${assignedDriverName} assigned to order ${orderId}.`,
        'success'
      );
    } else {
      showToast('Assignment Cleared', `Order ${orderId} is now unassigned.`, 'info');
    }
  }, [drivers, orders, showToast]);

  // Update order status
  const updateOrderStatus = useCallback((orderId: string, status: DeliveryStatus, notes?: string) => {
    const targetOrder = orders.find((o) => o.id === orderId);
    if (!targetOrder) return;

    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          return {
            ...o,
            status,
            notes: notes ? `${o.notes ? o.notes + ' | ' : ''}${notes}` : o.notes,
            currentProgressPct: status === 'delivered' ? 100 : status === 'en_route' ? (o.currentProgressPct || 45) : o.currentProgressPct,
            timestamps: {
              ...o.timestamps,
              deliveredAt: status === 'delivered' ? nowStr : o.timestamps.deliveredAt,
              delayedReason: status === 'delayed' ? (notes || 'Operational bottleneck on route') : undefined,
            },
          };
        }
        return o;
      })
    );

    // If delivered, append to history and update driver stats
    if (status === 'delivered') {
      const histItem: HistoricalDelivery = {
        id: `HIST-${Date.now().toString().slice(-4)}`,
        orderId: targetOrder.id,
        customerName: targetOrder.customerName,
        driverId: targetOrder.assignedDriverId || 'DRV-UNKNOWN',
        driverName: targetOrder.assignedDriverName || 'Unassigned',
        pickupAddress: targetOrder.pickup.address,
        pickupTime: targetOrder.timestamps.dispatchedAt || targetOrder.timestamps.created,
        deliveryAddress: targetOrder.destination.address,
        deliveryTime: nowStr,
        durationMinutes: 32,
        status: 'delivered',
        priority: targetOrder.priority,
        payoutAmount: targetOrder.pricing.totalAmount,
        proofOfDelivery: {
          recipientSignature: targetOrder.destination.contactName?.split(' ')[0] || 'Verified Signee',
          receivedBy: targetOrder.destination.contactName || 'Receptionist',
          verifiedTimestamp: `${new Date().toLocaleDateString()} ${nowStr}`,
        },
        rating: 5,
        notes: notes || 'Delivery completed successfully.',
      };

      setHistory((prev) => [histItem, ...prev]);

      if (targetOrder.assignedDriverId) {
        setDrivers((prev) =>
          prev.map((d) => {
            if (d.id === targetOrder.assignedDriverId) {
              return {
                ...d,
                totalDeliveriesCompleted: d.totalDeliveriesCompleted + 1,
                assignedOrdersCount: Math.max(0, d.assignedOrdersCount - 1),
              };
            }
            return d;
          })
        );
      }

      showToast('Delivery Completed', `Order ${orderId} delivered and archived to history.`, 'success');
    } else if (status === 'delayed') {
      showToast('Shipment Delayed', `Order ${orderId} flagged as delayed: ${notes || 'Traffic bottleneck'}`, 'warning');
    } else if (status === 'cancelled') {
      showToast('Shipment Cancelled', `Order ${orderId} has been cancelled.`, 'error');
    } else {
      showToast('Status Updated', `Order ${orderId} is now ${status.replace('_', ' ')}.`, 'info');
    }
  }, [orders, showToast]);

  // Add new order
  const addOrder = useCallback((orderData: Omit<DeliveryOrder, 'id' | 'trackingNumber'>) => {
    const nextNum = Math.floor(7830 + Math.random() * 100);
    const newId = `ORD-${nextNum}`;
    const newTracking = `FP-SF-${99200 + (orders.length + 1)}`;

    let driverName: string | undefined;
    if (orderData.assignedDriverId) {
      const drv = drivers.find((d) => d.id === orderData.assignedDriverId);
      if (drv) driverName = drv.name;
    }

    const newOrder: DeliveryOrder = {
      ...orderData,
      id: newId,
      trackingNumber: newTracking,
      assignedDriverName: driverName,
      currentProgressPct: orderData.assignedDriverId ? 15 : 0,
      status: orderData.assignedDriverId ? 'en_route' : 'pending',
    };

    setOrders((prev) => [newOrder, ...prev]);

    if (newOrder.assignedDriverId) {
      setDrivers((prev) =>
        prev.map((d) =>
          d.id === newOrder.assignedDriverId
            ? { ...d, assignedOrdersCount: d.assignedOrdersCount + 1 }
            : d
        )
      );
    }

    // Add alert
    const newAlert: DispatchAlert = {
      id: `ALT-${Date.now()}`,
      timestamp: 'Just now',
      level: newOrder.priority === 'urgent' ? 'critical' : 'info',
      title: 'New Shipment Created',
      message: `${newId} (${newOrder.customerName}) added to queue with ${newOrder.priority} priority.`,
      orderId: newId,
    };
    setAlerts((prev) => [newAlert, ...prev]);

    showToast('New Shipment Created', `Order ${newId} assigned and queued for dispatch.`, 'success');
  }, [drivers, orders.length, showToast]);

  // Add driver
  const addDriver = useCallback((driverData: Omit<Driver, 'id'>) => {
    const newId = `DRV-${100 + drivers.length + 1}`;
    const newDriver: Driver = {
      ...driverData,
      id: newId,
    };
    setDrivers((prev) => [newDriver, ...prev]);
    showToast('Driver Onboarded', `${newDriver.name} added to the active fleet roster.`, 'success');
  }, [drivers.length, showToast]);

  // Update driver status
  const updateDriverStatus = useCallback((driverId: string, status: DriverStatus) => {
    setDrivers((prev) =>
      prev.map((d) => {
        if (d.id === driverId) {
          return { ...d, status };
        }
        return d;
      })
    );
    const drv = drivers.find((d) => d.id === driverId);
    showToast(
      'Driver Status Updated',
      `${drv?.name || driverId} status set to ${status.replace('_', ' ')}.`,
      'info'
    );
  }, [drivers, showToast]);

  // Dismiss alert
  const dismissAlert = useCallback((alertId: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== alertId));
  }, []);

  const clearAllAlerts = useCallback(() => {
    setAlerts([]);
    showToast('Alerts Cleared', 'All active dispatch alerts have been dismissed.', 'info');
  }, [showToast]);

  // Trigger one simulation step
  const triggerSimulationStep = useCallback(() => {
    // 1. Advance in-route orders progress
    setOrders((prev) =>
      prev.map((order) => {
        if (order.status === 'en_route') {
          const current = order.currentProgressPct || 30;
          const next = Math.min(100, current + Math.floor(Math.random() * 15) + 5);
          if (next >= 100) {
            // Auto complete
            return {
              ...order,
              currentProgressPct: 100,
              status: 'delivered',
              timestamps: {
                ...order.timestamps,
                deliveredAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
            };
          }
          return {
            ...order,
            currentProgressPct: next,
          };
        }
        return order;
      })
    );

    // 2. Jiggle driver coordinates slightly for realistic telemetry
    setDrivers((prev) =>
      prev.map((d) => {
        if (d.status === 'on_route' && d.currentLocation) {
          const latDelta = (Math.random() - 0.5) * 0.003;
          const lngDelta = (Math.random() - 0.5) * 0.003;
          const speed = Math.floor(20 + Math.random() * 25);
          return {
            ...d,
            currentLocation: {
              ...d.currentLocation,
              lat: +(d.currentLocation.lat + latDelta).toFixed(4),
              lng: +(d.currentLocation.lng + lngDelta).toFixed(4),
              currentSpeedMph: speed,
              headingDeg: Math.floor(Math.random() * 360),
            },
          };
        }
        return d;
      })
    );

    showToast('Telemetry Updated', 'Live vehicle positions & delivery route progressions synced.', 'info');
  }, [showToast]);

  // Toggle Live simulation
  const toggleSimulation = useCallback(() => {
    setIsSimulationRunning((prev) => {
      const next = !prev;
      if (next) {
        showToast('Live Telemetry Simulation Active', 'Real-time GPS pings and order progressions streaming.', 'success');
      } else {
        showToast('Simulation Paused', 'Live stream paused.', 'info');
      }
      return next;
    });
  }, [showToast]);

  // Live simulation tick interval
  useEffect(() => {
    if (!isSimulationRunning) return;
    const interval = setInterval(() => {
      triggerSimulationStep();
    }, 5000);
    return () => clearInterval(interval);
  }, [isSimulationRunning, triggerSimulationStep]);

  return (
    <FleetContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        orders,
        drivers,
        history,
        alerts,
        kpis,
        searchQuery,
        setSearchQuery,
        isSidebarCollapsed,
        setIsSidebarCollapsed,
        selectedOrderId,
        setSelectedOrderId,
        selectedDriverId,
        setSelectedDriverId,
        isNewShipmentModalOpen,
        setIsNewShipmentModalOpen,
        isSearchModalOpen,
        setIsSearchModalOpen,
        assignDriver,
        updateOrderStatus,
        addOrder,
        createOrder: addOrder,
        addDriver,
        updateDriverStatus,
        dismissAlert,
        clearAllAlerts,
        isSimulationRunning,
        toggleSimulation,
        triggerSimulationStep,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </FleetContext.Provider>
  );
};

export const useFleet = () => {
  const context = useContext(FleetContext);
  if (!context) {
    throw new Error('useFleet must be used within a FleetProvider');
  }
  return context;
};
