export interface Vehicle {
  id: string;
  userId: string;
  type: 'car' | 'bike' | 'truck' | 'ev';
  licensePlate: string;
  brand: string;
  model: string;
  color: string;
  year?: number;
  isPrimary: boolean;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface VehicleFormData {
  type: 'car' | 'bike' | 'truck' | 'ev';
  licensePlate: string;
  brand: string;
  model: string;
  color: string;
  year?: number;
  isPrimary: boolean;
  image?: File;
}

export interface LicensePlateRecognition {
  plateNumber: string;
  confidence: number;
  image: string;
  timestamp: Date;
  boundingBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface VehicleType {
  id: string;
  name: string;
  icon: string;
  maxLength: number;
  maxWidth: number;
  maxHeight: number;
  requiresSpecialSlot: boolean;
}

export interface VehicleBrand {
  id: string;
  name: string;
  country: string;
  logo?: string;
  models: string[];
}

export interface VehicleColor {
  id: string;
  name: string;
  hex: string;
  category: 'basic' | 'metallic' | 'pearl' | 'matte';
}
