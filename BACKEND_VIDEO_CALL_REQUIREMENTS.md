# Backend Requirements for Video Call System

## Overview
This document outlines the backend socket events and API endpoints required to support the enhanced video calling system with proper edge case handling, missed calls, and presence tracking.

## Socket Events to Handle

### 1. Call-Related Events

#### Client → Server Events

##### `callUser`
Initiates a video/audio call to another user.
```typescript
{
  threadId: string;
  to: string; // recipient user ID
  offer: RTCSessionDescriptionInit;
  callType: 'video' | 'audio';
}
```
**Server Actions:**
- Check if recipient is online
- If online: Forward call to recipient with `incomingCall` event
- If offline: Create missed call notification and send push notification
- Emit `callFailed` back to caller if recipient is unavailable

##### `answerCall`
Accepts an incoming call.
```typescript
{
  to: string; // caller user ID
  answer: RTCSessionDescriptionInit;
  threadId: string;
}
```
**Server Actions:**
- Forward answer to caller with `callAnswered` event

##### `rejectCall`
Rejects an incoming call.
```typescript
{
  to: string; // caller user ID
  threadId: string;
}
```
**Server Actions:**
- Forward rejection to caller with `callRejected` event
- Create missed call notification for caller

##### `endCall`
Ends an active call.
```typescript
{
  to: string; // other party user ID
  threadId: string;
}
```
**Server Actions:**
- Forward end call event to the other party with `endCall` event
- Update call duration in database if tracked

##### `cancelCall`
Cancels a call before it's answered (caller cancels).
```typescript
{
  to: string; // recipient user ID
  threadId: string;
}
```
**Server Actions:**
- Forward cancellation to recipient with `callCancelled` event
- Remove any pending call notifications

##### `iceCandidate`
Exchanges ICE candidates for WebRTC connection.
```typescript
{
  to: string;
  candidate: RTCIceCandidateInit;
  threadId: string;
}
```
**Server Actions:**
- Forward ICE candidate to recipient

##### `audioMuteStatus`
Notifies remote peer about audio mute/unmute.
```typescript
{
  to: string;
  threadId: string;
  isMuted: boolean;
}
```
**Server Actions:**
- Forward to recipient with `audioMuteStatus` event

##### `videoMuteStatus`
Notifies remote peer about video on/off.
```typescript
{
  to: string;
  threadId: string;
  isMuted: boolean;
}
```
**Server Actions:**
- Forward to recipient with `videoMuteStatus` event

##### `checkUserOnline`
Checks if a user is currently online.
```typescript
{
  userId: string;
}
```
**Server Response:**
```typescript
{
  isOnline: boolean;
  lastSeen?: Date;
}
```

##### `missedCallNotification`
Sends a missed call notification to an offline user.
```typescript
{
  to: string;
  callType: 'video' | 'audio';
  timestamp: Date;
}
```
**Server Actions:**
- Create notification in database
- Send push notification if user has notifications enabled

#### Server → Client Events

##### `incomingCall`
Notifies a user of an incoming call.
```typescript
{
  from: string; // caller user ID
  fromUser: {
    id: string;
    email: string;
    role: string;
    firstName?: string;
    lastName?: string;
  };
  offer: RTCSessionDescriptionInit;
  callType: 'video' | 'audio';
  threadId: string;
}
```

##### `callAnswered`
Notifies caller that the call was answered.
```typescript
{
  answer: RTCSessionDescriptionInit;
  from: string; // answerer user ID
}
```

##### `callRejected`
Notifies caller that the call was rejected.
```typescript
{
  from: string; // rejecter user ID
  reason: string;
}
```

##### `callCancelled`
Notifies recipient that caller cancelled the call.
```typescript
{
  from: string; // caller user ID
  threadId: string;
}
```

##### `endCall`
Notifies user that the other party ended the call.
```typescript
{
  from: string;
  threadId: string;
}
```

##### `callFailed`
Notifies caller that the call failed to connect.
```typescript
{
  message: string;
  to: string;
}
```

##### `audioMuteStatus`
Notifies user about remote peer's audio status.
```typescript
{
  from: string;
  isMuted: boolean;
  threadId: string;
}
```

##### `videoMuteStatus`
Notifies user about remote peer's video status.
```typescript
{
  from: string;
  isMuted: boolean;
  threadId: string;
}
```

### 2. Presence Events

##### Client → Server: `updatePresence`
Updates user's online status.
```typescript
{
  status: 'online' | 'away' | 'busy' | 'offline';
}
```

##### Client → Server: `getPresenceStatus`
Gets presence status for a specific user.
```typescript
{
  targetUserId: string;
}
```
**Server Response:**
```typescript
{
  success: boolean;
  isOnline: boolean;
  lastSeen: Date | null;
}
```

