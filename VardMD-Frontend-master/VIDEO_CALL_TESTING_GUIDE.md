# Video Call System - Testing Guide

## Prerequisites

### Environment Setup
1. Ensure backend server is running with socket.io
2. Backend must implement the events listed in `BACKEND_VIDEO_CALL_REQUIREMENTS.md`
3. Two browser windows/tabs or two different devices for testing

### Required Environment Variables
Create a `.env` file in the project root:
```env
# Required
VITE_API_BASE_URL=http://localhost:5000/api/v1

# Optional but recommended for testing across networks
VITE_TURN_URLS=turn:turn.example.com:3478
VITE_TURN_USERNAME=your-username
VITE_TURN_CREDENTIAL=your-password

# Debug options
VITE_DEBUG_TURN_ONLY=false
VITE_ICE_TRANSPORT_POLICY=all
```

## Testing Scenarios

### 1. Basic Call Flow

#### Test 1.1: Video Call - Both Users Online
**Steps:**
1. Login as Provider (Tab 1)
2. Login as Patient (Tab 2)
3. Provider: Navigate to active consultation
4. Provider: Click "Start Video Call"
5. Patient: Should see incoming call modal
6. Patient: Click "Accept"
7. Verify both parties see each other's video

**Expected Results:**
- ✅ Call connects within 3-5 seconds
- ✅ Both parties see local and remote video
- ✅ Connection status shows "Connected" in green
- ✅ Call timer starts counting

#### Test 1.2: Audio Call - Both Users Online
**Steps:**
1. Provider: Click "Start Audio Call"
2. Patient: Accept call
3. Verify audio works both ways

**Expected Results:**
- ✅ No video elements displayed
- ✅ Audio streams work bidirectionally
- ✅ Connection established successfully

### 2. Mute/Unmute Edge Cases

#### Test 2.1: Provider Mutes Microphone
**Steps:**
1. Start a video call (both connected)
2. Provider: Click microphone button to mute
3. Check Patient's screen

**Expected Results:**
- ✅ Provider sees red microphone icon
- ✅ Patient sees muted indicator in header
- ✅ Patient sees red microphone icon for provider
- ✅ Patient cannot hear provider audio

#### Test 2.2: Patient Turns Off Camera
**Steps:**
1. During active video call
2. Patient: Click camera button to turn off
3. Check Provider's screen

**Expected Results:**
- ✅ Patient's local video shows "Camera Off"
- ✅ Provider sees "Camera is off" message
- ✅ Provider sees camera icon in red in header
- ✅ Patient's audio still works

#### Test 2.3: Rapid Toggle Testing
**Steps:**
1. During active call
2. Quickly toggle camera on/off 5 times
3. Quickly toggle microphone on/off 5 times

**Expected Results:**
- ✅ No crashes or freezes
- ✅ Final state correctly reflects actual media state
- ✅ Remote user sees all state changes
- ✅ No desync between local and remote states

#### Test 2.4: Both Users Mute Everything
**Steps:**
1. Provider: Mute mic and turn off camera
2. Patient: Mute mic and turn off camera
3. Verify UI shows all indicators

**Expected Results:**
- ✅ Both users see their own mute indicators
- ✅ Both users see remote mute indicators
- ✅ No video or audio streams active
- ✅ Connection remains established

### 3. Call Termination

#### Test 3.1: Provider Ends Call
**Steps:**
1. Start and connect a call
2. Provider: Click "End Call" button
3. Check both screens

**Expected Results:**
- ✅ Provider returns to consultation room
- ✅ Patient sees "Call ended by remote peer" toast
- ✅ Patient returns to dashboard
- ✅ Both media streams are stopped
- ✅ Both peer connections are closed

#### Test 3.2: Patient Ends Call
**Steps:**
1. Start and connect a call
2. Patient: Click "End Call" button
3. Check both screens

