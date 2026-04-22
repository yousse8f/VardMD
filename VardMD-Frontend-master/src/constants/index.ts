// Constants for the Nigerian Telemedicine Application

// Application Configuration
export const APP_CONFIG = {
  name: 'TeleMed Nigeria',
  version: '1.0.0',
  description: 'Comprehensive telemedicine platform for Nigerian healthcare',
  supportEmail: 'support@telemed.ng',
  supportPhone: '+234-800-123-4567',
  timezone: 'Africa/Lagos',
  currency: 'NGN',
  locale: 'en-NG'
};

// User Roles
export const USER_ROLES = {
  PATIENT: 'patient',
  PROVIDER: 'provider',
  LAB_IMAGING: 'lab-imaging',
  PHARMACY: 'pharmacy',
  ADMIN: 'admin',
  EMR: 'emr',
  SETTINGS: 'settings'
} as const;

// Consultation Types
export const CONSULTATION_TYPES = {
  GENERAL: 'general',
  FOLLOWUP: 'followup',
  SPECIALIST: 'specialist',
  EMERGENCY: 'emergency'
} as const;

// Consultation Modes
export const CONSULTATION_MODES = {
  VIDEO: 'video',
  PHONE: 'phone',
  IN_PERSON: 'in-person'
} as const;

// Consultation Status
export const CONSULTATION_STATUS = {
  SCHEDULED: 'scheduled',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  NO_SHOW: 'no-show'
} as const;

// Payment Status
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  FAILED: 'failed',
  REFUNDED: 'refunded',
  PARTIALLY_PAID: 'partially_paid'
} as const;

// Staff Roles
export const STAFF_ROLES = {
  DOCTOR: 'doctor',
  NURSE: 'nurse',
  PHARMACIST: 'pharmacist',
  LAB_TECH: 'lab_tech',
  RADIOLOGIST: 'radiologist',
  ADMIN: 'admin'
} as const;

// Priority Levels
export const PRIORITY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
} as const;

// Notification Types
export const NOTIFICATION_TYPES = {
  REMINDER: 'reminder',
  RESULT: 'result',
  FOLLOWUP: 'followup',
  MESSAGE: 'message',
  SYSTEM: 'system',
  ALERT: 'alert'
} as const;

// Lab Test Status
export const LAB_STATUS = {
  ORDERED: 'ordered',
  COLLECTED: 'collected',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
} as const;

// Imaging Status
export const IMAGING_STATUS = {
  ORDERED: 'ordered',
  SCHEDULED: 'scheduled',
  COMPLETED: 'completed',
  REPORTED: 'reported',
  CANCELLED: 'cancelled'
} as const;

// Prescription Status
export const PRESCRIPTION_STATUS = {
  PENDING: 'pending',
  DISPENSED: 'dispensed',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
} as const;

// Bed Status
export const BED_STATUS = {
  AVAILABLE: 'available',
  OCCUPIED: 'occupied',
  MAINTENANCE: 'maintenance',
  RESERVED: 'reserved'
} as const;

// Admission Status
export const ADMISSION_STATUS = {
  ACTIVE: 'active',
  DISCHARGED: 'discharged',
  TRANSFERRED: 'transferred'
} as const;

// Billing Item Types
export const BILLING_ITEM_TYPES = {
  CONSULTATION: 'consultation',
  PROCEDURE: 'procedure',
  MEDICATION: 'medication',
  LAB: 'lab',
  IMAGING: 'imaging',
  ACCOMMODATION: 'accommodation'
} as const;

// Default Consultation Pricing (in Naira)
export const CONSULTATION_PRICING = {
  [CONSULTATION_TYPES.GENERAL]: 5000,
  [CONSULTATION_TYPES.FOLLOWUP]: 3000,
  [CONSULTATION_TYPES.SPECIALIST]: 8000,
  [CONSULTATION_TYPES.EMERGENCY]: 12000
};

// Default Lab Test Categories
export const LAB_CATEGORIES = [
  'Hematology',
  'Clinical Chemistry',
  'Microbiology',
  'Immunology',
  'Endocrinology',
  'Cardiac Markers',
  'Tumor Markers',
  'Coagulation',
  'Urinalysis',
  'Parasitology'
];

// Default Imaging Modalities
export const IMAGING_MODALITIES = [
  'X-Ray',
  'CT Scan',
  'MRI',
  'Ultrasound',
  'Mammography',
  'Fluoroscopy'
];