##### Server → Client: `userPresenceChanged`
Notifies clients when a user's presence changes.
```typescript
{
  userId: string;
  isOnline: boolean;
  lastSeen: Date;
}
```

## Database Schema Requirements

### Notifications Table
```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  type VARCHAR(50) NOT NULL, -- 'MISSED_CALL', 'reminder', 'result', etc.
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  metadata JSONB, -- Additional data like caller info, call type
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at);
```

### User Presence Tracking
Add to users table or create separate presence table:
```sql
ALTER TABLE users ADD COLUMN is_online BOOLEAN DEFAULT FALSE;
ALTER TABLE users ADD COLUMN last_seen TIMESTAMP;
ALTER TABLE users ADD COLUMN presence_status VARCHAR(20) DEFAULT 'offline';

-- OR create separate table for better performance:
CREATE TABLE user_presence (
  user_id UUID PRIMARY KEY REFERENCES users(id),
  is_online BOOLEAN DEFAULT FALSE,
  last_seen TIMESTAMP,
  status VARCHAR(20) DEFAULT 'offline',
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Call History (Optional but Recommended)
```sql
CREATE TABLE call_history (
  id UUID PRIMARY KEY,
  caller_id UUID NOT NULL REFERENCES users(id),
  recipient_id UUID NOT NULL REFERENCES users(id),
  thread_id UUID REFERENCES threads(id),
  call_type VARCHAR(10) NOT NULL, -- 'video' or 'audio'
  status VARCHAR(20) NOT NULL, -- 'completed', 'missed', 'rejected', 'cancelled'
  duration_seconds INTEGER, -- NULL if not answered
  started_at TIMESTAMP NOT NULL,
  ended_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_call_history_caller ON call_history(caller_id);
CREATE INDEX idx_call_history_recipient ON call_history(recipient_id);
CREATE INDEX idx_call_history_status ON call_history(status);
```

## API Endpoints

### GET /api/v1/notifications
Returns paginated list of notifications for the authenticated user.

**Response:**
```typescript
{
  notifications: [
    {
      id: string;
      type: string;
      title: string;
      message: string;
      createdAt: string;
      isRead: boolean;
      metadata?: any;
    }
  ],
  meta: {
    unreadCount: number;
    total: number;
    page: number;
    limit: number;
  }
}
```

### PATCH /api/v1/notifications/:id/read
Marks a specific notification as read.

### PATCH /api/v1/notifications/read-all
Marks all notifications as read for the authenticated user.

### GET /api/v1/call-history
Returns call history for the authenticated user (optional feature).

**Query Parameters:**
- `page`: Page number
- `limit`: Items per page
- `type`: Filter by 'video' or 'audio'
- `status`: Filter by status ('completed', 'missed', 'rejected')

## Implementation Notes

### Presence Tracking
1. When a user connects via socket, set `is_online = true` and update `last_seen`
2. When a user disconnects, set `is_online = false` and update `last_seen`
3. Broadcast presence changes to relevant users (e.g., users in same threads)
4. Implement heartbeat mechanism to detect stale connections

### Missed Call Notifications
1. When a call is initiated to an offline user:
   - Create notification with type 'MISSED_CALL'
   - Include caller info and call type in metadata
   - Send push notification if configured
2. When a call is rejected:
   - Optional: Create notification for caller
3. Display missed calls with distinct icon in notification bell

### Connection Quality
Consider implementing:
- Connection quality monitoring
- Automatic reconnection logic
- ICE candidate gathering timeout handling
- Network quality indicators

## Testing Checklist

- [ ] Online user receives incoming call
- [ ] Offline user gets missed call notification
- [ ] Call rejection creates appropriate notification
- [ ] Call cancellation removes pending notifications
- [ ] Mute/unmute syncs between peers
- [ ] Video on/off syncs between peers
- [ ] End call properly terminates for both parties
- [ ] Presence updates correctly on connect/disconnect
- [ ] Last seen updates properly
- [ ] Notifications appear in bell dropdown
- [ ] Mark as read functionality works
- [ ] ICE candidates exchange properly

## Security Considerations

1. **Authorization**: Verify users are authorized to call each other (e.g., in same consultation)
2. **Rate Limiting**: Prevent call spam by limiting call frequency
3. **Validation**: Validate all socket event payloads
4. **Privacy**: Ensure presence info is only shared with authorized users
5. **Encryption**: Use TURN servers with authentication for secure WebRTC connections

## Environment Variables

Add to .env:
```env
# WebRTC TURN Server Configuration
TURN_SERVER_URL=turn:your-turn-server.com:3478
TURN_USERNAME=your-username
TURN_CREDENTIAL=your-credential

# Optional: Enable TURN-only mode for testing
DEBUG_TURN_ONLY=false
```
