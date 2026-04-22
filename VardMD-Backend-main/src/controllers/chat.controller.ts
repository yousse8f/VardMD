// src/ts/controllers/chat.controller.ts
import { Request, Response } from 'express';
import prisma from '../config/database';

export class ChatController {

    static async createOrGetThread(req: Request, res: Response) {
        const user = req.user!;
        const tenantId = user.tenantId;
        const { patientId, providerId, consultationId } = req.body;

        if (!patientId) {
            return res.status(400).json({ 
                success: false, 
                message: 'patientId is required' 
            });
        }

        try {
            console.log('🔍 Creating/getting thread:', { patientId, providerId, consultationId, tenantId });
            
            // Find member by userId (patientId is actually the user ID)
            // Try with tenantId first, then without if not found
            let member = await prisma.member.findFirst({
                where: {
                    userId: patientId,
                    tenantId
                }
            });

            // If not found with tenantId, try without (in case of multi-tenant issues)
            if (!member) {
                console.log('⚠️ Member not found with tenantId, trying without...');
                member = await prisma.member.findFirst({
                    where: {
                        userId: patientId
                    }
                });
            }

            if (!member) {
                console.error('❌ Member not found for userId:', patientId);
                return res.status(404).json({ 
                    success: false, 
                    message: 'Patient member record not found',
                    debug: { patientId, tenantId, searchedUserId: patientId }
                });
            }

            console.log('✅ Found member:', { memberId: member.id, userId: member.userId, tenantId: member.tenantId });

            // If providerId is passed, check if it's a userId and convert to provider.id
            let actualProviderId = providerId;
            if (providerId) {
                // Check if providerId is actually a provider record ID or a user ID
                const provider = await prisma.careProvider.findFirst({
                    where: {
                        OR: [
                            { id: providerId },
                            { userId: providerId }
                        ],
                        tenantId
                    }
                });
                
                if (provider) {
                    actualProviderId = provider.id;
                } else if (providerId) {
                    // Provider not found, but we'll still try to create the thread
                    console.warn(`Provider not found for ID: ${providerId}`);
                    actualProviderId = null;
                }
            }

            // Check if thread already exists
            let thread = await prisma.chatThread.findFirst({
                where: {
                    tenantId,
                    memberId: member.id,
                    ...(actualProviderId && { providerId: actualProviderId }),
                    ...(consultationId && { consultationId })
                },
                include: {
                    member: {
                        include: {
                            user: {
                                select: { id: true, firstName: true, lastName: true, profilePicture: true },
                            },
                        },
                    },
                    provider: {
                        include: {
                            user: {
                                select: { id: true, firstName: true, lastName: true, profilePicture: true },
                            },
                        },
                    },
                    organization: {
                        select: { id: true, displayName: true },
                    },
                },
            });

            // If thread doesn't exist, create it
            if (!thread) {
                thread = await prisma.chatThread.create({
                    data: {
                        tenantId,
                        memberId: member.id,
                        ...(actualProviderId && { providerId: actualProviderId }),
                        ...(consultationId && { consultationId })
                    },
                    include: {
                        member: {
                            include: {
                                user: {
                                    select: { id: true, firstName: true, lastName: true, profilePicture: true },
                                },
                            },
                        },
                        provider: {
                            include: {
                                user: {
                                    select: { id: true, firstName: true, lastName: true, profilePicture: true },
                                },
                            },
                        },
                        organization: {
                            select: { id: true, displayName: true },
                        },
                    },
                });
            }

            res.json({ success: true, data: thread });
        } catch (error: any) {
            console.error('Create/Get thread error:', error);
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async getThreads(req: Request, res: Response) {
        const user = req.user!;
        const tenantId = user.tenantId;

        try {
            const threads = await prisma.chatThread.findMany({
                where: {
                    tenantId,
                    OR: [
                        { member: { userId: user.id } },
                        { provider: { userId: user.id } },
                        { organization: { staff: { some: { userId: user.id } } } },
                    ],
                },
                include: {
                    member: {
                        include: {
                            user: {
                                select: { id: true, firstName: true, lastName: true, profilePicture: true },
                            },
                        },
                    },
                    provider: {
                        include: {
                            user: {
                                select: { id: true, firstName: true, lastName: true, profilePicture: true },
                            },
                        },
                    },
                    organization: {
                        select: { id: true, displayName: true },
                    },
                    messages: {
                        orderBy: { createdAt: 'desc' },
                        take: 1,
                        include: {
                            sender: {
                                select: { id: true, firstName: true, lastName: true },
                            },
                        },
                    },
                },
                orderBy: { updatedAt: 'desc' },
            });

            // Add unread count (since no readAt)
            const threadsWithUnread = await Promise.all(
                threads.map(async (thread) => {
                    const oppositeUserId =
                        thread.member?.userId === user.id
                            ? thread.provider?.userId
                            : thread.member?.userId;

                    const unreadCount = oppositeUserId
                        ? await prisma.chatMessage.count({
                            where: {
                                threadId: thread.id,
                                senderUserId: oppositeUserId,
                            },
                        })
                        : 0;

                    return {
                        ...thread,
                        unreadCount,
                        lastMessage: thread.messages[0] || null,
                    };
                })
            );

            res.json({ success: true, data: threadsWithUnread });
        } catch (error: any) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

 
    static async getMessages(req: Request, res: Response) {
        const { threadId } = req.params;
        const user = req.user!;

        try {
            const thread = await prisma.chatThread.findUnique({
                where: { id: threadId },
                select: { tenantId: true },
            });

            if (!thread || thread.tenantId !== user.tenantId) {
                return res.status(403).json({ success: false, message: 'Access denied' });
            }

            const messages = await prisma.chatMessage.findMany({
                where: { threadId },
                include: {
                    sender: {
                        select: { id: true, firstName: true, lastName: true, role: true, profilePicture: true },
                    },
                },
                orderBy: { createdAt: 'asc' },
            });

            res.json({ success: true, data: messages });
        } catch (error: any) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

 
    static async sendMessage(req: Request, res: Response) {
        const { threadId, body } = req.body;
        const user = req.user!;

        if (!threadId || !body?.trim()) {
            return res.status(400).json({ success: false, message: 'threadId and body required' });
        }

        try {
            const thread = await prisma.chatThread.findUnique({
                where: { id: threadId },
                select: { tenantId: true },
            });

            if (!thread || thread.tenantId !== user.tenantId) {
                return res.status(403).json({ success: false, message: 'Thread not found or access denied' });
            }

            const message = await prisma.chatMessage.create({
                data: {
                    threadId,
                    senderUserId: user.id,
                    messageType: 'TEXT',
                    body: body.trim(),
                },
                include: {
                    sender: {
                        select: { id: true, firstName: true, lastName: true, role: true, profilePicture: true },
                    },
                },
            });

            await prisma.chatThread.update({
                where: { id: threadId },
                data: { updatedAt: new Date() },
            });

            req.io!.to(threadId).emit('newMessage', message); // NOW WORKS!

            res.json({ success: true, data: message });
        } catch (error: any) {
            console.error('Send message error:', error);
            res.status(500).json({ success: false, message: 'Failed to send message' });
        }
    }
    static async getProviderPatientChats(req: Request, res: Response) {
        const user = req.user!;
        const tenantId = user.tenantId;
        const { status } = req.query; // Optional: 'active' | 'closed'

        try {
            // Find the care provider record for this user
            const provider = await prisma.careProvider.findFirst({
                where: {
                    userId: user.id,
                    tenantId,
                },
            });

            if (!provider) {
                return res.status(404).json({ 
                    success: false, 
                    message: 'Provider profile not found for this user' 
                });
            }

            // Note: Status filtering is done at the application level after determining status
            // because threads without consultations are always "active"

            // Get all chat threads for this provider
            const threads = await prisma.chatThread.findMany({
                where: {
                    tenantId,
                    providerId: provider.id,
                    memberId: { not: null }, // Only threads with members (patients)
                },
                include: {
                    member: {
                        include: {
                            user: {
                                select: { 
                                    id: true, 
                                    firstName: true, 
                                    lastName: true, 
                                    profilePicture: true 
                                },
                            },
                        },
                    },
                    consultation: {
                        select: {
                            id: true,
                            status: true,
                            startedAt: true,
                            closedAt: true,
                        },
                    },
                    messages: {
                        orderBy: { createdAt: 'desc' },
                        take: 1, // Get the last message
                    },
                },
                orderBy: { updatedAt: 'desc' },
            });

            // Transform threads to the required format with unread counts
            const patientChats = await Promise.all(
                threads.map(async (thread) => {
                    if (!thread.member) {
                        return null;
                    }

                    const patientUserId = thread.member.userId;
                    const lastMessage = thread.messages[0] || null;

                    // Get the provider's last message timestamp to count unread messages after it
                    const providerLastMessage = await prisma.chatMessage.findFirst({
                        where: {
                            threadId: thread.id,
                            senderUserId: user.id, // Provider's user ID
                        },
                        orderBy: { createdAt: 'desc' },
                        select: { createdAt: true },
                    });

                    // Count unread messages: messages from patient that came after provider's last message
                    // If provider hasn't sent any messages, count all patient messages
                    const unreadCount = await prisma.chatMessage.count({
                        where: {
                            threadId: thread.id,
                            senderUserId: patientUserId,
                            ...(providerLastMessage && {
                                createdAt: { gt: providerLastMessage.createdAt }
                            }),
                        },
                    });

                    // Determine chat status based on consultation
                    let status: 'active' | 'closed' = 'active';
                    if (thread.consultation) {
                        const consultationStatus = thread.consultation.status.toUpperCase();
                        if (consultationStatus === 'CLOSED' || consultationStatus === 'CANCELLED') {
                            status = 'closed';
                        }
                    }

                    return {
                        chat_id: thread.id,
                        patient_id: thread.member.userId,
                        patient_name: `${thread.member.user.firstName} ${thread.member.user.lastName}`.trim(),
                        patient_profile_picture: thread.member.user.profilePicture,
                        status,
                        last_message: lastMessage?.body || null,
                        last_message_timestamp: lastMessage?.createdAt || thread.updatedAt,
                        unread_count: unreadCount,
                        timestamp_start: thread.consultation?.startedAt || thread.createdAt,
                        timestamp_end: thread.consultation?.closedAt || null,
                        linked_emr_record: thread.consultationId || null,
                        consultation_id: thread.consultationId || null,
                        consultation_status: thread.consultation?.status || null,
                        thread_updated_at: thread.updatedAt,
                    };
                })
            );

            // Filter out null values (threads without members)
            const validChats = patientChats.filter((chat) => chat !== null);

            // Apply client-side status filter if needed (for threads without consultations)
            let filteredChats = validChats;
            if (status === 'active' || status === 'closed') {
                filteredChats = validChats.filter((chat) => chat.status === status);
            }

            res.json({ 
                success: true, 
                data: filteredChats,
                message: 'Patient chats fetched successfully'
            });
        } catch (error: any) {
            console.error('Get provider patient chats error:', error);
            res.status(500).json({ 
                success: false, 
                message: error.message || 'Failed to fetch patient chats' 
            });
        }
    }
}