// Authentication types for the telemedicine system
export type UserRole = 'patient' | 'provider' | 'provider-admin' | 'lab-imaging' | 'lab-admin' | 'pharmacy' | 'pharmacy-admin' | 'admin' | 'emr' | 'emr-admin' | 'super-admin';
export type AuthMode = 'signin' | 'signup';

export interface User {
  id: string;
  email: string;
  phone?: NigerianPhoneNumber;
  fullName: string;
  role: UserRole;
  tenantId?: string;
  isActive: boolean;
  isVerified: boolean;
  emailVerified: boolean;
  phoneVerified: boolean;
  twoFactorEnabled?: boolean;
  lastPasswordChange?: string;
  failedLoginAttempts?: number;
  lockedUntil?: string;
  permissions?: UserPermissions[];
  profilePicture?: string;
  timezone: string;
  language: 'en' | 'ha' | 'yo' | 'ig';
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
  lastLoginIP?: string;
}

export interface PatientProfile {
  userId: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  bloodGroup?: string;
  allergies?: string[];
  chronicConditions?: string[];
  currentMedications?: string[];
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  address?: NigerianLocation;
  phoneNumber?: NigerianPhoneNumber;
}

export interface ProviderProfile {
  userId: string;
  specialty: string;
  licenseNumber: string;
  yearsOfExperience: number;
  qualifications: string[];
  languages: string[];
  consultationFee: number;
  availabilitySchedule?: {
    [key: string]: {
      start: string;
      end: string;
      isAvailable: boolean;
    };
  };
}

export interface EMRUserProfile {
  userId: string;
  department: string;
  position: string;
  shiftSchedule?: {
    [key: string]: {
      start: string;
      end: string;
      shift: 'morning' | 'afternoon' | 'night';
    };
  };
  permissions: string[];
}

export interface AdminProfile {
  userId: string;
  department: string;
  accessLevel: 'full' | 'limited';
  managedDepartments: string[];
  permissions: string[];
}

export interface LabImagingProfile {
  userId: string;
  department: 'laboratory' | 'radiology' | 'imaging';
  certifications: string[];
  equipmentAccess: string[];
  shiftSchedule?: {
    [key: string]: {
      start: string;
      end: string;
      shift: 'morning' | 'afternoon' | 'night';
    };
  };
}

export interface PharmacyProfile {
  userId: string;
  licenseNumber: string;
  certifications: string[];
  specializations?: string[];
  canDispense: boolean;
  canClinicalCheck: boolean;
}

export interface SignUpData {
  fullName: string;
  email: string;
  phone?: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
  referralCode?: string;
  // Patient specific
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  // Provider specific
  specialty?: string;
  licenseNumber?: string;
  // EMR User specific
  department?: string;
  position?: string;
  // Lab/Imaging specific
  certifications?: string[];
  // Pharmacy specific
  licenseNumber?: string;
  canDispense?: boolean;
  // Admin specific
  accessLevel?: 'full' | 'limited';
  managedDepartments?: string[];
  // Tenant specific
  tenantId?: string;
}

export interface SignInData {
  emailOrPhone: string;
  password: string;
  rememberMe?: boolean;
  tenantId?: string; // For EMR users
  role?: UserRole; // For determining portal role
}

export interface AuthState {
  user: User | null;
  tenant: Tenant | null;
  session: AuthSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  lastActivity?: string;
  // MFA State
  requiresMFA: boolean;
  mfaUser?: Partial<User>; // Temporary user data until MFA is completed
  mfaMethod?: 'sms' | 'email' | 'auth_app';
}

export interface OTPVerificationData {
  code: string;
  userId: string;
  type: 'email' | 'sms';
}

export interface MFAVerificationData {
  code: string;
  method: 'sms' | 'email' | 'auth_app';
  userId?: string;
}

export interface PasswordResetData {
  emailOrPhone: string;
  newPassword?: string;
  resetToken?: string;
}

// Session and Token Types
export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
  userId: string;
  tenantId?: string;
}

export interface UserPermissions {
  module: string;
  actions: ('read' | 'write' | 'delete' | 'admin')[];
}

// Nigerian-specific types
export interface NigerianLocation {
  state: string;
  lga: string; // Local Government Area
  address: string;
  city: string;
  postalCode?: string;
}

export interface NigerianPhoneNumber {
  countryCode: '+234';
  network: 'mtn' | 'glo' | 'airtel' | '9mobile' | 'other';
  number: string;
}

// Multi-tenant types
export interface Tenant {
  id: string;
  name: string;
  type: 'hospital' | 'clinic' | 'pharmacy' | 'laboratory' | 'diagnostic-center';
  address: NigerianLocation;
  contactInfo: {
    phone: NigerianPhoneNumber;
    email: string;
    website?: string;
  };
  subscription: {
    plan: 'basic' | 'premium' | 'enterprise';
    status: 'active' | 'suspended' | 'trial';
    expiresAt: string;
  };
  settings: {
    currency: 'NGN';
    timezone: 'Africa/Lagos';
    language: 'en' | 'ha' | 'yo' | 'ig';
  };
  isActive: boolean;
  createdAt: string;
}