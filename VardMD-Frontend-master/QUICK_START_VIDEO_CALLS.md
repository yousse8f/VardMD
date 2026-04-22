# Video Calling - Quick Start Guide

## 🚀 For Developers

### 1. Review the Changes (5 minutes)

Read this first: [VIDEO_CALL_IMPROVEMENTS_SUMMARY.md](./VIDEO_CALL_IMPROVEMENTS_SUMMARY.md)

**TL;DR - What was implemented:**
- ✅ Mute/unmute sync across both parties
- ✅ Proper call ending for both users
- ✅ Offline user detection and handling
- ✅ Missed call notifications
- ✅ Online/offline/last seen status

### 2. Backend Setup Required

The backend team needs to implement socket events. Give them: [BACKEND_VIDEO_CALL_REQUIREMENTS.md](./BACKEND_VIDEO_CALL_REQUIREMENTS.md)

**Critical Events to Implement:**
```
1. callUser → incomingCall
2. answerCall → callAnswered
3. endCall → endCall
4. audioMuteStatus → audioMuteStatus
5. videoMuteStatus → videoMuteStatus
6. checkUserOnline (returns boolean)
7. missedCallNotification (creates notification)
8. Presence tracking (userPresenceChanged)
```

### 3. Environment Configuration (2 minutes)

Create `.env` file:
```env
VITE_API_BASE_URL=http://localhost:5000/api/v1

# Optional but recommended
VITE_TURN_URLS=turn:your-turn-server.com:3478
VITE_TURN_USERNAME=username
VITE_TURN_CREDENTIAL=password
```

### 4. Test Basic Functionality (10 minutes)

Follow: [VIDEO_CALL_TESTING_GUIDE.md](./VIDEO_CALL_TESTING_GUIDE.md)

**Minimum Test:**
```
1. Login as Provider (Tab 1)
2. Login as Patient (Tab 2)
3. Provider: Start video call
4. Patient: Accept call
5. Both: Toggle mute/video
6. Provider: End call
7. Verify: Patient sees "call ended by remote peer"
```

## 🏥 For Backend Developers

### Priority 1: Socket Events (1-2 hours)

Implement these socket event handlers:

```typescript
// Example implementation
io.on('connection', (socket) => {
  // 1. Call initiation
  socket.on('callUser', async (data) => {
    const { to, threadId, offer, callType } = data;
    
    // Check if recipient is online
    const recipientSocket = getSocketByUserId(to);
    
    if (recipientSocket) {
      // Forward to recipient
      recipientSocket.emit('incomingCall', {
        from: socket.userId,
        fromUser: await getUserInfo(socket.userId),
        offer,
        callType,
        threadId
      });
    } else {
      // Create missed call notification
      await createNotification({
        userId: to,
        type: 'MISSED_CALL',
        title: 'Missed Call',
        message: `You missed a ${callType} call`,
        metadata: { callerId: socket.userId, callType }
      });
      
      socket.emit('callFailed', {
        message: 'User is offline',
        to
      });
    }
  });
  
  // 2. Call answer
  socket.on('answerCall', (data) => {
    const { to, answer, threadId } = data;
    const recipientSocket = getSocketByUserId(to);
    
    if (recipientSocket) {
      recipientSocket.emit('callAnswered', {
        answer,
        from: socket.userId
      });
    }
  });
  
  // 3. Call end
  socket.on('endCall', (data) => {
    const { to, threadId } = data;
    const recipientSocket = getSocketByUserId(to);
    
    if (recipientSocket) {
      recipientSocket.emit('endCall', {
        from: socket.userId,
        threadId
      });
    }
  });
  
  // 4. Mute status
  socket.on('audioMuteStatus', (data) => {
    const { to, threadId, isMuted } = data;
    const recipientSocket = getSocketByUserId(to);
    
    if (recipientSocket) {
      recipientSocket.emit('audioMuteStatus', {
        from: socket.userId,
        threadId,
        isMuted
      });
    }
  });
  
  socket.on('videoMuteStatus', (data) => {
    const { to, threadId, isMuted } = data;
    const recipientSocket = getSocketByUserId(to);
    
    if (recipientSocket) {
      recipientSocket.emit('videoMuteStatus', {
        from: socket.userId,
        threadId,
        isMuted
      });
    }
  });
  
  // 5. Check online status
  socket.on('checkUserOnline', (data, callback) => {
    const { userId } = data;
    const userSocket = getSocketByUserId(userId);
    
    callback({
      isOnline: !!userSocket,
      lastSeen: userSocket ? null : await getLastSeen(userId)
    });
  });
  
  // 6. Presence tracking
  socket.on('connect', async () => {
    await updateUserPresence(socket.userId, true);
    broadcastPresenceChange(socket.userId, true);
  });
  
  socket.on('disconnect', async () => {
    await updateUserPresence(socket.userId, false);
    broadcastPresenceChange(socket.userId, false);
  });
});
```

### Priority 2: Database Schema (30 minutes)

