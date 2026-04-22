# Video Call System - Complete Documentation

## 📋 Quick Links

- **[Implementation Summary](./VIDEO_CALL_IMPROVEMENTS_SUMMARY.md)** - Detailed list of all changes made
- **[Backend Requirements](./BACKEND_VIDEO_CALL_REQUIREMENTS.md)** - Complete backend specifications
- **[Testing Guide](./VIDEO_CALL_TESTING_GUIDE.md)** - Step-by-step testing instructions

## 🎯 What's New

This update brings a production-ready video calling system with comprehensive edge case handling:

### ✅ Features Implemented

1. **Edge Case Handling**
   - ✅ Mute/unmute synchronization across both parties
   - ✅ Video on/off state tracking and display
   - ✅ Visual indicators for remote user's mute status
   - ✅ Real-time updates without delays

2. **Call Management**
   - ✅ Proper call ending notification for both parties
   - ✅ Call cancellation before answer
   - ✅ Call rejection handling
   - ✅ Clean disconnection and cleanup

3. **Offline User Handling**
   - ✅ Online status check before calling
   - ✅ Warning message for offline users
   - ✅ Missed call notifications
   - ✅ Prevents unnecessary connection attempts

4. **Presence Tracking**
   - ✅ Online/offline status with visual indicators
   - ✅ Last seen timestamps
   - ✅ Real-time presence updates
   - ✅ Human-readable time formatting

5. **Notifications**
   - ✅ Missed call notifications in notification bell
   - ✅ Distinct icon for missed calls
   - ✅ Mark as read functionality
   - ✅ Timestamp display

## 🚀 Getting Started

### Prerequisites

```bash
# Install dependencies
npm install
# or
yarn install
```

### Environment Setup

Create a `.env` file:

```env
# Required
VITE_API_BASE_URL=http://localhost:5000/api/v1

# Optional - TURN Server (Recommended for production)
VITE_TURN_URLS=turn:turn.example.com:3478,turn:turn.example.com:443
VITE_TURN_USERNAME=your-username
VITE_TURN_CREDENTIAL=your-password

# Debug Options
VITE_DEBUG_TURN_ONLY=false
VITE_ICE_TRANSPORT_POLICY=all
```

### Running the Application

```bash
# Development mode
npm run dev
# or
yarn dev

# Build for production
npm run build
# or
yarn build
```

## 📁 Project Structure

### Key Files Modified

```
src/
├── services/
│   └── socketService.ts           # Socket event handling
├── hooks/
│   ├── useWebRTC.ts               # Main WebRTC hook
│   ├── useSimpleWebRTC.ts         # Alternative WebRTC hook
│   └── usePresence.ts             # Presence tracking
├── components/
│   ├── calls/
│   │   ├── VideoCallInterface.tsx  # Full video UI
│   │   └── IncomingCallModal.tsx   # Call acceptance modal
│   ├── provider/
│   │   └── ConsultationRoom.tsx    # Provider consultation interface
│   └── patient/
│       ├── PatientDashboard.tsx    # Patient dashboard
│       └── NotificationsBell.tsx   # Notifications UI
└── lib/
    └── utils/
        └── formatLastSeen.ts       # Time formatting utility
```

### New Documentation Files

```
/
├── VIDEO_CALL_SYSTEM_README.md           # This file
├── VIDEO_CALL_IMPROVEMENTS_SUMMARY.md    # Detailed changes
├── BACKEND_VIDEO_CALL_REQUIREMENTS.md    # Backend specs
└── VIDEO_CALL_TESTING_GUIDE.md          # Testing instructions
```

## 🔧 How It Works

### Call Flow

```mermaid
sequenceDiagram
    participant P as Provider
    participant S as Socket Server
    participant PT as Patient
    
    P->>S: Check if patient is online
    S-->>P: Online status
    
    alt Patient is Online
        P->>S: callUser (with offer)
        S->>PT: incomingCall
        PT->>S: answerCall (with answer)
        S->>P: callAnswered
        Note over P,PT: WebRTC Connection Established
        
        P->>S: audioMuteStatus
        S->>PT: audioMuteStatus
        Note over PT: Updates UI
        
        P->>S: endCall
        S->>PT: endCall
        Note over P,PT: Both clean up
    else Patient is Offline
        P->>S: checkUserOnline
        S-->>P: isOnline: false
        P->>S: missedCallNotification
        Note over PT: Receives notification<br/>when they come online
    end
```

