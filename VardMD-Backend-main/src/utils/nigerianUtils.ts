// Generate Medical Record Number
export function generateMRN(): string {
  const prefix = 'MRN';
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}-${timestamp}${random}`;
}

// Validate Nigerian phone number
export function validateNigerianPhoneNumber(phoneNumber: string): boolean {
  const patterns = [
    /^\+234[789]\d{9}$/,
    /^234[789]\d{9}$/,
    /^0[789]\d{9}$/,
    /^[789]\d{9}$/
  ];

  return patterns.some(pattern => pattern.test(phoneNumber));
}

// Format Nigerian phone number
export function formatNigerianPhoneNumber(phoneNumber: string): string {
  const digits = phoneNumber.replace(/\D/g, '');

  if (digits.startsWith('234')) {
    return `+${digits}`;
  } else if (digits.startsWith('0') && digits.length === 11) {
    return `+234${digits.substring(1)}`;
  } else if (digits.length === 10 && /^[789]/.test(digits)) {
    return `+234${digits}`;
  }

  return phoneNumber;
}

// Nigerian states
export const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu',
  'FCT - Abuja', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina',
  'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo',
  'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
];
