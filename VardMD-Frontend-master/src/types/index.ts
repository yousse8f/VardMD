// Common types used across the Nigerian Telemedicine Application

export type UserRole = 'patient' | 'provider' | 'lab-imaging' | 'pharmacy' | 'admin' | 'emr' | 'settings';

// Patient Types
export interface Patient {
  id: string;
  mrn: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  phoneNumber: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode?: string;
  };
  emergencyContact: {
    name: string;
    relationship: string;
    phoneNumber: string;
  };
  insuranceInfo?: {
    provider: string;
    policyNumber: string;
    groupNumber?: string;
  };
  createdAt: string;
  updatedAt: string;
}

// Provider Types
export interface Provider {
  id: string;
  firstName: string;
  lastName: string;
  title: 'Dr.' | 'Prof.' | 'Mr.' | 'Mrs.' | 'Ms.';
  specialty: string;
  licenseNumber: string;
  phoneNumber: string;
  email: string;
  qualification: string[];
  experience: number;
  languages: string[];
  availability: {
    [key: string]: {
      start: string;
      end: string;
      available: boolean;
    };
  };
  rating: number;
  totalConsultations: number;
  createdAt: string;
  updatedAt: string;
}

// Consultation Types
export interface Consultation {
  id: string;
  patientId: string;
  providerId: string;
  type: 'general' | 'followup' | 'specialist' | 'emergency';
  mode: 'video' | 'phone' | 'in-person';
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled' | 'no-show';
  scheduledDate: string;
  duration: number;
  symptoms?: string[];
  diagnosis?: string;
  prescription?: Prescription[];
  labOrders?: LabOrder[];
  imagingOrders?: ImagingOrder[];
  notes?: string;
  followUpDate?: string;
  amount: number;
  currency: 'NGN';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  createdAt: string;
  updatedAt: string;
}