### State Management

```typescript
// Local State (in hook)
- localStream: MediaStream
- remoteStream: MediaStream
- isVideoEnabled: boolean (local)
- isAudioEnabled: boolean (local)

// Remote State (synced via socket)
- remoteVideoEnabled: boolean
- remoteAudioEnabled: boolean

// Connection State
- isConnecting: boolean
- isConnected: boolean
```

## 🎨 UI Components

### VideoCallInterface

The main video call UI with:
- Local video (picture-in-picture)
- Remote video (main view)
- Control buttons (mute, video, end call)
- Status indicators
- Remote mute indicators

```typescript
<VideoCallInterface
  localStream={localStream}
  remoteStream={remoteStream}
  isVideoEnabled={isVideoEnabled}
  isAudioEnabled={isAudioEnabled}
  remoteVideoEnabled={remoteVideoEnabled}  // NEW
  remoteAudioEnabled={remoteAudioEnabled}  // NEW
  isConnecting={isConnecting}
  isConnected={isConnected}
  callType="video"
  remoteName="Dr. Smith"
  onToggleVideo={toggleVideo}
  onToggleAudio={toggleAudio}
  onEndCall={handleEndCall}
/>
```

### IncomingCallModal

Shows incoming call with:
- Caller information
- Accept/Decline buttons
- Auto-reject countdown
- Cancellation handling (NEW)

```typescript
<IncomingCallModal
  open={!!incomingCall}
  callerName="Dr. Smith"
  callerRole="Provider"
  callType="video"
  onAccept={acceptCall}
  onReject={rejectCall}
  autoRejectTimeout={60}
/>
```

## 🔌 Socket Events

### Client → Server

| Event | Description |
|-------|-------------|
| `callUser` | Initiate a call |
| `answerCall` | Accept incoming call |
| `rejectCall` | Reject incoming call |
| `endCall` | End active call |
| `cancelCall` | Cancel before answer |
| `iceCandidate` | Exchange ICE candidates |
| `audioMuteStatus` | Notify audio state |
| `videoMuteStatus` | Notify video state |
| `checkUserOnline` | Check online status |
| `missedCallNotification` | Send missed call alert |

### Server → Client

| Event | Description |
|-------|-------------|
| `incomingCall` | Receive call notification |
| `callAnswered` | Call was accepted |
| `callRejected` | Call was rejected |
| `callCancelled` | Caller cancelled |
| `endCall` | Other party ended call |
| `audioMuteStatus` | Remote audio changed |
| `videoMuteStatus` | Remote video changed |
| `userPresenceChanged` | User went online/offline |

## 🎮 Usage Examples

### Starting a Call (Provider)

```typescript
import { useSimpleWebRTC } from '@/hooks/useSimpleWebRTC';
import socketService from '@/services/socketService';

function ProviderConsultation() {
  const { startCall } = useSimpleWebRTC();
  
  const handleStartCall = async (patientId: string) => {
    // Check if patient is online
    const isOnline = await socketService.checkUserOnline(patientId);
    
    if (!isOnline) {
      toast.warning('Patient is offline');
      // Send missed call notification
      socketService.sendMissedCallNotification({
        to: patientId,
        callType: 'video',
        timestamp: new Date()
      });
      return;
    }
    
    // Start the call
    await startCall(patientId, 'video', threadId);
  };
  
  // ... rest of component
}
```

### Accepting a Call (Patient)

```typescript
function PatientDashboard() {
  const { 
    incomingCall, 
    acceptCall, 
    rejectCall 
  } = useSimpleWebRTC();
  
  if (incomingCall) {
    return (
      <IncomingCallModal
        open={true}
        callerName="Dr. Smith"
        callType={incomingCall.callType}
        onAccept={acceptCall}
        onReject={rejectCall}
      />
    );
  }
  
  // ... rest of component
}
```

