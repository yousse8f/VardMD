import { apiRequest } from './client';

export interface ChatThread {
  id: string;
  patientId: string;
  providerId: string;
  consultationId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateThreadParams {
  patientId: string;
  providerId?: string;
  consultationId?: string;
}

/**
 * Create a new chat thread or get existing one
 */
export async function createOrGetThread(params: CreateThreadParams): Promise<ChatThread> {
  try {
    console.log('📤 Creating/getting thread with params:', params);
    const response = await apiRequest<ChatThread>('/chat/threads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    });
    console.log('📥 Thread response:', response);
    return response;
  } catch (error: any) {
    console.error('❌ Failed to create/get thread:', error);
    console.error('   Request params:', params);
    throw error;
  }
}

/**
 * Get thread by ID
 */
export async function getThreadById(threadId: string): Promise<ChatThread> {
  try {
    const response = await apiRequest<ChatThread>(`/chat/threads/${threadId}`, {
      method: 'GET',
    });
    return response;
  } catch (error: any) {
    console.error('Failed to get thread:', error);
    throw error;
  }
}

/**
 * Get threads for current user
 */
export async function getUserThreads(): Promise<ChatThread[]> {
  try {
    const response = await apiRequest<ChatThread[]>('/chat/threads', {
      method: 'GET',
    });
    return response;
  } catch (error: any) {
    console.error('Failed to get user threads:', error);
    throw error;
  }
}

/**
 * Get or create thread for a consultation
 * This is a helper that tries to find an existing thread or creates a new one
 */
export async function getOrCreateConsultationThread(
  patientId: string,
  providerId: string,
  consultationId?: string
): Promise<ChatThread> {
  try {
    // First, try to find existing thread
    const threads = await getUserThreads();
    const existingThread = threads.find(
      t => t.patientId === patientId &&
        (t.providerId === providerId || !t.providerId) &&
        (!consultationId || t.consultationId === consultationId)
    );

    if (existingThread) {
      console.log('✅ Found existing thread:', existingThread.id);
      return existingThread;
    }

    // If no existing thread, create new one
    console.log('📝 Creating new thread...');
    return await createOrGetThread({
      patientId,
      providerId,
      consultationId,
    });
  } catch (error: any) {
    console.error('Failed to get/create consultation thread:', error);
    throw error;
  }
}

/**
 * Get messages for a thread
 */
export async function getMessages(threadId: string): Promise<any[]> {
  try {
    const response = await apiRequest<any[]>(`/chat/${threadId}/messages`, {
      method: 'GET',
    });
    return response;
  } catch (error: any) {
    console.error('Failed to get messages:', error);
    throw error;
  }
}

/**
 * Send a message to a thread
 */
export interface SendMessageParams {
  threadId: string;
  body: string;
}

export interface ChatMessageResponse {
  id: string;
  threadId: string;
  senderUserId: string;
  messageType: string;
  body: string;
  createdAt: string;
  updatedAt: string;
  sender: {
    id: string;
    firstName: string;
    lastName: string;
    role: string;
    profilePicture?: string | null;
  };
}

export async function sendMessage(params: SendMessageParams): Promise<ChatMessageResponse> {
  try {
    const response = await apiRequest<ChatMessageResponse>('/chat/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    });
    return response;
  } catch (error: any) {
    console.error('Failed to send message:', error);
    throw error;
  }
}

/**
 * Provider Patient Chat Response from API
 */
export interface ProviderPatientChatResponse {
  chat_id: string;
  patient_id: string;
  patient_name: string;
  patient_profile_picture?: string | null;
  status: 'active' | 'closed';
  last_message: string | null;
  last_message_timestamp: string;
  unread_count: number;
  timestamp_start: string;
  timestamp_end: string | null;
  linked_emr_record: string | null;
  consultation_id: string | null;
  consultation_status: string | null;
  thread_updated_at: string;
}

/**
 * Get patient chats for the authenticated provider
 */
export async function getProviderPatientChats(
  status?: 'active' | 'closed'
): Promise<ProviderPatientChatResponse[]> {
  try {
    const queryParam = status ? `?status=${status}` : '';
    const response = await apiRequest<ProviderPatientChatResponse[]>(
      `/chat/provider/patients${queryParam}`,
      {
        method: 'GET',
      }
    );
    return response;
  } catch (error: any) {
    console.error('Failed to get provider patient chats:', error);
    throw error;
  }
}