// Prescription Types
export interface Prescription {
  id: string;
  consultationId: string;
  patientId: string;
  providerId: string;
  medications: Medication[];
  status: 'pending' | 'dispensed' | 'completed' | 'cancelled';
  pharmacyId?: string;
  dispensedAt?: string;
  dispensedBy?: string;
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Medication {
  id: string;
  name: string;
  genericName?: string;
  strength: string;
  dosageForm: string;
  quantity: number;
  frequency: string;
  duration: string;
  instructions: string;
  unitPrice: number;
  totalPrice: number;
}

// Lab Types
export interface LabOrder {
  id: string;
  consultationId: string;
  patientId: string;
  providerId: string;
  tests: LabTest[];
  status: 'ordered' | 'collected' | 'processing' | 'completed' | 'cancelled';
  collectionDate?: string;
  resultDate?: string;
  results?: LabResult[];
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
}

export interface LabTest {
  id: string;
  name: string;
  code: string;
  category: string;
  unitPrice: number;
  normalRanges?: {
    min: number;
    max: number;
    unit: string;
  };
}

export interface LabResult {
  testId: string;
  value: string;
  unit: string;
  status: 'normal' | 'abnormal' | 'critical';
  referenceRange: string;
}

// Lab Result Flagging Types
export type FlagType = 'normal' | 'abnormal' | 'critical' | 'borderline' | 'inconclusive';
export type FlagSource = 'manual' | 'system';
export type AlertStatus = 'pending' | 'viewed' | 'acknowledged' | 'escalated';
export type AlertSeverity = 'critical' | 'high' | 'moderate';
export type NotificationChannel = 'email' | 'sms' | 'push' | 'dashboard';

export interface TestResultParameter {
  id: string;
  resultId: string;
  parameterName: string;
  value: number | string;
  unit: string;
  normalRange: string;
  flag: FlagType;
  flagSource: FlagSource;
  flagReason?: string;
  aiConfidence?: number;
}

export interface DetailedLabResult {
  id: string;
  orderId: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  testName: string;
  category: string;
  status: 'preliminary' | 'final' | 'corrected';
  results: TestResultParameter[];
  orderedBy: string;
  orderedById: string;
  performedBy: string;
  performedById: string;
  validatedBy?: string;
  validatedById?: string;
  orderedDate: string;
  performedDate: string;
  completedDate: string;
  releasedDate?: string;
  hasCriticalResults: boolean;
  hasAbnormalResults: boolean;
  acknowledged?: boolean;
  acknowledgedBy?: string;
  acknowledgedById?: string;
  acknowledgedAt?: string;
  acknowledgmentNote?: string;
  preliminaryNotes?: string;
  isAlertTriggered?: boolean;
  notificationLogId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CriticalAlert {
  id: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  patientAge?: number;
  patientGender?: 'male' | 'female';
  testType: 'lab' | 'imaging';
  testName: string;
  resultValue: string | number;
  unit: string;
  referenceRange: string;
  flag: FlagType;
  flagSource: FlagSource;
  flagReason: string;
  aiConfidence?: number;
  orderedBy: string;
  orderedById: string;
  labTechnician?: string;
  labTechnicianId?: string;
  severity: AlertSeverity;
  status: AlertStatus;
  createdAt: string;
  viewedAt?: string;
  viewedBy?: string;
  viewedById?: string;
  acknowledgedAt?: string;
  acknowledgedBy?: string;
  acknowledgedById?: string;
  acknowledgmentNote?: string;
  escalatedAt?: string;
  escalatedTo?: string;
  notificationsSent: {
    email?: boolean;
    sms?: boolean;
    push?: boolean;
    dashboard?: boolean;
  };
  notificationTimestamps?: {
    emailSentAt?: string;
    smsSentAt?: string;
    pushSentAt?: string;
    dashboardShownAt?: string;
  };
}

export interface TestThreshold {
  id: string;
  testName: string;
  category: string;
  unit: string;
  normalLow: number;
  normalHigh: number;
  abnormalLow?: number;
  abnormalHigh?: number;
  criticalLow?: number;
  criticalHigh?: number;
  isActive: boolean;
  ageAdjusted: boolean;
  genderSpecific: boolean;
  pediatricRanges?: {
    ageGroup: string;
    normalLow: number;
    normalHigh: number;
  }[];
  genderRanges?: {
    male?: { normalLow: number; normalHigh: number };
    female?: { normalLow: number; normalHigh: number };
  };
  notes?: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy?: string;
}

export interface NotificationRule {
  id: string;
  name: string;
  description?: string;
  condition: string;
  conditionLogic?: {
    test: string;
    operator: '>' | '<' | '>=' | '<=' | '==' | '!=';
    threshold: number;
    unit: string;
  }[];
  recipients: string[];
  recipientRoles?: string[];
  channels: NotificationChannel[];
  isActive: boolean;
  priority: 'high' | 'medium' | 'low';
  cooldownPeriod?: number; // minutes between repeat notifications
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy?: string;
}

export interface AIConfiguration {
  enabled: boolean;
  sensitivity: 'strict' | 'moderate' | 'lenient';
  autoApplyCritical: boolean;
  confidenceThreshold: number; // 0-100
  contextAwareness: {
    considerAge: boolean;
    considerGender: boolean;
    considerHistory: boolean;
    considerMedications: boolean;
  };
  modelVersion: string;
  lastUpdated: string;
  updatedBy: string;
}

export interface FlagAuditLog {
  id: string;
  resultId: string;
  parameterName: string;
  oldFlag?: FlagType;
  newFlag: FlagType;
  oldFlagSource?: FlagSource;
  newFlagSource: FlagSource;
  changeReason: string;
  changedBy: string;
  changedById: string;
  changedByRole: string;
  aiConfidence?: number;
  changedAt: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface NotificationLog {
  id: string;
  alertId: string;
  recipientId: string;
  recipientName: string;
  recipientRole: string;
  recipientEmail?: string;
  recipientPhone?: string;
  channel: NotificationChannel;
  sentAt: string;
  delivered: boolean;
  deliveredAt?: string;
  viewed: boolean;
  viewedAt?: string;
  failed: boolean;
  failureReason?: string;
  retryCount: number;
  metadata?: Record<string, any>;
}

// Imaging Types
export interface ImagingOrder {
  id: string;
  consultationId: string;
  patientId: string;
  providerId: string;
  studies: ImagingStudy[];
  status: 'ordered' | 'scheduled' | 'completed' | 'reported' | 'cancelled';
  scheduledDate?: string;
  completedDate?: string;
  results?: ImagingResult[];
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ImagingStudy {
  id: string;
  name: string;
  code: string;
  bodyPart: string;
  modality: 'X-Ray' | 'CT' | 'MRI' | 'Ultrasound' | 'Mammography';
  unitPrice: number;
}

export interface ImagingResult {
  studyId: string;
  images: string[];
  findings: string;
  impression: string;
  recommendations?: string;
}

// EMR Types
export interface Admission {
  id: string;
  patientId: string;
  admittingProviderId: string;
  wardId: string;
  bedId: string;
  admissionDate: string;
  dischargeDate?: string;
  status: 'active' | 'discharged' | 'transferred';
  admissionType: 'emergency' | 'elective' | 'observation';
  chiefComplaint: string;
  diagnosis: string[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Ward {
  id: string;
  name: string;
  department: string;
  capacity: number;
  occupancy: number;
  beds: Bed[];
  nurseStationId: string;
  isActive: boolean;
}

export interface Bed {
  id: string;
  number: string;
  wardId: string;
  type: 'standard' | 'icu' | 'isolation' | 'private';
  status: 'available' | 'occupied' | 'maintenance' | 'reserved';
  patientId?: string;
  admissionId?: string;
}

// Vitals Types
export interface VitalSigns {
  id: string;
  patientId: string;
  admissionId?: string;
  recordedBy: string;
  recordedAt: string;
  bloodPressure?: {
    systolic: number;
    diastolic: number;
  };
  heartRate?: number;
  temperature?: number;
  respiratoryRate?: number;
  oxygenSaturation?: number;
  bloodGlucose?: number;
  weight?: number;
  height?: number;
  notes?: string;
}

// Billing Types
export interface Invoice {
  id: string;
  patientId: string;
  consultationId?: string;
  admissionId?: string;
  items: BillingItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  currency: 'NGN';
  status: 'pending' | 'paid' | 'partially_paid' | 'overdue' | 'cancelled';
  dueDate: string;
  paidDate?: string;
  paymentMethod?: string;
  paymentReference?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BillingItem {
  id: string;
  type: 'consultation' | 'procedure' | 'medication' | 'lab' | 'imaging' | 'accommodation';
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

// Insurance Types
export interface Insurance {
  id: string;
  patientId: string;
  provider: string;
  policyNumber: string;
  groupNumber?: string;
  membershipType: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'expired' | 'suspended';
  coverage: {
    consultation: number;
    procedure: number;
    medication: number;
    lab: number;
    imaging: number;
  };
  preApprovalRequired: boolean;
}

// Staff Types
export interface Staff {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  role: 'doctor' | 'nurse' | 'pharmacist' | 'lab_tech' | 'radiologist' | 'admin';
  department: string;
  phoneNumber: string;
  email: string;
  licenseNumber?: string;
  isActive: boolean;
  permissions: string[];
  createdAt: string;
  updatedAt: string;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'reminder' | 'result' | 'followup' | 'message' | 'system' | 'alert';
  title: string;
  message: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  read: boolean;
  actionUrl?: string;
  createdAt: string;
}

// System Types
export interface SystemHealth {
  overall: number;
  database: number;
  api: number;
  storage: number;
  network: number;
  lastUpdated: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userRole: string;
  action: string;
  resource: string;
  resourceId?: string;
  changes?: Record<string, any>;
  ipAddress: string;
  userAgent: string;
  timestamp: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
  };
}

// Form Types
export interface ContactInfo {
  phoneNumber: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode?: string;
  };
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phoneNumber: string;
}