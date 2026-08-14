# FleetPulse — Fleet Logistics & Dispatch Web Platform

**FleetPulse** is a mission-critical, high-density operations platform designed for dispatchers and fleet coordinators. It delivers real-time telemetry, multi-corridor route tracking, automated shipment assignment, and courier management.

---

## 🛠️ Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS (Engineered dark operations palette `#070b14`, `#0a0f19`, cyan/emerald accents)
- **Visuals & Charts:** Recharts (responsive composable area/bar volume charts), custom SVG vector brackets and coordinate crosshairs
- **Icons:** Lucide React
- **Motion:** Motion (`motion/react`)

---

## 🚀 Key Modules & Architecture

### 1. Global State & Simulation (`src/context/FleetContext.tsx`)
- Centralized reactive store managing `orders`, `drivers`, `history`, `alerts`, `kpis`, `toasts`, and UI modals.
- **Live GPS Simulation Engine:** Simulates active driver location pings (lat/lng, speed in MPH, heading angles) and increments active shipment progression toward delivery.
- State mutation actions: `assignDriver`, `updateOrderStatus`, `updateDriverStatus`, `createOrder`, `addDriver`, `dismissAlert`.

### 2. Operational Views (`src/pages/`)
- **Dashboard (`Dashboard.tsx`):**
  - High-density KPI cards with delta percentages and status indicators.
  - Interactive **Fleet Radar Map** displaying GPS coordinates, route vectors, and waypoint pulses.
  - Composed **Weekly Order Volume & Throughput Chart** with stacked status breakdown.
  - **Urgent Queue Feed** and Critical Watchlist with direct action triggers.
- **Shipment Dispatch (`Deliveries.tsx`):**
  - Multi-criteria filter bar (Status, Priority, Search, Sort).
  - High-density table with **inline Driver Assignment dropdown** and status modification.
  - Mobile-responsive card transformation for tablet and phone form-factors.
  - Detailed **Order Inspection Drawer** with waypoint milestones, cargo specs, and pricing breakdown.
- **Driver Roster (`Drivers.tsx`):**
  - Driver roster with live availability badges, load capacity bars, vehicle types, and shift logs.
  - Grid View and Table View toggle.
  - **Driver Detail Modal** with vehicle telemetry and active manifest.
  - **Onboard Driver Modal** with form validation.
- **Delivery History & Archival Audits (`DeliveryHistory.tsx`):**
  - KPI summary metrics (Completed drops, OTP benchmark, turnaround time, volume).
  - Searchable archival table with full client-side **Pagination**.
  - **CSV Export** engine for one-click downloading of filtered audit logs.
  - **Proof of Delivery (POD) Modal** displaying recipient signatures and courier notes.

### 3. Keyboard Shortcuts
- `1`: Overview / Command Center
- `2`: Dispatch / Shipment Management
- `3`: Fleet Drivers Roster
- `4`: Delivery History & Archives
- `N`: Assign New Shipment Modal

---

## 🔌 Backend Integration Guide

When connecting a real backend API:
1. Replace mock data initializers in `src/data/mockData.ts` with REST or WebSocket endpoints (e.g. `/api/v1/orders`, `/api/v1/drivers/telemetry`).
2. Replace local state simulation with real server-sent events (SSE) or WebSocket pings for driver GPS coordinates.
3. Hook `createOrder`, `assignDriver`, and `updateOrderStatus` handlers to backend REST endpoints.
