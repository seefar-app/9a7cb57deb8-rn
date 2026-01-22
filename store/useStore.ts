import { create } from 'zustand';
import {
  User,
  Booking,
  BookingStatus,
  TransportType,
  Location,
  Driver,
  Vehicle,
  PaymentMethod,
  TransportOption,
  SavedAddress,
} from '@/types';

// Mock data
const mockUser: User = {
  id: 'user-1',
  phone: '+213 555 123 456',
  email: 'karim.benali@email.com',
  firstName: 'Karim',
  lastName: 'Benali',
  avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  createdAt: new Date('2024-01-15'),
  defaultPaymentMethod: 'pm-1',
  savedAddresses: [
    {
      id: 'addr-1',
      label: 'Home',
      address: '123 Rue Didouche Mourad, Alger',
      latitude: 36.7538,
      longitude: 3.0588,
      isDefault: true,
    },
    {
      id: 'addr-2',
      label: 'Work',
      address: '45 Boulevard Mohamed V, Alger',
      latitude: 36.7650,
      longitude: 3.0520,
      isDefault: false,
    },
  ],
  walletBalance: 2500,
};

const mockDrivers: Driver[] = [
  {
    id: 'driver-1',
    name: 'Ahmed Boudiaf',
    phone: '+213 555 789 012',
    rating: 4.8,
    totalRides: 1234,
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    verificationStatus: 'verified',
    licenseNumber: 'ALG-2024-5678',
    yearsExperience: 8,
  },
  {
    id: 'driver-2',
    name: 'Fatima Zahra',
    phone: '+213 555 456 789',
    rating: 4.9,
    totalRides: 2567,
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    verificationStatus: 'verified',
    licenseNumber: 'ALG-2023-9012',
    yearsExperience: 5,
  },
  {
    id: 'driver-3',
    name: 'Youcef Khelifi',
    phone: '+213 555 321 654',
    rating: 4.7,
    totalRides: 892,
    avatar: 'https://randomuser.me/api/portraits/men/67.jpg',
    verificationStatus: 'verified',
    licenseNumber: 'ALG-2024-3456',
    yearsExperience: 3,
  },
];

const mockVehicles: Vehicle[] = [
  {
    id: 'vehicle-1',
    driverId: 'driver-1',
    type: 'taxi',
    licensePlate: '00123-101-16',
    color: 'Yellow',
    model: 'Renault Symbol',
    capacity: 4,
    availability: true,
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400',
  },
  {
    id: 'vehicle-2',
    driverId: 'driver-2',
    type: 'bus',
    licensePlate: '00456-102-16',
    color: 'Blue',
    model: 'Mercedes Sprinter',
    capacity: 18,
    availability: true,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
  },
  {
    id: 'vehicle-3',
    driverId: 'driver-3',
    type: 'boat',
    licensePlate: 'MAR-2024-789',
    color: 'White',
    model: 'Speedboat',
    capacity: 8,
    availability: true,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400',
  },
];

const mockTransportOptions: TransportOption[] = [
  {
    id: 'opt-taxi',
    type: 'taxi',
    name: 'Taxi',
    description: 'Quick city rides',
    icon: 'car',
    basePrice: 100,
    pricePerKm: 30,
    estimatedTime: '5-10 min',
    capacity: '1-4 passengers',
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400',
  },
  {
    id: 'opt-bus',
    type: 'bus',
    name: 'Intercity Bus',
    description: 'Comfortable long trips',
    icon: 'bus',
    basePrice: 200,
    pricePerKm: 15,
    estimatedTime: '15-30 min',
    capacity: '10-50 passengers',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
  },
  {
    id: 'opt-boat',
    type: 'boat',
    name: 'Water Taxi',
    description: 'Scenic water routes',
    icon: 'boat',
    basePrice: 500,
    pricePerKm: 50,
    estimatedTime: '10-20 min',
    capacity: '1-8 passengers',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400',
  },
];

