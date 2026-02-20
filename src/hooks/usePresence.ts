import { useState, useEffect } from 'react';
import socketService from '../services/socketService';

interface PresenceState {
    isOnline: boolean;
    lastSeen: Date | null;
}

/**
 * Hook to track and manage user presence (online/offline status and last seen)
 * @param userId - The user ID to track presence for
 * @returns Object containing isOnline status and lastSeen timestamp
 */
export function usePresence(userId: string | undefined): PresenceState {
    const [presence, setPresence] = useState<PresenceState>({
        isOnline: false,
        lastSeen: null,
    });

    useEffect(() => {
        if (!userId || !socketService.isConnected()) {
            return;
        }

        // Handler for presence change events
        const handlePresenceChanged = (data: {
            userId: string;
            isOnline: boolean;
            lastSeen: string | Date;
        }) => {
            // Only update if this event is for the user we're tracking
            if (data.userId === userId) {
                setPresence({
                    isOnline: data.isOnline,
                    lastSeen: data.lastSeen ? new Date(data.lastSeen) : null,
                });
            }
        };

        // Listen for presence change events
        socketService.on('userPresenceChanged', handlePresenceChanged);

        // Request initial presence status using emitWithAck (emit doesn't support callbacks)
        // Note: This will timeout if backend hasn't implemented getPresenceStatus event
        socketService.emitWithAck('getPresenceStatus', { targetUserId: userId })
            .then((response: any) => {
                console.log('📍 Presence status received for', userId, ':', response);
                if (response?.success) {
                    setPresence({
                        isOnline: response.isOnline || false,
                        lastSeen: response.lastSeen ? new Date(response.lastSeen) : null,
                    });
                }
            })
            .catch((error) => {
                // Silently fail if backend hasn't implemented presence yet
                // Presence will still update via userPresenceChanged events when implemented
                console.warn('⚠️ Presence status not available (backend not implemented):', error.message);
            });

        // Cleanup listener on unmount or when userId changes
        return () => {
            socketService.off('userPresenceChanged', handlePresenceChanged);
        };
    }, [userId]);

    return presence;
}
