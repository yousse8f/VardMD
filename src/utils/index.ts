// Utility functions for the Nigerian Telemedicine Application

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Tailwind CSS class merging utility
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Nigerian phone number validation
export function validateNigerianPhoneNumber(phoneNumber: string): boolean {
  // Nigerian phone number patterns:
  // +234XXXXXXXXXX (international format)
  // 234XXXXXXXXXX (without +)
  // 0XXXXXXXXXX (local format)
  // XXXXXXXXXX (without country code or 0)
  
  const patterns = [
    /^\+234[789]\d{9}$/, // +234 followed by 10 digits starting with 7, 8, or 9
    /^234[789]\d{9}$/, // 234 followed by 10 digits starting with 7, 8, or 9
    /^0[789]\d{9}$/, // 0 followed by 10 digits starting with 7, 8, or 9
    /^[789]\d{9}$/ // 10 digits starting with 7, 8, or 9
  ];
  
  return patterns.some(pattern => pattern.test(phoneNumber));
}

// Format Nigerian phone number to international format
export function formatNigerianPhoneNumber(phoneNumber: string): string {
  // Remove all non-digit characters
  const digits = phoneNumber.replace(/\D/g, '');
  
  if (digits.startsWith('234')) {
    return `+${digits}`;
  } else if (digits.startsWith('0') && digits.length === 11) {
    return `+234${digits.substring(1)}`;
  } else if (digits.length === 10 && /^[789]/.test(digits)) {
    return `+234${digits}`;
  }
  
  return phoneNumber; // Return original if can't format
}

// Nigerian email validation
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Nigerian currency formatting
export function formatNigerianCurrency(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(amount);
}

// Format number with Nigerian locale
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-NG').format(num);
}

// Nigerian date formatting
export function formatNigerianDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Africa/Lagos'
  };
  
  return new Intl.DateTimeFormat('en-NG', { ...defaultOptions, ...options }).format(new Date(date));
}

// Format date and time for Nigerian locale
export function formatNigerianDateTime(date: string | Date): string {
  return new Intl.DateTimeFormat('en-NG', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Africa/Lagos'
  }).format(new Date(date));
}

// Calculate age from date of birth
export function calculateAge(dateOfBirth: string | Date): number {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
}

// Generate Medical Record Number (MRN)
export function generateMRN(): string {
  const prefix = 'MRN';
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}-${timestamp}${random}`;
}

// Generate unique ID
export function generateId(prefix?: string): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return prefix ? `${prefix}-${timestamp}-${random}` : `${timestamp}-${random}`;
}

// Validate Nigerian National Identification Number (NIN)
export function validateNIN(nin: string): boolean {
  // NIN is 11 digits
  return /^\d{11}$/.test(nin);
}

// Time utilities
export function getTimeFromNow(date: string | Date): string {
  const now = new Date();
  const targetDate = new Date(date);
  const diffInMinutes = Math.floor((now.getTime() - targetDate.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays}d ago`;
  
  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) return `${diffInWeeks}w ago`;
  
  const diffInMonths = Math.floor(diffInDays / 30);
  return `${diffInMonths}mo ago`;
}

// BMI calculation
export function calculateBMI(weight: number, height: number): number {
  // Weight in kg, height in cm
  const heightInMeters = height / 100;
  return Math.round((weight / (heightInMeters * heightInMeters)) * 10) / 10;
}

// BMI category
export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal weight';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

// Blood pressure category
export function getBloodPressureCategory(systolic: number, diastolic: number): {
  category: string;
  color: string;
} {
  if (systolic < 120 && diastolic < 80) {
    return { category: 'Normal', color: 'green' };
  } else if (systolic < 130 && diastolic < 80) {
    return { category: 'Elevated', color: 'yellow' };
  } else if (systolic < 140 || diastolic < 90) {
    return { category: 'High BP Stage 1', color: 'orange' };
  } else if (systolic < 180 || diastolic < 120) {
    return { category: 'High BP Stage 2', color: 'red' };
  } else {
    return { category: 'Hypertensive Crisis', color: 'red' };
  }
}

// Sleep/wake time formatting
export function formatTime(time: string): string {
  const [hours, minutes] = time.split(':');
  const hour12 = parseInt(hours) % 12 || 12;
  const period = parseInt(hours) >= 12 ? 'PM' : 'AM';
  return `${hour12}:${minutes} ${period}`;
}

// Text truncation
export function truncateText(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}

// Capitalize first letter
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

// Convert camelCase to readable text
export function camelToReadable(text: string): string {
  return text
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .trim();
}

// Nigerian states list
export const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu',
  'FCT - Abuja', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina',
  'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo',
  'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
];

// Common Nigerian HMO providers
export const NIGERIAN_HMO_PROVIDERS = [
  'Hygeia HMO',
  'Total Health Trust',
  'Mutual Benefits Assurance',
  'AIICO Multishield',
  'Platinum Healthcare',
  'MetroHealth HMO',
  'Clearline HMO',
  'Leadway Health',
  'NHIS',
  'Other'
];

// Medical specialties common in Nigeria
export const MEDICAL_SPECIALTIES = [
  'General Practice',
  'Internal Medicine',
  'Pediatrics',
  'Obstetrics & Gynecology',
  'Surgery',
  'Cardiology',
  'Neurology',
  'Psychiatry',
  'Dermatology',
  'Ophthalmology',
  'ENT',
  'Orthopedics',
  'Urology',
  'Oncology',
  'Radiology',
  'Pathology',
  'Anesthesiology',
  'Emergency Medicine',
  'Family Medicine',
  'Preventive Medicine'
];

// Common Nigerian languages
export const NIGERIAN_LANGUAGES = [
  'English',
  'Hausa',
  'Yoruba',
  'Igbo',
  'Fulfulde',
  'Kanuri',
  'Ibibio',
  'Tiv',
  'Ijaw',
  'Other'
];

// Validation utilities
export const validators = {
  email: validateEmail,
  phone: validateNigerianPhoneNumber,
  nin: validateNIN,
  required: (value: any) => value !== null && value !== undefined && value !== '',
  minLength: (min: number) => (value: string) => value.length >= min,
  maxLength: (max: number) => (value: string) => value.length <= max,
  numeric: (value: string) => /^\d+$/.test(value),
  alphanumeric: (value: string) => /^[a-zA-Z0-9]+$/.test(value)
};