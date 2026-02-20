import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Socket } from 'socket.io-client';
import socketService from '../services/socketService';
import { getAuthToken } from '../lib/api/config';

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  connect: () => void;
  disconnect: () => void;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

interface SocketProviderProps {
  children: ReactNode;
}

export function SocketProvider({ children }: SocketProviderProps) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  const connect = () => {
    const token = getAuthToken();
    if (!token) {
      console.warn('⚠️ No auth token available for socket connection');
      return;
    }

    if (socketService.isConnected()) {
      console.log('✅ Socket already connected');
      setSocket(socketService.getSocket());
      setIsConnected(true);
      return;
    }

    console.log('🔌 Initializing socket connection...');
    const newSocket = socketService.connect(token);
    setSocket(newSocket);

    // Update connection status when socket connects/disconnects
    newSocket.on('connect', () => {
      console.log('✅ Socket connected in context');
      setIsConnected(true);
    });

    newSocket.on('disconnect', () => {
      console.log('❌ Socket disconnected in context');
      setIsConnected(false);
    });
  };

  const disconnect = () => {
    socketService.disconnect();
    setSocket(null);
    setIsConnected(false);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      // Don't disconnect on unmount, let the auth provider handle it
      // This allows socket to persist across component remounts
    };
  }, []);

  return (
    <SocketContext.Provider value={{ socket, isConnected, connect, disconnect }}>
      {children}
    </SocketContext.Provider>
  );
}

/**
 * Hook to use socket context
 */
export function useSocket(): SocketContextType {
  const context = useContext(SocketContext);
  if (context === undefined) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
}

/**
 * Hook to get socket service directly (for advanced usage)
 */
export function useSocketService() {
  return socketService;
}

export default SocketContext;