// Nigerian States with their codes
export const NIGERIAN_STATES_WITH_CODES = {
  'AB': 'Abia',
  'AD': 'Adamawa',
  'AK': 'Akwa Ibom',
  'AN': 'Anambra',
  'BA': 'Bauchi',
  'BY': 'Bayelsa',
  'BE': 'Benue',
  'BO': 'Borno',
  'CR': 'Cross River',
  'DE': 'Delta',
  'EB': 'Ebonyi',
  'ED': 'Edo',
  'EK': 'Ekiti',
  'EN': 'Enugu',
  'FC': 'FCT - Abuja',
  'GO': 'Gombe',
  'IM': 'Imo',
  'JI': 'Jigawa',
  'KD': 'Kaduna',
  'KN': 'Kano',
  'KT': 'Katsina',
  'KE': 'Kebbi',
  'KO': 'Kogi',
  'KW': 'Kwara',
  'LA': 'Lagos',
  'NA': 'Nasarawa',
  'NI': 'Niger',
  'OG': 'Ogun',
  'ON': 'Ondo',
  'OS': 'Osun',
  'OY': 'Oyo',
  'PL': 'Plateau',
  'RI': 'Rivers',
  'SO': 'Sokoto',
  'TA': 'Taraba',
  'YO': 'Yobe',
  'ZA': 'Zamfara'
};

// Time zones for Nigerian cities
export const NIGERIAN_TIMEZONES = {
  'Lagos': 'Africa/Lagos',
  'Abuja': 'Africa/Lagos',
  'Port Harcourt': 'Africa/Lagos',
  'Kano': 'Africa/Lagos',
  'Ibadan': 'Africa/Lagos',
  'Kaduna': 'Africa/Lagos'
};

// Common Nigerian Banks (for payment integration)
export const NIGERIAN_BANKS = [
  'Access Bank',
  'Zenith Bank',
  'Guaranty Trust Bank',
  'First Bank of Nigeria',
  'United Bank for Africa',
  'Fidelity Bank',
  'Union Bank',
  'Sterling Bank',
  'Stanbic IBTC Bank',
  'Wema Bank',
  'Heritage Bank',
  'Keystone Bank',
  'Polaris Bank',
  'Providus Bank',
  'Jaiz Bank',
  'SunTrust Bank',
  'Titan Trust Bank',
  'Other'
];

// Default Avatar Colors
export const AVATAR_COLORS = [
  '#1F4880', // Primary blue
  '#059669', // Emerald
  '#DC2626', // Red
  '#D97706', // Amber
  '#7C3AED', // Violet
  '#DB2777', // Pink
  '#0891B2', // Cyan
  '#65A30D', // Lime
];

// File Upload Limits
export const FILE_UPLOAD_LIMITS = {
  IMAGE: {
    MAX_SIZE: 5 * 1024 * 1024, // 5MB
    ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
  },
  DOCUMENT: {
    MAX_SIZE: 10 * 1024 * 1024, // 10MB
    ALLOWED_TYPES: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  }
};

// Pagination Defaults
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100
};

// API Endpoints (relative paths)
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password'
  },
  PATIENTS: {
    LIST: '/patients',
    CREATE: '/patients',
    GET: (id: string) => `/patients/${id}`,
    UPDATE: (id: string) => `/patients/${id}`,
    DELETE: (id: string) => `/patients/${id}`
  },
  CONSULTATIONS: {
    LIST: '/consultations',
    CREATE: '/consultations',
    GET: (id: string) => `/consultations/${id}`,
    UPDATE: (id: string) => `/consultations/${id}`,
    CANCEL: (id: string) => `/consultations/${id}/cancel`
  },
  PRESCRIPTIONS: {
    LIST: '/prescriptions',
    CREATE: '/prescriptions',
    GET: (id: string) => `/prescriptions/${id}`,
    DISPENSE: (id: string) => `/prescriptions/${id}/dispense`
  }
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your internet connection.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  FORBIDDEN: 'Access denied.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'An unexpected error occurred. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  SESSION_EXPIRED: 'Your session has expired. Please log in again.'
};

// Success Messages
export const SUCCESS_MESSAGES = {
  CONSULTATION_BOOKED: 'Consultation has been successfully booked.',
  PRESCRIPTION_CREATED: 'Prescription has been created successfully.',
  PAYMENT_SUCCESSFUL: 'Payment was processed successfully.',
  PROFILE_UPDATED: 'Your profile has been updated successfully.',
  PASSWORD_CHANGED: 'Your password has been changed successfully.'
};

// Date and Time Formats
export const DATE_FORMATS = {
  SHORT: 'MMM dd, yyyy',
  LONG: 'MMMM dd, yyyy',
  FULL: 'EEEE, MMMM dd, yyyy',
  TIME: 'HH:mm',
  DATETIME: 'MMM dd, yyyy HH:mm',
  ISO: "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"
};

// Local Storage Keys
export const STORAGE_KEYS = {
  USER_TOKEN: 'telemed_token',
  USER_DATA: 'telemed_user',
  THEME: 'telemed_theme',
  LANGUAGE: 'telemed_language',
  LAST_CONSULTATION: 'last_consultation',
  PREFERENCES: 'user_preferences'
};

// Theme Colors
export const THEME_COLORS = {
  PRIMARY: '#1F4880',
  SECONDARY: '#F3F4F6',
  SUCCESS: '#10B981',
  WARNING: '#F59E0B',
  ERROR: '#EF4444',
  INFO: '#3B82F6'
};