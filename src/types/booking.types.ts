export interface Booking {
  id: string;
  userId: string;
  parkingLotId: string;
  vehicleId: string;
  slotNumber: string;
  slotType: 'regular' | 'covered' | 'ev_charging' | 'vip';
  entryTime: Date;
  exitTime: Date | null;
  duration: number; // in minutes
  amount: number;
  status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled' | 'expired';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentMethod: string;
  qrCode: string;
  createdAt: Date;
  updatedAt: Date;
  parkingLot: {
    name: string;
    address: string;
    location: { lat: number; lng: number };
    images: string[];
  };
  vehicle: {
    licensePlate: string;
    brand: string;
    model: string;
    color: string;
    type: string;
  };
}

export interface BookingCard {
  id: string;
  parkingLotName: string;
  parkingLotImage: string;
  slotNumber: string;
  vehiclePlate: string;
  entryTime: Date;
  exitTime: Date | null;
  duration: number;
  amount: number;
  status: 'active' | 'upcoming' | 'completed' | 'cancelled';
}

export interface BookingFormData {
  vehicleId: string;
  slotType: 'regular' | 'covered' | 'ev_charging' | 'vip';
  entryDate: string;
  entryTime: string;
  duration: number; // in minutes
  isAdvanceBooking: boolean;
  specialInstructions?: string;
}

export interface PriceBreakdown {
  basePrice: number;
  tax: number;
  discount: number;
  total: number;
  currency: string;
}

export interface BookingConfirmation {
  bookingId: string;
  qrCode: string;
  entryTime: Date;
  slotNumber: string;
  parkingLotName: string;
  amount: number;
  countdownMinutes: number;
}

export interface ActiveBooking {
  id: string;
  parkingLotName: string;
  slotNumber: string;
  vehiclePlate: string;
  entryTime: Date;
  currentDuration: number; // minutes parked
  currentCharges: number;
  estimatedExitTime: Date;
  qrCode: string;
  isSecure: boolean;
  canExtend: boolean;
  maxExtensionHours: number;
}

export interface BookingExtension {
  bookingId: string;
  additionalHours: number;
  additionalCost: number;
  newExitTime: Date;
}

export interface ValetRequest {
  id: string;
  bookingId: string;
  requestTime: Date;
  pickupLocation: { lat: number; lng: number };
  status: 'requested' | 'assigned' | 'picking_up' | 'parking' | 'parked';
  valetId?: string;
  valetLocation?: { lat: number; lng: number };
  estimatedTime?: number; // minutes
  tipAmount: number;
  specialInstructions?: string;
  vehiclePhotos: string[];
}

export interface Valet {
  id: string;
  name: string;
  photo: string;
  rating: number;
  totalTrips: number;
  currentLocation: { lat: number; lng: number };
  isAvailable: boolean;
}

export interface CostSplit {
  bookingId: string;
  totalAmount: number;
  splitWith: Array<{
    userId: string;
    name: string;
    amount: number;
    paid: boolean;
  }>;
  initiatedBy: string;
  status: 'pending' | 'partial' | 'completed';
}
