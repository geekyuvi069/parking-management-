export interface User {
  id: string;
  email: string;
  phone: string;
  name: string;
  avatar?: string;
  role: 'driver' | 'parking_owner' | 'admin';
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
  preferences: UserPreferences;
  wallet: Wallet;
}

export interface UserPreferences {
  defaultVehicle?: string;
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
    bookingUpdates: boolean;
    promotions: boolean;
    parkingAlerts: boolean;
  };
  language: string;
  theme: 'light' | 'dark' | 'auto';
  currency: string;
}

export interface Wallet {
  id: string;
  userId: string;
  balance: number;
  currency: string;
  transactions: Transaction[];
}

export interface Transaction {
  id: string;
  walletId: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: Date;
  reference?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  role: 'driver' | 'parking_owner';
  termsAccepted: boolean;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  user: User;
  expires_in: number;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  token: string;
  password: string;
  confirmPassword: string;
}
