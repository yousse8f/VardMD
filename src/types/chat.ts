// Chat system types for VardMD Partners & Non-VardMD Partners

export type PartnerType = 'hospital' | 'pharmacy' | 'lab' | 'radiology';

export type MessageSender = 'patient' | 'provider' | 'system';

export interface ChatMessage {
  id: string;
  sender: MessageSender;
  senderName: string;
  senderId: string;
  content: string;
  timestamp: Date;
  attachments?: ChatAttachment[];
  isRead: boolean;
}

export interface ChatAttachment {
  id: string;
  name: string;
  type: 'image' | 'pdf' | 'lab-result' | 'prescription' | 'referral' | 'other';
  url: string;
  size: number;
  uploadedAt: Date;
}

export interface ChatSession {
  chat_id: string;
  patient_id: string;
  patient_name: string;
  provider_id: string;
  provider_name: string;
  partner_type: PartnerType;
  is_vardmd_partner: boolean;
  timestamp_start: Date;
  timestamp_end?: Date;
  linked_emr_record?: string;
  messages: ChatMessage[];
  unread_count: number;
  status: 'active' | 'closed' | 'archived';
  last_message?: string;
  metadata?: {
    consultation_type?: string;
    specialty?: string;
    location?: string;
    accreditation_badge?: string;
    patient_profile_picture?: string;
  };
}

export interface TelemedicineSession {
  session_id: string;
  patient_id: string;
  patient_name: string;
  provider_id: string;
  provider_name: string;
  provider_role: 'doctor' | 'nurse' | 'pharmacist' | 'lab' | 'radiology';
  session_type: 'video' | 'audio' | 'chat';
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  started_at?: Date;
  ended_at?: Date;
  scheduled_for?: Date;
  duration?: number;
  linked_emr_encounter?: string;
  messages: ChatMessage[];
  participants: TelemedicineParticipant[];
  summary?: SessionSummary;
  recordings?: SessionRecording[];
}

export interface TelemedicineParticipant {
  id: string;
  name: string;
  role: 'doctor' | 'nurse' | 'pharmacist' | 'lab' | 'radiology' | 'patient';
  joined_at?: Date;
  left_at?: Date;
  is_active: boolean;
}

export interface SessionSummary {
  diagnosis?: string;
  prescriptions: string[];
  lab_orders: string[];
  radiology_orders: string[];
  follow_up_required: boolean;
  follow_up_date?: Date;
  notes: string;
  created_at: Date;
  created_by: string;
}

export interface SessionRecording {
  id: string;
  type: 'video' | 'audio' | 'screen';
  url: string;
  duration: number;
  size: number;
  recorded_at: Date;
}

export interface ChatFilter {
  partner_type?: PartnerType;
  is_vardmd_partner?: boolean;
  date_from?: Date;
  date_to?: Date;
  status?: 'active' | 'closed' | 'archived';
  unread_only?: boolean;
  search_query?: string;
}