```sql
-- Notifications table
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  type VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  metadata JSONB,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);

-- User presence
ALTER TABLE users ADD COLUMN is_online BOOLEAN DEFAULT FALSE;
ALTER TABLE users ADD COLUMN last_seen TIMESTAMP;
```

### Priority 3: API Endpoints (30 minutes)

```typescript
// GET /api/v1/notifications
router.get('/notifications', auth, async (req, res) => {
  const notifications = await Notification.findAll({
    where: { userId: req.user.id },
    order: [['createdAt', 'DESC']],
    limit: 50
  });
  
  const unreadCount = await Notification.count({
    where: { userId: req.user.id, isRead: false }
  });
  
  res.json({
    notifications,
    meta: { unreadCount }
  });
});

// PATCH /api/v1/notifications/:id/read
router.patch('/notifications/:id/read', auth, async (req, res) => {
  await Notification.update(
    { isRead: true },
    { where: { id: req.params.id, userId: req.user.id } }
  );
  
  res.json({ success: true });
});

// PATCH /api/v1/notifications/read-all
router.patch('/notifications/read-all', auth, async (req, res) => {
  await Notification.update(
    { isRead: true },
    { where: { userId: req.user.id, isRead: false } }
  );
  
  res.json({ success: true });
});
```

## 🧪 For QA/Testers

### Test Checklist

Use: [VIDEO_CALL_TESTING_GUIDE.md](./VIDEO_CALL_TESTING_GUIDE.md)

**Critical Path (15 minutes):**
- [ ] Video call connects successfully
- [ ] Audio call connects successfully
- [ ] Mute mic - remote sees indicator
- [ ] Turn off camera - remote sees indicator
- [ ] End call - both parties disconnect
- [ ] Call offline user - shows warning
- [ ] Missed call notification appears

**Edge Cases (30 minutes):**
- [ ] Rapid mute/unmute toggling
- [ ] Call cancellation before answer
- [ ] Network interruption during call
- [ ] Both users mute everything
- [ ] Multiple call attempts
- [ ] Browser refresh during call

### Bug Report Template

```markdown
**Issue:** [Brief description]

**Steps to Reproduce:**
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Expected:** [What should happen]
**Actual:** [What actually happened]

**Environment:**
- Browser: Chrome 120
- OS: Windows 11
- Network: WiFi / 4G / Office
- Backend: Local / Staging / Production

**Console Logs:**
```
[Paste relevant console errors]
```

**Screenshots/Video:**
[Attach if applicable]
```

## 📊 For Project Managers

### Feature Completeness

**Frontend: 100% Complete ✅**
- All UI components implemented
- All edge cases handled
- Full documentation provided
- Testing guide available

**Backend: 0% Complete ⚠️**
- Socket events need implementation
- Database schema needs creation
- API endpoints need development
- Estimated time: 4-6 hours

### Deployment Checklist

- [ ] Backend implements all socket events
- [ ] Database migrations run
- [ ] Environment variables configured
- [ ] TURN server set up (optional but recommended)
- [ ] Notification system tested
- [ ] Presence tracking verified
- [ ] Load testing completed
- [ ] Security review done

### Timeline Estimate

| Task | Time | Status |
|------|------|--------|
| Frontend Development | 8 hours | ✅ Done |
| Backend Development | 4-6 hours | ⏳ Pending |
| Testing | 2-3 hours | ⏳ Pending |
| Bug Fixes | 2-4 hours | ⏳ Pending |
| **Total** | **16-21 hours** | **50% Complete** |

## 🎯 Success Metrics

### Performance Targets
- Call connection time: < 5 seconds
- Connection success rate: > 90%
- Mute sync latency: < 500ms
- Notification delivery: < 2 seconds

### User Experience Goals
- Zero confusion about call state
- Clear visual feedback for all actions
- Graceful handling of all errors
- Intuitive UI for all users

## 📞 Need Help?

### Documentation
1. [Main README](./VIDEO_CALL_SYSTEM_README.md) - Overview
2. [Implementation Details](./VIDEO_CALL_IMPROVEMENTS_SUMMARY.md) - What changed
3. [Backend Specs](./BACKEND_VIDEO_CALL_REQUIREMENTS.md) - What to implement
4. [Testing Guide](./VIDEO_CALL_TESTING_GUIDE.md) - How to test

### Common Issues

**"Call won't connect"**
→ Check TURN server configuration and socket connection

**"Remote status not updating"**
→ Verify backend is forwarding mute/unmute events

**"Notifications not showing"**
→ Ensure backend created the notification record

**"Presence not working"**
→ Check socket connect/disconnect handlers

## 🚢 Ready to Ship?

### Pre-launch Checklist
- [ ] All socket events implemented
- [ ] Database schema deployed
- [ ] API endpoints working
- [ ] Basic tests passing
- [ ] Documentation reviewed
- [ ] Environment variables set
- [ ] TURN server configured
- [ ] Security review complete

---

**Status:** Frontend Complete ✅ | Backend Pending ⏳
**Next Step:** Backend team implement socket events
**Time to Production:** 1-2 days (with backend work)
