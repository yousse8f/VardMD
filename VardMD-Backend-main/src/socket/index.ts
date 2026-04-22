// src/socket/index.ts
import jwt from 'jsonwebtoken';
import { Server, Socket } from 'socket.io';
import prisma from '../config/database';
import { config } from '../config/env';

interface AuthPayload {
    userId: string;
    email: string;
    role: string;
    tenantId: string;
    iat: number;
    exp: number;
}

export const setupSocket = (io: Server) => {
    // ========== AUTHENTICATION ==========
    io.use((socket: Socket, next) => {
        const token = socket.handshake.auth.token as string;

        console.log('🔍 Verifying token...');

        if (!token) {
            console.error('❌ No token provided');
            return next(new Error('Authentication error'));
        }

        try {
            const payload = jwt.verify(token, config.jwt.accessSecret) as AuthPayload;

            console.log('✅ Token verified:', {
                userId: payload.userId,
                email: payload.email,
                role: payload.role
            });

            (socket as any).user = {
                id: payload.userId,
                tenantId: payload.tenantId,
                email: payload.email,
                role: payload.role
            };

            next();
        } catch (err: any) {
            console.error('❌ JWT verify error:', err.message);
            next(new Error('Invalid token'));
        }
    });

    io.on('connection', async (socket: Socket) => {
        const user = (socket as any).user;
        const { id: userId, tenantId } = user;
        console.log(`✅ Socket.IO: User ${userId} connected`);

        // Update user status to online in DB
        try {
            await prisma.user.update({
                where: { id: userId },
                data: {
                    isOnline: true,
                    lastSeen: new Date(),
                    presenceStatus: 'online'
                }
            });
        } catch (err: any) {
            console.error('❌ Failed to update user status to online:', err.message);
        }

        // Join a room with the user's own ID for direct messaging/signaling
        await socket.join(userId);

        // ========== THREAD/ROOM MANAGEMENT ==========

        socket.on('joinThread', async (threadId: string) => {
            await socket.join(threadId);
            console.log(`📌 User ${userId} joined thread: ${threadId}`);

            const socketsInRoom = await io.in(threadId).allSockets();
            console.log(`👥 Total users in thread ${threadId}: ${socketsInRoom.size}`);

            // Notify others in the room
            socket.to(threadId).emit('userJoined', {
                userId,
                userName: user.email
            });

            socket.emit('threadJoined', { threadId, success: true });
        });

        socket.on('leaveThread', async (threadId: string) => {
            await socket.leave(threadId);
            console.log(`👋 User ${userId} left thread: ${threadId}`);

            socket.to(threadId).emit('userLeft', {
                userId,
                userName: user.email
            });
        });

        // ========== TEXT MESSAGES ==========

        socket.on('sendMessage', async ({ threadId, body, messageType = 'TEXT' }, callback) => {
            try {
                console.log(`📤 ${messageType} message from ${userId} to thread: ${threadId}`);

                const message = await prisma.chatMessage.create({
                    data: {
                        threadId,
                        senderUserId: userId,
                        messageType,
                        body,
                    },
                    include: {
                        sender: {
                            select: {
                                firstName: true,
                                lastName: true,
                                email: true,
                                profilePicture: true
                            }
                        }
                    },
                });

                // Broadcast to entire thread
                io.to(threadId).emit('newMessage', message);
                console.log(`✅ Message broadcasted to thread: ${threadId}`);

                callback?.({ success: true, message });
            } catch (err: any) {
                console.error('❌ Send message error:', err.message);
                callback?.({ error: err.message });
            }
        });

        // ========== FILE/MEDIA MESSAGES (Audio, Video, Image) ==========

        socket.on('sendMediaMessage', async ({ threadId, mediaUrl, mediaType, duration, thumbnail }, callback) => {
            try {
                console.log(`🎬 ${mediaType} message from ${userId} to thread: ${threadId}`);

                const message = await prisma.chatMessage.create({
                    data: {
                        threadId,
                        senderUserId: userId,
                        messageType: mediaType, // 'AUDIO', 'VIDEO', 'IMAGE', 'FILE'
                        body: mediaUrl,
                        fileUrl: mediaUrl,
                    },
                    include: {
                        sender: {
                            select: {
                                firstName: true,
                                lastName: true,
                                email: true,
                                profilePicture: true
                            }
                        }
                    },
                });

                io.to(threadId).emit('newMessage', message);
                console.log(`✅ ${mediaType} message sent to thread: ${threadId}`);

                callback?.({ success: true, message });
            } catch (err: any) {
                console.error('❌ Send media error:', err.message);
                callback?.({ error: err.message });
            }
        });

        // ========== TYPING INDICATORS ==========

        socket.on('typing', ({ threadId }) => {
            socket.to(threadId).emit('userTyping', {
                userId,
                userName: user.email
            });
        });

        socket.on('stopTyping', ({ threadId }) => {
            socket.to(threadId).emit('userStoppedTyping', {
                userId
            });
        });

        // ========== MESSAGE READ RECEIPTS ==========

        socket.on('messageRead', async ({ messageId, threadId }, callback) => {
            try {
                // Update message as read in database
                await prisma.chatMessage.update({
                    where: { id: messageId },
                    data: {
                        // Add your read receipt logic here
                        // e.g., readBy: { connect: { id: userId } }
                    }
                });

                // Notify sender
                socket.to(threadId).emit('messageReadReceipt', {
                    messageId,
                    readBy: userId
                });

                callback?.({ success: true });
            } catch (err: any) {
                console.error('❌ Message read error:', err.message);
                callback?.({ error: err.message });
            }
        });

        // ========== VIDEO/AUDIO CALL SIGNALING ==========

        // Initiate a call (video or audio)
        socket.on('callUser', async ({ threadId, to, offer, callType, consultationId }) => {
            console.log(`📞 callUser event: from ${userId} to ${to}, consultationId: ${consultationId}`);
            console.log(`📞 ${callType?.toUpperCase() || 'VIDEO'} call initiated from ${userId} to ${to}`);

            // In our architecture, users join a room with their own userId
            // We can emit to that room.

            // Check if user is "online" (in the room) to decide whether to send push notif or immediate event
            const sockets = await io.in(to).fetchSockets();
            const isOnline = sockets.length > 0;

            let videoSessionId: string | null = null;

            // Create VideoSession for recording if consultationId is provided
            if (consultationId) {
                try {
                    // Get the provider and member IDs from the consultation
                    const consultation = await prisma.consultation.findUnique({
                        where: { id: consultationId },
                        select: {
                            providerId: true,
                            memberId: true,
                        }
                    });

                    if (consultation) {
                        // Create the video session for recording
                        const videoSession = await prisma.videoSession.create({
                            data: {
                                consultationId,
                                providerId: consultation.providerId,
                                memberId: consultation.memberId,
                                providerJoinedAt: new Date(),
                            },
                        });
                        videoSessionId = videoSession.id;
                        console.log(`📹 VideoSession created: ${videoSessionId}`);

                        // Update consultation to indicate call type
                        await prisma.consultation.update({
                            where: { id: consultationId },
                            data: {
                                videoCall: callType === 'video',
                                audioCall: callType === 'audio',
                            },
                        });
                    }
                } catch (err: any) {
                    console.error('❌ Failed to create VideoSession:', err.message);
                    // Don't fail the call if session creation fails
                }
            } else {
                console.warn(`⚠️ callUser: No consultationId provided by ${userId}. Skipping VideoSession creation.`);
            }

            if (isOnline) {
                // User is online, send real-time notification
                io.to(to).emit('incomingCall', {
                    from: userId,
                    fromUser: {
                        id: userId,
                        email: user.email,
                        role: user.role,
                        firstName: (user as any).firstName,
                    },
                    offer,
                    callType, // 'video' or 'audio'
                    threadId,
                    videoSessionId, // Include videoSessionId for recording
                    consultationId
                });
                console.log(`✅ ${callType} call signal sent to ${to}${videoSessionId ? ` (session: ${videoSessionId})` : ''}`);

                // Also notify the caller about the videoSessionId
                if (videoSessionId) {
                    socket.emit('videoSessionCreated', {
                        videoSessionId,
                        consultationId
                    });
                }
            } else {
                // User is offline, create persistent notification
                try {
                    const caller = await prisma.user.findUnique({
                        where: { id: userId },
                        select: { firstName: true, lastName: true, email: true, role: true }
                    });

                    if (caller) {
                        const callerName = `${caller.firstName} ${caller.lastName}`.trim() || caller.email;

                        await prisma.notification.create({
                            data: {
                                userId: to,
                                type: 'MISSED_CALL',
                                title: 'Missed Call',
                                message: `You missed a ${callType} call from ${callerName}`,
                                metadata: {
                                    callerId: userId,
                                    callerName: callerName,
                                    callType: callType,
                                    timestamp: new Date().toISOString()
                                }
                            }
                        });

                        console.log(`✅ Created missed call notification for user ${to}`);
                    }

                    // If videoSession was created but user is offline, end it
                    if (videoSessionId) {
                        await prisma.videoSession.update({
                            where: { id: videoSessionId },
                            data: { endedAt: new Date() }
                        });
                    }
                } catch (err: any) {
                    console.error('❌ Failed to create offline notification:', err.message);
                }

                socket.emit('callFailed', {
                    message: 'User is offline',
                    to
                });
                console.log(`❌ User ${to} is offline (not in room ${to})`);
            }
        });

        // Answer a call
        socket.on('answerCall', async ({ to, answer, threadId, videoSessionId }) => {
            console.log(`✅ Call answered by ${userId} for ${to}`);

            // Update VideoSession with member join time
            if (videoSessionId) {
                try {
                    await prisma.videoSession.update({
                        where: { id: videoSessionId },
                        data: { memberJoinedAt: new Date() }
                    });
                    console.log(`📹 VideoSession ${videoSessionId} updated: member joined`);
                } catch (err: any) {
                    console.error('❌ Failed to update VideoSession on answer:', err.message);
                }
            }

            // Emit to the specific user room
            io.to(to).emit('callAnswered', {
                answer,
                from: userId,
                threadId,
                videoSessionId
            });
            console.log(`✅ Answer sent to ${to}`);
        });

        // ICE candidate exchange for WebRTC
        socket.on('iceCandidate', async ({ to, candidate, threadId }) => {
            // Emit to the specific user room
            io.to(to).emit('iceCandidate', {
                candidate,
                from: userId,
                threadId
            });
        });

        // Reject call
        socket.on('rejectCall', async ({ to, threadId, videoSessionId }) => {
            console.log(`❌ Call rejected by ${userId}`);

            // Update VideoSession with end time if call was rejected
            if (videoSessionId) {
                try {
                    await prisma.videoSession.update({
                        where: { id: videoSessionId },
                        data: { endedAt: new Date() }
                    });
                    console.log(`📹 VideoSession ${videoSessionId} ended (call rejected)`);
                } catch (err: any) {
                    console.error('❌ Failed to update VideoSession on reject:', err.message);
                }
            }

            io.to(to).emit('callRejected', {
                from: userId,
                reason: 'User declined',
                threadId,
                videoSessionId
            });
        });

        // End call
        socket.on('endCall', async ({ to, threadId, videoSessionId }) => {
            console.log(`📴 Call ended by ${userId}`);

            // Update VideoSession with end time
            if (videoSessionId) {
                try {
                    await prisma.videoSession.update({
                        where: { id: videoSessionId },
                        data: { endedAt: new Date() }
                    });
                    console.log(`📹 VideoSession ${videoSessionId} ended`);
                } catch (err: any) {
                    console.error('❌ Failed to update VideoSession on end:', err.message);
                }
            }

            io.to(to).emit('endCall', {
                from: userId,
                threadId,
                videoSessionId
            });
        });

        // Cancel call (caller cancels before answer)
        socket.on('cancelCall', async ({ to, threadId, videoSessionId }) => {
            console.log(`🚫 Call cancelled by ${userId}`);

            // Update VideoSession with end time if call was cancelled
            if (videoSessionId) {
                try {
                    await prisma.videoSession.update({
                        where: { id: videoSessionId },
                        data: { endedAt: new Date() }
                    });
                    console.log(`📹 VideoSession ${videoSessionId} ended (call cancelled)`);
                } catch (err: any) {
                    console.error('❌ Failed to update VideoSession on cancel:', err.message);
                }
            }

            io.to(to).emit('callCancelled', {
                from: userId,
                threadId,
                videoSessionId
            });
        });

        // Call status updates (ringing, connecting, etc.)
        socket.on('callStatus', async ({ to, status, threadId }) => {
            const sockets = await io.in(threadId).fetchSockets();
            const targetSocket = sockets.find(s => (s as any).user.id === to);

            if (targetSocket) {
                targetSocket.emit('callStatusUpdate', {
                    from: userId,
                    status // 'ringing', 'connecting', 'connected'
                });
            }
        });

        // ========== SCREEN SHARING ==========

        socket.on('startScreenShare', async ({ to, offer, threadId }) => {
            console.log(`🖥️ Screen share started by ${userId}`);

            const sockets = await io.in(threadId).fetchSockets();
            const targetSocket = sockets.find(s => (s as any).user.id === to);

            if (targetSocket) {
                targetSocket.emit('screenShareStarted', {
                    from: userId,
                    offer
                });
            }
        });

        socket.on('stopScreenShare', async ({ to, threadId }) => {
            console.log(`🖥️ Screen share stopped by ${userId}`);

            const sockets = await io.in(threadId).fetchSockets();
            const targetSocket = sockets.find(s => (s as any).user.id === to);

            if (targetSocket) {
                targetSocket.emit('screenShareStopped', {
                    from: userId
                });
            }
        });

        // ========== MUTE/UNMUTE SYNC ==========

        socket.on('audioMuteStatus', ({ to, threadId, isMuted }) => {
            console.log(`🎤 Audio mute status from ${userId}: ${isMuted}`);
            io.to(to).emit('audioMuteStatus', {
                from: userId,
                threadId,
                isMuted
            });
        });

        socket.on('videoMuteStatus', ({ to, threadId, isMuted }) => {
            console.log(`📷 Video mute status from ${userId}: ${isMuted}`);
            io.to(to).emit('videoMuteStatus', {
                from: userId,
                threadId,
                isMuted
            });
        });

        // ========== USER PRESENCE ==========

        socket.on('updatePresence', ({ status }) => {
            // Status: 'online', 'away', 'busy', 'offline'
            console.log(`👤 User ${userId} status: ${status}`);

            // Broadcast to all user's threads
            Array.from(socket.rooms).forEach(room => {
                if (room !== socket.id) {
                    socket.to(room).emit('userPresenceChanged', {
                        userId,
                        status
                    });
                }
            });
        });

        // ========== DELETE/EDIT MESSAGES ==========

        socket.on('deleteMessage', async ({ messageId, threadId }, callback) => {
            try {
                await prisma.chatMessage.update({
                    where: { id: messageId },
                    data: {
                        body: '[Message deleted]',
                        // Or: delete the message entirely
                    }
                });

                io.to(threadId).emit('messageDeleted', {
                    messageId,
                    deletedBy: userId
                });

                callback?.({ success: true });
            } catch (err: any) {
                console.error('❌ Delete message error:', err.message);
                callback?.({ error: err.message });
            }
        });

        socket.on('editMessage', async ({ messageId, newBody, threadId }, callback) => {
            try {
                const updatedMessage = await prisma.chatMessage.update({
                    where: { id: messageId },
                    data: {
                        body: newBody,
                        // Add edited flag/timestamp if needed
                    },
                    include: {
                        sender: {
                            select: {
                                firstName: true,
                                lastName: true
                            }
                        }
                    }
                });

                io.to(threadId).emit('messageEdited', updatedMessage);

                callback?.({ success: true, message: updatedMessage });
            } catch (err: any) {
                console.error('❌ Edit message error:', err.message);
                callback?.({ error: err.message });
            }
        });

        // ========== DIRECT VIDEO SIGNALING (REFERENCE PORT) ==========

        // This mirrors the 'message' event in the reference server/index.js
        socket.on('streamSignal', (data) => {
            try {
                // data is already an object in socket.io, no need to JSON.parse
                const { type, targetId, offer, answer, candidate } = data;

                // In reference: const { type, userId, targetId, offer, answer, candidate } = data;
                // Here 'userId' is the sender, which we already have as 'userId' from auth

                console.log(`📡 Signal '${type}' from ${userId} to ${targetId}`);

                switch (type) {
                    case 'register':
                        // Already handled by connection/auth, but we can acknowledge
                        socket.emit('streamSignal', { type: 'registered', userId });
                        break;

                    case 'offer':
                        if (targetId) {
                            // In reference: users[targetId].send(...)
                            // In socket.io: socket.to(targetId).emit(...) 
                            // Note: We need to ensure we are emitting to the socket ID or a room named after the user ID
                            // Our auth middleware sets up: socket.join(userId) ? No, let's check.
                            // If not, we should join a room with the user ID for easy addressing.

                            console.log(`Sending offer from ${userId} to ${targetId}`);

                            // We will assume users join a room with their own userId upon connection
                            // or we can find the socket. 
                            // Best practice in this app seems to be using rooms.
                            // Let's ensure the user joins their own ID room in the connection handler.

                            io.to(targetId).emit('streamSignal', {
                                type: 'offer',
                                offer,
                                senderId: userId
                            });
                        } else {
                            console.log(`Target user ${targetId} not provided for offer`);
                        }
                        break;

                    case 'answer':
                        if (targetId) {
                            console.log(`Sending answer from ${userId} to ${targetId}`);
                            io.to(targetId).emit('streamSignal', {
                                type: 'answer',
                                answer,
                                senderId: userId
                            });
                        } else {
                            console.log(`Target user ${targetId} not provided for answer`);
                        }
                        break;

                    case 'candidate':
                        if (targetId) {
                            console.log(`Sending candidate from ${userId} to ${targetId}`);
                            io.to(targetId).emit('streamSignal', {
                                type: 'candidate',
                                candidate,
                                senderId: userId
                            });
                        } else {
                            console.log(`Target user ${targetId} not provided for candidate`);
                        }
                        break;

                    default:
                        console.log('Unknown message type:', type);
                }
            } catch (error: any) {
                console.error('Error handling streamSignal:', error.message);
            }
        });

        // ========== DISCONNECT ==========

        socket.on('disconnect', async () => {
            console.log(`❌ User ${userId} disconnected`);

            // Update user status to offline in DB
            try {
                await prisma.user.update({
                    where: { id: userId },
                    data: {
                        isOnline: false,
                        lastSeen: new Date(),
                        presenceStatus: 'offline'
                    }
                });
            } catch (err: any) {
                console.error('❌ Failed to update user status to offline:', err.message);
            }

            // Notify all rooms
            Array.from(socket.rooms).forEach(room => {
                if (room !== socket.id) {
                    socket.to(room).emit('userDisconnected', {
                        userId
                    });
                    // Also emit presence change
                    socket.to(room).emit('userPresenceChanged', {
                        userId,
                        status: 'offline',
                        lastSeen: new Date()
                    });
                }
            });
        });

        // ========== PRESENCE REQUESTS ==========

        socket.on('getPresenceStatus', async ({ targetUserId }, callback) => {
            try {
                const user = await prisma.user.findUnique({
                    where: { id: targetUserId },
                    select: { isOnline: true, lastSeen: true, presenceStatus: true }
                });

                if (user) {
                    callback?.({
                        success: true,
                        isOnline: user.isOnline,
                        lastSeen: user.lastSeen,
                        status: user.presenceStatus
                    });
                } else {
                    callback?.({ success: false, error: 'User not found' });
                }
            } catch (err: any) {
                callback?.({ success: false, error: 'Database error' });
            }
        });

        socket.on('checkUserOnline', async ({ userId }, callback) => {
            // Option 1: Check in-memory socket rooms (fastest)
            const sockets = await io.in(userId).fetchSockets();
            const isOnline = sockets.length > 0;

            callback?.({ isOnline });
        });
    });
};