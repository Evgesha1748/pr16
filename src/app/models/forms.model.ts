export interface EditProfileForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  membershipLevel: 'Basic' | 'Premium' | 'Business';
  
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}