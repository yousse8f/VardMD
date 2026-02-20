import { io, Socket } from 'socket.io-client';
import { API_BASE_URL } from '../lib/api/config';

type SocketEventListener = (...args: any[]) => void;

class SocketService {
  private socket: Socket | null = null;
  private isConnecting = false;
  private eventListeners: Map<string, Set<SocketEventListener>> = new Map();

  /**
   * Get the socket URL from the API base URL
   */
  private getSocketUrl(): string {
    // Convert API URL to socket URL
    // If API_BASE_URL is https://api-vardmd.quantumbytesolution.site/api/v1
    // Socket URL should be https://api-vardmd.quantumbytesolution.site
    const url = new URL(API_BASE_URL);
    return `${url.protocol}//${url.host}`;
  }

  /**
   * Initialize socket connection with authentication token
   */
  connect(token: string): Socket {
    if (this.socket?.connected) {
      console.log('✅ Socket already connected');
      return this.socket;
    }

    if (this.isConnecting) {
      console.log('⏳ Socket connection in progress...');
      return this.socket!;
    }

    this.isConnecting = true;
    const socketUrl = this.getSocketUrl();

    console.log('🔌 Connecting to socket:', socketUrl);

    this.socket = io(socketUrl, {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 20000,
    });

    // Setup default event handlers
    this.socket.on('connect', () => {
      console.log('✅ Socket connected:', this.socket?.id);
      this.isConnecting = false;
    });

    this.socket.on('disconnect', (reason) => {
      console.log('❌ Socket disconnected:', reason);
      this.isConnecting = false;
    });

    this.socket.on('connect_error', (error) => {
      console.error('❌ Socket connection error:', error.message);
      this.isConnecting = false;
    });

    this.socket.on('reconnect', (attemptNumber) => {
      console.log('🔄 Socket reconnected after', attemptNumber, 'attempts');
    });

    this.socket.on('reconnect_attempt', (attemptNumber) => {
      console.log('🔄 Socket reconnection attempt', attemptNumber);
    });

    this.socket.on('reconnect_failed', () => {
      console.error('❌ Socket reconnection failed');
    });

    // Debug: Log all incoming socket events
    this.socket.onAny((eventName, ...args) => {
      if (!['message', 'typing', 'stopTyping'].includes(eventName)) {
        console.log('🔄 Socket event received:', eventName, args);
      }
    });

    // Re-attach all previously registered event listeners
    this.eventListeners.forEach((listeners, event) => {
      listeners.forEach((listener) => {
        this.socket?.on(event, listener);
      });
    });

    return this.socket;
  }

  /**
   * Disconnect the socket
   */
  disconnect(): void {
    if (this.socket) {
      console.log('🔌 Disconnecting socket...');
      this.socket.disconnect();
      this.socket = null;
      this.isConnecting = false;
    }
  }

  /**
   * Get the current socket instance
   */
  getSocket(): Socket | null {
    return this.socket;
  }

  /**
   * Check if socket is connected
   */
  isConnected(): boolean {
    return this.socket?.connected ?? false;
  }

  /**
   * Join a thread/room
   */
  joinThread(threadId: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.socket?.connected) {
        reject(new Error('Socket not connected'));
        return;
      }

      this.socket.emit('joinThread', threadId);

      const timeout = setTimeout(() => {
        reject(new Error('Join thread timeout'));
      }, 5000);