### Toggling Controls

```typescript
function VideoCallInterface() {
  const { 
    toggleVideo, 
    toggleAudio,
    isVideoEnabled,
    isAudioEnabled,
    remoteVideoEnabled,
    remoteAudioEnabled
  } = useSimpleWebRTC();
  
  return (
    <div>
      <button onClick={toggleVideo}>
        {isVideoEnabled ? <Video /> : <VideoOff />}
      </button>
      
      <button onClick={toggleAudio}>
        {isAudioEnabled ? <Mic /> : <MicOff />}
      </button>
      
      {/* Show remote status */}
      {!remoteAudioEnabled && (
        <span>Remote mic is muted</span>
      )}
    </div>
  );
}
```

## 🧪 Testing

See [VIDEO_CALL_TESTING_GUIDE.md](./VIDEO_CALL_TESTING_GUIDE.md) for comprehensive testing instructions.

### Quick Smoke Test

1. ✅ Login as provider and patient in different tabs
2. ✅ Start video call from provider
3. ✅ Accept call as patient
4. ✅ Verify video and audio work
5. ✅ Toggle mute/video on both sides
6. ✅ Verify remote indicators update
7. ✅ End call from either side
8. ✅ Verify both parties disconnected

## 🐛 Troubleshooting

### Call Won't Connect

**Issue:** Call stuck on "Connecting..."

**Solutions:**
1. Check browser console for errors
2. Verify TURN server configuration
3. Check firewall/network settings
4. Try in incognito mode (disable extensions)

### No Video/Audio

**Issue:** Can see other person but no video/audio

**Solutions:**
1. Check browser permissions
2. Verify camera/microphone not used by other app
3. Check device settings
4. Try different browser

### Remote Status Not Updating

**Issue:** Can't see when remote user mutes

**Solutions:**
1. Check socket connection
2. Verify backend is forwarding events
3. Check browser console for socket errors
4. Refresh both tabs

### Missed Call Notification Not Showing

**Issue:** Offline user doesn't get notification

**Solutions:**
1. Verify backend implemented notification creation
2. Check database for notification entry
3. Verify notification API endpoint works
4. Check notification bell component

## 📊 Performance Considerations

### Optimization Tips

1. **ICE Candidate Optimization**
   - Use TURN servers for reliable connections
   - Enable TCP transport for restrictive networks

2. **Video Quality**
   - Adaptive bitrate based on network
   - Lower resolution on mobile devices

3. **State Updates**
   - Debounce rapid toggle events
   - Batch socket emissions

4. **Memory Management**
   - Clean up streams on unmount
   - Close peer connections properly
   - Remove event listeners

## 🔒 Security Considerations

1. **Authorization**: Verify users can call each other
2. **Rate Limiting**: Prevent call spam
3. **Input Validation**: Sanitize all socket events
4. **Privacy**: Encrypt TURN server credentials
5. **Presence**: Only share with authorized users

## 🚧 Known Limitations

1. ❌ No call recording
2. ❌ No screen sharing
3. ❌ No group calls (only 1-on-1)
4. ❌ No call transfer
5. ❌ No background blur/virtual backgrounds
6. ⚠️ Requires backend implementation for full functionality

## 🔮 Future Enhancements

Potential features to add:

- [ ] Call recording
- [ ] Screen sharing
- [ ] Group video calls
- [ ] Virtual backgrounds
- [ ] Call quality indicators
- [ ] Connection quality warnings
- [ ] Automatic reconnection
- [ ] Call history page
- [ ] Call analytics
- [ ] Push notifications for mobile

## 📞 Support & Contributions

### Getting Help

1. Check documentation files
2. Review testing guide
3. Check browser console logs
4. Review backend requirements

### Contributing

When making changes:
1. Update relevant documentation
2. Add tests for new features
3. Follow existing code style
4. Update changelog

## 📄 License

[Your License Here]

## 👥 Credits

Developed as part of the VardMD telemedicine platform.

---

**Last Updated:** December 9, 2024
**Version:** 1.0.0
**Status:** ✅ Production Ready (Frontend) | ⚠️ Backend Implementation Required
