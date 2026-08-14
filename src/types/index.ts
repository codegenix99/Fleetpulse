export type DeliveryStatus = 'pending' | 'en_route' | 'delivered' | 'cancelled' | 'delayed';
export type DeliveryPriority = 'standard' | 'express' | 'urgent';
export type DriverStatus = 'active' | 'on_route' | 'on_break' | 'offline';
export type VehicleType = 'cargo_van' | 'box_truck' | 'sprinter_van' | 'electric_ev' | 'courier_bike';

export interface LocationCoordinates {
  lat: number;
  lng: number;
  address: string;
  city: string;
  postalCode: string;
  contactName?: string;
  contactPhone?: string;
}

export interface DeliveryOrder {
  id: string;
  trackingNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  pickup: LocationCoordinates;
  destination: LocationCoordinates;
  status: DeliveryStatus;
  priority: DeliveryPriority;
  assignedDriverId: string | null;
  assignedDriverName?: string;
  packageDetails: {
    itemsCount: number;
    weightLbs: number;
    dimensions: string;
    description: string;
    fragile?: boolean;
    requiresSignature?: boolean;
  };
  pricing: {
    baseRate: number;
    prioritySurcharge: number;
    totalAmount: number;
  };
  timestamps: {
    created: string;
    estimatedDelivery: string;
    dispatchedAt?: string;
    deliveredAt?: string;
    delayedReason?: string;
  };
  notes?: string;
  routeCoordinates?: { lat: number; lng: number }[];
  currentProgressPct?: number;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatarUrl: string;
  status: DriverStatus;
  vehicle: {
    id: string;
    type: VehicleType;
    model: string;
    licensePlate: string;
    capacityLbs: number;
    currentLoadPct: number;
    batteryOrFuelPct: number;
  };
  currentLocation?: {
    lat: number;
    lng: number;
    currentSpeedMph?: number;
    headingDeg?: number;
  };
  assignedOrdersCount: number;
  totalDeliveriesCompleted: number;
  onTimeRatePct: number;
  rating: number;
  shiftHours: {
    start: string;
    scheduledEnd: string;
    hoursLoggedToday: number;
  };
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
}

export interface HistoricalDelivery {
  id: string;
  orderId: string;
  customerName: string;
  driverId: string;
  driverName: string;
  pickupAddress: string;
  pickupTime: string;
  deliveryAddress: string;
  deliveryTime: string;
  durationMinutes: number;
  status: 'delivered' | 'cancelled' | 'returned';
  priority: DeliveryPriority;
  payoutAmount: number;
  proofOfDelivery: {
    recipientSignature?: string;
    receivedBy?: string;
    photoUrl?: string;
    verifiedTimestamp: string;
  };
  rating?: number;
  notes?: string;
}

export interface OperationalKPIs {
  activeDeliveries: number;
  activeDeliveriesDeltaPct: number;
  onDutyDrivers: number;
  totalDrivers: number;
  availableDrivers: number;
  delayedShipments: number;
  delayedShipmentsDeltaPct: number;
  dailyRevenue: number;
  dailyRevenueDeltaPct: number;
  onTimeRateOverall: number;
  averageDeliveryDurationMin: number;
}

export interface VolumeDataPoint {
  day: string;
  date: string;
  completed: number;
  delayed: number;
  cancelled: number;
  totalVolume: number;
  revenue: number;
}

export interface DispatchAlert {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'critical' | 'success';
  title: string;
  message: string;
  orderId?: string;
  driverId?: string;
  read?: boolean;
}

export type ActivePage = 'dashboard' | 'deliveries' | 'drivers' | 'history';
