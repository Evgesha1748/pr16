export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: 'Buyer' | 'Seller' | 'Admin' | 'Guest';
  membershipLevel: 'Basic' | 'Premium' | 'Business';
  isVerified: boolean;
  bidsPlaced: number;
  joinDate: Date;
  balance: number;
  avatarUrl: string;
  address?: Address;
  preferences?: UserPreferences;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface UserPreferences {
  emailNotifications: boolean;
  smsNotifications: boolean;
  theme: 'light' | 'dark' | 'auto';
  language: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}