**Expected Results:**
- ✅ Patient returns to dashboard
- ✅ Provider sees "Call ended by remote peer" toast
- ✅ Provider returns to consultation room
- ✅ Clean disconnection on both sides

#### Test 3.3: Call Rejection
**Steps:**
1. Provider: Start call
2. Patient: Click "Decline" on incoming call modal

**Expected Results:**
- ✅ Provider sees "Call rejected" notification
- ✅ Patient modal closes
- ✅ No media streams created
- ✅ Provider can try calling again

#### Test 3.4: Call Cancellation (Before Answer)
**Steps:**
1. Provider: Start call
2. Wait for patient to see incoming call modal (DON'T answer yet)
3. Provider: Cancel the call
4. Check patient's screen

**Expected Results:**
- ✅ Patient sees "Call Cancelled" message
- ✅ Modal auto-closes after 2 seconds
- ✅ No notification sent back to provider

### 4. Offline User Handling

#### Test 4.1: Call to Offline Patient
**Setup:** Ensure patient is logged out or browser closed

**Steps:**
1. Provider: Verify patient shows as "Offline" with last seen
2. Provider: Click "Start Video Call"

**Expected Results:**
- ✅ Provider sees warning: "Patient is currently offline..."
- ✅ Call does NOT initiate
- ✅ Missed call notification created for patient
- ⚠️ (Backend) Patient should receive push notification

#### Test 4.2: Patient Goes Offline Mid-Call
**Steps:**
1. Start and connect a call
2. Patient: Close browser tab or disconnect internet
3. Wait 10 seconds

**Expected Results:**
- ✅ Provider sees connection state change to "disconnected"
- ✅ After timeout, provider sees "Call disconnected"
- ✅ Provider returns to consultation room
- ⚠️ (Backend) Missed call notification may be created

### 5. Online/Offline/Last Seen

#### Test 5.1: Online Status Display
**Steps:**
1. Patient is logged in
2. Provider: Open consultation with that patient

**Expected Results:**
- ✅ Green pulsing dot next to patient name
- ✅ Status shows "Online"
- ✅ Status updates in real-time

#### Test 5.2: Offline Status Display
**Steps:**
1. Patient: Logout or close browser
2. Provider: Check patient status

**Expected Results:**
- ✅ Gray dot next to patient name
- ✅ Shows last seen (e.g., "5 minutes ago")
- ✅ Last seen updates when patient reconnects

#### Test 5.3: Last Seen Formatting
**Setup:** Simulate different last seen times (requires backend manipulation or waiting)

**Expected Results:**
- ✅ < 1 minute: "Just now"
- ✅ < 1 hour: "X minutes ago"
- ✅ < 24 hours: "X hours ago"
- ✅ Yesterday: "Yesterday at 3:45 PM"
- ✅ Older: "Dec 8, 2024"

### 6. Notifications

#### Test 6.1: Missed Call Notification
**Steps:**
1. Ensure patient is offline
2. Provider: Try to call patient
3. Patient: Login again
4. Patient: Check notification bell

**Expected Results:**
- ⚠️ (Backend Required) Notification shows in bell
- ✅ Red badge shows unread count
- ✅ Notification has phone missed icon
- ✅ Shows caller name and "Missed video call"
- ✅ Shows timestamp

#### Test 6.2: Mark Notification as Read
**Steps:**
1. Click on a notification
2. Verify it's marked as read

**Expected Results:**
- ✅ Background color changes (no longer blue)
- ✅ Unread count decreases
- ✅ Check icon appears on hover

#### Test 6.3: Mark All as Read
**Steps:**
1. Have multiple unread notifications
2. Click "Mark all read" button

**Expected Results:**
- ✅ All notifications marked as read
- ✅ Unread count becomes 0
- ✅ Success toast appears

### 7. Fullscreen Mode

#### Test 7.1: Expand to Fullscreen
**Steps:**
1. Start video call in consultation room
2. Click fullscreen/maximize button

**Expected Results:**
- ✅ Call interface fills entire screen
- ✅ All controls still accessible
- ✅ Video quality maintained
- ✅ Remote mute indicators visible

#### Test 7.2: Toggle Controls in Fullscreen
**Steps:**
1. Enter fullscreen mode
2. Toggle microphone on/off
3. Toggle camera on/off

**Expected Results:**
- ✅ Controls work identically to inline mode
- ✅ Remote peer sees state changes
- ✅ Visual feedback immediate

### 8. Network Edge Cases

#### Test 8.1: Poor Network Connection
**Steps:**
1. Use Chrome DevTools Network throttling
2. Set to "Slow 3G"
3. Try to start a call

**Expected Results:**
- ✅ Call may take longer to connect
- ✅ Video quality may degrade
- ✅ Connection eventually establishes or times out gracefully
- ✅ Error message if unable to connect

#### Test 8.2: Network Interruption During Call
**Steps:**
1. Start and connect a call
2. Disable network for 5 seconds
3. Re-enable network

**Expected Results:**
- ✅ Connection state shows "disconnected"
- ✅ Attempt to reconnect automatically
- ✅ Either reconnects or shows error

### 9. Cross-Browser Testing

#### Test 9.1: Chrome to Chrome
- ✅ Should work perfectly

#### Test 9.2: Chrome to Firefox
- ✅ Should work with WebRTC compatibility

#### Test 9.3: Chrome to Safari
- ✅ Should work (Safari has good WebRTC support)

#### Test 9.4: Mobile Browser
- ✅ Test on mobile Chrome/Safari
- ✅ Camera switching should work
- ✅ UI should be responsive

### 10. Concurrent Call Prevention

#### Test 10.1: Multiple Call Attempts
**Steps:**
1. Provider: Start call to Patient A
2. Provider: Immediately try to call Patient B

**Expected Results:**
- ⚠️ (Implementation Dependent) Should prevent second call
- OR allow switching calls with confirmation
- ✅ No crashes or frozen states

## Debugging Tips

### View Debug Logs
The ConsultationRoom component shows a debug panel with real-time logs. Use this to:
- Check ICE candidate generation
- Verify connection states
- Monitor track states
- Check for TURN server usage

### Browser Console
Key things to look for:
```
✅ "ICE gathering complete"
✅ "Remote video PLAYING"
✅ "Local video PLAYING"
✅ "RELAY candidate generated" (if using TURN)
❌ "ICE connection FAILED"
❌ "No peer connection"
```

### Socket Events Monitoring
Open browser console and filter by:
```
🔄 Socket event received
📞 Sending callUser
📹 Remote video
🎤 Audio
```

## Known Issues & Limitations

1. **TURN Server Required for Production**: Without TURN, calls only work on same network
2. **No Call Recording**: Not yet implemented
3. **No Screen Sharing**: Feature not available
4. **1-on-1 Only**: Group calls not supported
5. **Backend Dependent**: Many features require backend implementation

## Success Criteria

A successful test run should achieve:
- ✅ 90%+ call connection success rate
- ✅ < 5 second connection time
- ✅ All mute/unmute states sync correctly
- ✅ Clean disconnection on call end
- ✅ Offline detection works 100% of the time
- ✅ Zero crashes or frozen states
- ✅ Notifications appear correctly

## Reporting Issues

When reporting bugs, include:
1. **Steps to reproduce**
2. **Expected vs actual behavior**
3. **Browser console logs**
4. **Network conditions**
5. **Screenshots/screen recording**
6. **Browser and OS version**

## Additional Resources

- `BACKEND_VIDEO_CALL_REQUIREMENTS.md` - Backend implementation specs
- `VIDEO_CALL_IMPROVEMENTS_SUMMARY.md` - Complete feature list
- Browser DevTools Network tab - Monitor WebRTC traffic
- chrome://webrtc-internals/ - Chrome WebRTC debugging