const mockBookings: Booking[] = [
  {
    id: 'booking-1',
    userId: 'user-1',
    transportType: 'taxi',
    pickupLocation: {
      address: '123 Rue Didouche Mourad, Alger',
      latitude: 36.7538,
      longitude: 3.0588,
    },
    dropoffLocation: {
      address: 'Aeroport Houari Boumediene',
      latitude: 36.6910,
      longitude: 3.2153,
    },
    status: 'completed',
    fare: 850,
    estimatedDuration: 35,
    estimatedDistance: 18.5,
    driverId: 'driver-1',
    vehicleId: 'vehicle-1',
    driver: mockDrivers[0],
    vehicle: mockVehicles[0],
    createdAt: new Date('2024-12-10T10:30:00'),
    completedAt: new Date('2024-12-10T11:05:00'),
    rating: 5,
    review: 'Excellent service, very professional driver!',
    paymentMethod: 'card',
  },
  {
    id: 'booking-2',
    userId: 'user-1',
    transportType: 'bus',
    pickupLocation: {
      address: 'Gare Routière Alger',
      latitude: 36.7650,
      longitude: 3.0520,
    },
    dropoffLocation: {
      address: 'Constantine Centre Ville',
      latitude: 36.3650,
      longitude: 6.6147,
    },
    status: 'completed',
    fare: 1500,
    estimatedDuration: 240,
    estimatedDistance: 350,
    driverId: 'driver-2',
    vehicleId: 'vehicle-2',
    driver: mockDrivers[1],
    vehicle: mockVehicles[1],
    createdAt: new Date('2024-12-05T06:00:00'),
    completedAt: new Date('2024-12-05T10:00:00'),
    rating: 4,
    review: 'Good trip, comfortable bus.',
    paymentMethod: 'cash',
  },
];

const mockPaymentMethods: PaymentMethod[] = [
  {
    id: 'pm-1',
    type: 'card',
    cardLast4: '4242',
    cardBrand: 'Visa',
    isDefault: true,
  },
  {
    id: 'pm-2',
    type: 'wallet',
    isDefault: false,
  },
  {
    id: 'pm-3',
    type: 'cash',
    isDefault: false,
  },
];

interface StoreState {
  // User
  user: User | null;
  isAuthenticated: boolean;
  
  // Bookings
  bookings: Booking[];
  activeBooking: Booking | null;
  
  // Transport
  transportOptions: TransportOption[];
  selectedTransportType: TransportType | null;
  
  // Locations
  pickupLocation: Location | null;
  dropoffLocation: Location | null;
  
  // Drivers
  availableDrivers: Driver[];
  selectedDriver: Driver | null;
  
  // Vehicles
  vehicles: Vehicle[];
  
  // Payment
  paymentMethods: PaymentMethod[];
  selectedPaymentMethod: PaymentMethod | null;
  
  // UI State
  isLoading: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  
  setPickupLocation: (location: Location | null) => void;
  setDropoffLocation: (location: Location | null) => void;
  setSelectedTransportType: (type: TransportType | null) => void;
  setSelectedDriver: (driver: Driver | null) => void;
  setSelectedPaymentMethod: (method: PaymentMethod | null) => void;
  
  createBooking: () => Promise<Booking>;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
  cancelBooking: (id: string) => void;
  rateBooking: (id: string, rating: number, review: string) => void;
  
  getBookingById: (id: string) => Booking | undefined;
  
  addSavedAddress: (address: SavedAddress) => void;
  removeSavedAddress: (id: string) => void;
  
  addPaymentMethod: (method: PaymentMethod) => void;
  removePaymentMethod: (id: string) => void;
  
  setLoading: (loading: boolean) => void;
}

