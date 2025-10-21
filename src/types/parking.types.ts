export interface ParkingLot {
  id: string;
  name: string;
  description: string;
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  images: string[];
  rating: number;
  totalReviews: number;
  totalSlots: number;
  availableSlots: number;
  pricePerHour: number;
  features: string[];
  operatingHours: OperatingHours;
  ownerId: string;
  isActive: boolean;
  isVerified: boolean;
  distance?: number; // in km
  slotTypes: SlotType[];
  pricing: PricingInfo;
  reviews: Review[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SlotType {
  type: 'regular' | 'covered' | 'ev_charging' | 'vip' | 'handicap';
  available: number;
  total: number;
  pricePerHour: number;
  features: string[];
}

export interface OperatingHours {
  monday: TimeSlot;
  tuesday: TimeSlot;
  wednesday: TimeSlot;
  thursday: TimeSlot;
  friday: TimeSlot;
  saturday: TimeSlot;
  sunday: TimeSlot;
}

export interface TimeSlot {
  open: string; // HH:MM format
  close: string; // HH:MM format
  is24Hours: boolean;
  isClosed: boolean;
}

export interface PricingInfo {
  basePrice: number;
  peakHourMultiplier: number;
  weekendMultiplier: number;
  monthlyPass: number;
  hourlyRates: {
    [key: string]: number; // "1-2": 50, "3-4": 45, etc.
  };
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userPhoto?: string;
  parkingLotId: string;
  rating: number;
  comment: string;
  photos: string[];
  helpful: number;
  createdAt: Date;
  categories: {
    cleanliness: number;
    security: number;
    accessibility: number;
    value: number;
  };
}

export interface ParkingMarker {
  id: string;
  name: string;
  location: { lat: number; lng: number };
  availableSlots: number;
  totalSlots: number;
  pricePerHour: number;
  features: string[];
  distance: number; // in km
  status: 'available' | 'filling' | 'almost_full' | 'full';
}

export interface LiveAvailability {
  regular: { available: number; total: number; price: number };
  covered: { available: number; total: number; price: number };
  ev_charging: { available: number; total: number; price: number };
  lastUpdated: Date;
}

export interface FilterOptions {
  priceRange: [number, number];
  distance: number; // in km
  slotTypes: ('regular' | 'covered' | 'ev_charging')[];
  features: ('security_camera' | 'valet' | '24_hours' | 'covered' | 'ev_charging')[];
  rating: number; // minimum rating
  availability: 'any' | 'available' | 'filling' | 'almost_full';
}

export interface SearchResult {
  parkingLot: ParkingLot;
  distance: number;
  estimatedWalkTime: number; // minutes
  currentPrice: number;
  availability: 'high' | 'medium' | 'low';
  recommendationScore: number; // 0-100
}

export interface IssueReport {
  id: string;
  parkingLotId: string;
  reportedBy: string;
  category: 'cleanliness' | 'safety' | 'equipment' | 'staff' | 'other';
  severity: 'low' | 'medium' | 'high';
  description: string;
  photos: string[];
  location?: { lat: number; lng: number };
  status: 'open' | 'investigating' | 'resolved';
  createdAt: Date;
}

export interface TrafficPrediction {
  parkingLotId: string;
  predictedAvailability: {
    '30min': number;
    '1hour': number;
    '2hours': number;
  };
  confidence: number; // 0-1
  peakTimeAlert?: {
    message: string;
    alternativeLots: ParkingLot[];
  };
}

export interface RouteOptimization {
  routes: Array<{
    parkingLotId: string;
    travelTime: number; // minutes
    walkingDistance: number; // meters
    trafficLevel: 'low' | 'medium' | 'high';
    estimatedArrival: Date;
    tollCost?: number;
  }>;
  recommended: string; // parkingLotId
}
