export interface User {
  id: string;
  phone: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar: string;
  createdAt: Date;
  defaultPaymentMethod: string | null;
  savedAddresses: SavedAddress[];
  walletBalance: number;
}

export interface SavedAddress {
  id: string;
  label: string;
  address: string;
  latitude: number;
  longitude: number;
  isDefault: boolean;
}

export interface Location {
  address: string;
  latitude: number;
  longitude: number;
  placeId?: string;
}

export type TransportType = 'taxi' | 'bus' | 'boat';

export type BookingStatus =
  | 'searching'
  | 'driver_found'
  | 'driver_arriving'
  | 'pickup_reached'
  | 'in_transit'
  | 'completed'
  | 'cancelled_by_user'
  | 'cancelled_by_driver';

export interface Booking {
  id: string;
  userId: string;
  transportType: TransportType;
  pickupLocation: Location;
  dropoffLocation: Location;
  status: BookingStatus;
  fare: number;
  estimatedDuration: number; // in minutes
  estimatedDistance: number; // in km
  driverId: string | null;
  vehicleId: string | null;
  driver?: Driver;
  vehicle?: Vehicle;
  createdAt: Date;
  completedAt: Date | null;
  rating: number | null;
  review: string | null;
  paymentMethod: string;
  route?: RouteCoordinate[];
}

export interface RouteCoordinate {
  latitude: number;
  longitude: number;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  rating: number;
  totalRides: number;
  avatar: string;
  verificationStatus: 'verified' | 'pending' | 'rejected';
  licenseNumber: string;
  yearsExperience: number;
  currentLocation?: Location;
}

export interface Vehicle {
  id: string;
  driverId: string;
  type: TransportType;
  licensePlate: string;
  color: string;
  model: string;
  capacity: number;
  currentLocation?: Location;
  availability: boolean;
  image: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'wallet' | 'cash';
  cardLast4?: string;
  cardBrand?: string;
  isDefault: boolean;
}

export interface Transaction {
  id: string;
  amount: number;
  type: 'payment' | 'refund' | 'topup';
  description: string;
  createdAt: Date;
  bookingId?: string;
}

export interface Review {
  id: string;
  bookingId: string;
  userId: string;
  driverId: string;
  rating: number;
  comment: string;
  photos: string[];
  createdAt: Date;
}

export interface TransportOption {
  id: string;
  type: TransportType;
  name: string;
  description: string;
  icon: string;
  basePrice: number;
  pricePerKm: number;
  estimatedTime: string;
  capacity: string;
  image: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: 'booking' | 'promo' | 'system';
  read: boolean;
  createdAt: Date;
  data?: Record<string, unknown>;
}