export const useStore = create<StoreState>((set, get) => ({
  // Initial state
  user: null,
  isAuthenticated: false,
  bookings: [],
  activeBooking: null,
  transportOptions: mockTransportOptions,
  selectedTransportType: null,
  pickupLocation: null,
  dropoffLocation: null,
  availableDrivers: mockDrivers,
  selectedDriver: null,
  vehicles: mockVehicles,
  paymentMethods: mockPaymentMethods,
  selectedPaymentMethod: mockPaymentMethods[0],
  isLoading: false,
  
  // Actions
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  
  login: async (email, password) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    set({
      user: mockUser,
      isAuthenticated: true,
      bookings: mockBookings,
      isLoading: false,
    });
    return true;
  },
  
  logout: () => set({
    user: null,
    isAuthenticated: false,
    bookings: [],
    activeBooking: null,
    pickupLocation: null,
    dropoffLocation: null,
    selectedTransportType: null,
    selectedDriver: null,
  }),
  
  setPickupLocation: (location) => set({ pickupLocation: location }),
  setDropoffLocation: (location) => set({ dropoffLocation: location }),
  setSelectedTransportType: (type) => set({ selectedTransportType: type }),
  setSelectedDriver: (driver) => set({ selectedDriver: driver }),
  setSelectedPaymentMethod: (method) => set({ selectedPaymentMethod: method }),
  
  createBooking: async () => {
    const state = get();
    set({ isLoading: true });
    
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    const selectedOption = state.transportOptions.find(
      (o) => o.type === state.selectedTransportType
    );
    
    const distance = 15 + Math.random() * 20;
    const duration = Math.round(distance * 2);
    const fare = selectedOption
      ? Math.round(selectedOption.basePrice + distance * selectedOption.pricePerKm)
      : 500;
    
    const randomDriver = mockDrivers[Math.floor(Math.random() * mockDrivers.length)];
    const randomVehicle = mockVehicles.find((v) => v.type === state.selectedTransportType) || mockVehicles[0];
    
    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      userId: state.user?.id || 'guest',
      transportType: state.selectedTransportType || 'taxi',
      pickupLocation: state.pickupLocation!,
      dropoffLocation: state.dropoffLocation!,
      status: 'driver_found',
      fare,
      estimatedDuration: duration,
      estimatedDistance: Math.round(distance * 10) / 10,
      driverId: randomDriver.id,
      vehicleId: randomVehicle.id,
      driver: randomDriver,
      vehicle: randomVehicle,
      createdAt: new Date(),
      completedAt: null,
      rating: null,
      review: null,
      paymentMethod: state.selectedPaymentMethod?.type || 'cash',
      route: generateRoute(state.pickupLocation!, state.dropoffLocation!),
    };
    
    set({
      bookings: [newBooking, ...state.bookings],
      activeBooking: newBooking,
      isLoading: false,
      pickupLocation: null,
      dropoffLocation: null,
      selectedTransportType: null,
      selectedDriver: null,
    });
    
    return newBooking;
  },
  
  updateBookingStatus: (id, status) => {
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === id
          ? {
              ...b,
              status,
              completedAt: status === 'completed' ? new Date() : b.completedAt,
            }
          : b
      ),
      activeBooking:
        state.activeBooking?.id === id
          ? {
              ...state.activeBooking,
              status,
              completedAt: status === 'completed' ? new Date() : state.activeBooking.completedAt,
            }
          : state.activeBooking,
    }));
  },
  
  cancelBooking: (id) => {
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === id ? { ...b, status: 'cancelled_by_user' as BookingStatus } : b
      ),
      activeBooking: state.activeBooking?.id === id ? null : state.activeBooking,
    }));
  },
  
  rateBooking: (id, rating, review) => {
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === id ? { ...b, rating, review } : b
      ),
    }));
  },
  
  getBookingById: (id) => get().bookings.find((b) => b.id === id),
  
  addSavedAddress: (address) => {
    set((state) => ({
      user: state.user
        ? {
            ...state.user,
            savedAddresses: [...state.user.savedAddresses, address],
          }
        : null,
    }));
  },
  
  removeSavedAddress: (id) => {
    set((state) => ({
      user: state.user
        ? {
            ...state.user,
            savedAddresses: state.user.savedAddresses.filter((a) => a.id !== id),
          }
        : null,
    }));
  },
  
  addPaymentMethod: (method) => {
    set((state) => ({
      paymentMethods: [...state.paymentMethods, method],
    }));
  },
  
  removePaymentMethod: (id) => {
    set((state) => ({
      paymentMethods: state.paymentMethods.filter((m) => m.id !== id),
    }));
  },
  
  setLoading: (loading) => set({ isLoading: loading }),
}));

// Helper function to generate route coordinates
function generateRoute(pickup: Location, dropoff: Location): { latitude: number; longitude: number }[] {
  const points = 20;
  const route = [];
  
  for (let i = 0; i <= points; i++) {
    const ratio = i / points;
    const lat = pickup.latitude + (dropoff.latitude - pickup.latitude) * ratio;
    const lng = pickup.longitude + (dropoff.longitude - pickup.longitude) * ratio;
    
    // Add some randomness for a more realistic route
    const jitter = 0.002 * Math.sin(i * 0.5);
    route.push({
      latitude: lat + jitter,
      longitude: lng + jitter * 0.5,
    });
  }
  
  return route;
}