      this.socket.once('threadJoined', (data: { threadId: string; success: boolean }) => {
        clearTimeout(timeout);
        if (data.success) {
          console.log('✅ Joined thread:', threadId);
          resolve();
        } else {
          reject(new Error('Failed to join thread'));
        }
      });
    });
  }

  /**
   * Leave a thread/room
   */
  leaveThread(threadId: string): void {
    if (this.socket?.connected) {
      this.socket.emit('leaveThread', threadId);
      console.log('👋 Left thread:', threadId);
    }
  }

  /**
   * Register an event listener
   */
  on(event: string, listener: SocketEventListener): void {
    // Store the listener for re-registration on reconnect
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, new Set());
    }
    this.eventListeners.get(event)!.add(listener);

    // Attach to socket if connected
    if (this.socket) {
      this.socket.on(event, listener);
    }
  }

  /**
   * Unregister an event listener
   */
  off(event: string, listener?: SocketEventListener): void {
    if (listener) {
      this.eventListeners.get(event)?.delete(listener);
      this.socket?.off(event, listener);
    } else {
      // Remove all listeners for this event
      this.eventListeners.delete(event);
      this.socket?.off(event);
    }
  }

  /**
   * Register a one-time event listener
   */
  once(event: string, listener: SocketEventListener): void {
    const wrappedListener = (...args: any[]) => {
      listener(...args);
      this.eventListeners.get(event)?.delete(wrappedListener);
    };

    this.on(event, wrappedListener);
  }

  /**
   * Emit an event
   */
  emit(event: string, ...args: any[]): void {
    if (!this.socket?.connected) {
      console.warn('⚠️ Cannot emit event, socket not connected:', event);
      return;
    }
    this.socket.emit(event, ...args);
  }

  /**
   * Emit an event with callback
   */
  emitWithAck(event: string, data: any): Promise<any> {
    return new Promise((resolve, reject) => {
      if (!this.socket?.connected) {
        reject(new Error('Socket not connected'));
        return;
      }

      const timeout = setTimeout(() => {
        reject(new Error('Event acknowledgment timeout'));
      }, 10000);

      this.socket.emit(event, data, (response: any) => {
        clearTimeout(timeout);
        if (response?.error) {
          reject(new Error(response.error));
        } else {
          resolve(response);
        }
      });
    });
  }

  /**
   * Send a text message
   */
  async sendMessage(threadId: string, body: string, messageType = 'TEXT'): Promise<any> {
    return this.emitWithAck('sendMessage', { threadId, body, messageType });
  }

  /**
   * Send a media message
   */
  async sendMediaMessage(
    threadId: string,
    mediaUrl: string,
    mediaType: string,
    duration?: number
  ): Promise<any> {
    return this.emitWithAck('sendMediaMessage', {
      threadId,
      mediaUrl,
      mediaType,
      duration,
    });
  }

  /**
   * Initiate a call
   */
  callUser(params: {
    threadId: string;
    to: string;
    offer: RTCSessionDescriptionInit;
    callType: 'video' | 'audio';
    consultationId?: string;
  }): void {
    console.log('📞 Sending callUser event:', {
      threadId: params.threadId,
      to: params.to,
      callType: params.callType,
      consultationId: params.consultationId,
      offer: params.offer ? 'offer present' : 'no offer'
    });
    this.emit('callUser', params);
  }

  /**
   * Answer a call
   */
  answerCall(params: {
    to: string;
    answer: RTCSessionDescriptionInit;
    threadId: string;
    videoSessionId?: string;
  }): void {
    this.emit('answerCall', params);
  }

  /**
   * Reject a call
   */
  rejectCall(params: { to: string; threadId: string; videoSessionId?: string }): void {
    this.emit('rejectCall', params);
  }

  /**
   * End a call
   */
  endCall(params: { to: string; threadId: string; videoSessionId?: string }): void {
    this.emit('endCall', params);
  }

  /**
   * Cancel a call (before answer)
   */
  cancelCall(params: { to: string; threadId: string; videoSessionId?: string }): void {
    this.emit('cancelCall', params);
  }

  /**
   * Send ICE candidate
   */
  sendIceCandidate(params: {
    to: string;
    candidate: RTCIceCandidateInit;
    threadId: string;
  }): void {
    this.emit('iceCandidate', params);
  }

  /**
   * Send typing indicator
   */
  sendTyping(threadId: string): void {
    this.emit('typing', { threadId });
  }

  /**
   * Stop typing indicator
   */
  stopTyping(threadId: string): void {
    this.emit('stopTyping', { threadId });
  }

  /**
   * Send audio mute status
   */
  sendAudioMuteStatus(params: {
    to: string;
    threadId: string;
    isMuted: boolean;
  }): void {
    console.log('🔇 Sending audio mute status:', params);
    this.emit('audioMuteStatus', params);
  }

  /**
   * Send video mute status
   */
  sendVideoMuteStatus(params: {
    to: string;
    threadId: string;
    isMuted: boolean;
  }): void {
    console.log('📹 Sending video mute status:', params);
    this.emit('videoMuteStatus', params);
  }

  /**
   * Update user presence
   */
  updatePresence(status: 'online' | 'away' | 'busy' | 'offline'): void {
    this.emit('updatePresence', { status });
  }

  /**
   * Check if user is online before calling
   */
  async checkUserOnline(userId: string): Promise<boolean> {
    try {
      const response = await this.emitWithAck('checkUserOnline', { userId });
      return response?.isOnline || false;
    } catch (error) {
      console.error('Failed to check user online status:', error);
      return false;
    }
  }

  /**
   * Send missed call notification
   */
  sendMissedCallNotification(params: {
    to: string;
    callType: 'video' | 'audio';
    timestamp: Date;
  }): void {
    this.emit('missedCallNotification', params);
  }
  /**
   * Send a stream signal (direct video calling)
   */
  sendStreamSignal(data: any): void {
    this.emit('streamSignal', data);
  }

  /**
   * Listen for stream signals
   */
  onStreamSignal(callback: (data: any) => void): void {
    this.on('streamSignal', callback);
  }

  /**
   * Remove stream signal listener
   */
  offStreamSignal(callback?: (data: any) => void): void {
    this.off('streamSignal', callback);
  }
}

// Export singleton instance
export const socketService = new SocketService();
export default socketService;

