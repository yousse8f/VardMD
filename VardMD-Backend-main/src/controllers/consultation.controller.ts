import { NextFunction, Request, Response } from "express";
import { Prisma, PaymentStatus } from "@prisma/client";
import prisma from "../config/database";
import { ApiResponse } from "../utils/ApiResponse";
import { logger } from "../utils/logger";
import { paginate } from "../utils/paginate";
import paystackService from "../services/paystack.service";
import { config } from "../config/env";

export default class ConsultationController {

    static async createConsultation(req: Request, res: Response) {
        try {
          const tenantId = req.user?.tenantId;
          const userId = req.user?.id;
          const {
            providerId,
            subscriptionId,
            reason,
            status,
            notes,
            startedAt,
            closedAt,
            providerType,
            consultationType,
            amount,
            currency,
            consultationMode,
          } = req.body;
    
          // ✅ Validate required fields
          if (!tenantId || !userId || !providerId) {
            return res.status(400).json(
              ApiResponse.error(
                "Missing required fields: tenantId, userId (from authentication), and providerId are required"
              )
            );
          }

          // ✅ Get the member record for the authenticated user
          const member = await prisma.member.findUnique({
            where: { userId },
          });

          if (!member) {
            return res
              .status(404)
              .json(ApiResponse.error("Patient profile not found for this user. Please complete your profile first."));
          }

          // ✅ Ensure member belongs to the correct tenant
          if (member.tenantId !== tenantId) {
            return res
              .status(403)
              .json(ApiResponse.error("Unauthorized: Member does not belong to this tenant"));
          }

          const memberId = member.id;
    
          // ✅ Verify provider and subscription exist
          const [provider, subscription] = await Promise.all([
            prisma.careProvider.findFirst({ where: { id: providerId, tenantId } }),
            subscriptionId
              ? prisma.subscription.findFirst({ where: { id: subscriptionId, tenantId } })
              : Promise.resolve(null),
          ]);
    
          if (!provider) {
            return res
              .status(404)
              .json(ApiResponse.error(`Provider with ID ${providerId} not found for tenant ${tenantId}`));
          }
          if (subscriptionId && !subscription) {
            return res
              .status(404)
              .json(
                ApiResponse.error(
                  `Subscription with ID ${subscriptionId} not found for tenant ${tenantId}`
                )
              );
          }
    
          // ✅ Map consultation mode to videoCall/audioCall boolean fields
          let videoCall = false;
          let audioCall = false;
          
          if (consultationMode === "video") {
            videoCall = true;
            audioCall = false;
          } else if (consultationMode === "audio") {
            videoCall = false;
            audioCall = true;
          } else if (consultationMode === "inperson") {
            videoCall = false;
            audioCall = false;
          }

          // ✅ Build consultation data
          const consultationData: any = {
            tenant: { connect: { id: tenantId } },
            member: { connect: { id: memberId } },
            provider: { connect: { id: providerId } },
            reason: reason || null,
            status: status || "PENDING",
            notes: notes || null,
            consultationType: consultationType || null,
            providerType: providerType || null,
            amount: amount || null,
            currency: currency || "NGN",
            payment_status: amount ? PaymentStatus.PENDING : null,
            startedAt: startedAt ? new Date(startedAt) : new Date(),
            closedAt: closedAt ? new Date(closedAt) : null,
            videoCall: videoCall,
            audioCall: audioCall,
          };
    
          if (subscriptionId) {
            consultationData.subscription = { connect: { id: subscriptionId } };
          }
    
          // ✅ Create consultation
          const consultation = await prisma.consultation.create({
            data: consultationData,
            include: {
              tenant: true,
              member: true,
              provider: true,
              subscription: true,
            },
          });
    
          // ✅ Auto-create ChatThread
          const chatThread = await prisma.chatThread.create({
            data: {
              tenantId: consultation.tenantId,
              consultationId: consultation.id,
              memberId: consultation.memberId,
              providerId: consultation.providerId,
            },
            include: {
              member: {
                include: { user: { select: { firstName: true, lastName: true } } },
              },
              provider: {
                include: { user: { select: { firstName: true, lastName: true } } },
              },
            },
          });
    
          // ✅ Emit socket event (optional)
          req.io?.emit("threadCreated", chatThread);
    
          // ✅ Return success
          return res.status(201).json(
            ApiResponse.success(
              {
                consultation,
                chatThread: {
                  id: chatThread.id,
                  consultationId: chatThread.consultationId,
                  member: chatThread.member,
                  provider: chatThread.provider,
                },
              },
              "Consultation and chat thread created successfully"
            )
          );
        } catch (error: any) {
          logger.error("Error creating consultation:", error);
          return res
            .status(500)
            .json(ApiResponse.error("Internal Server Error", error.message));
        }
      }

      static async getConsultationCallMode(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const tenantId = req.user?.tenantId;

            if (!tenantId) {
                return res.status(403).json(ApiResponse.error("Unauthorized: Tenant not found"));
            }

            const consultation = await prisma.consultation.findFirst({
                where: { 
                    id,
                    tenantId, // Ensure consultation belongs to user's tenant
                },
                select: {
                    audioCall: true,
                    videoCall: true,
                },
            });

            if (!consultation) {
                return res.status(404).json(ApiResponse.error("Consultation not found"));
            }

            const data = {
                audioCall: consultation.audioCall ?? false,
                videoCall: consultation.videoCall ?? false, 
            };

            return res.status(200).json(ApiResponse.success(data));
        } catch (error: any) {
            logger.error("getConsultationCallMode error:", error);
            return res.status(500).json(ApiResponse.error("Failed to get consultation call mode"));
        }
      }

    static async requestReschedule(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { requestedTime } = req.body;

            if(!requestedTime) return res.status(400).json(ApiResponse.error("Requested time is required"));

            const update = await prisma.consultation.update({
                where: { id},
                data: {
                    rescheduleRequested: true,
                    requestedTime: new Date(requestedTime),
                } as Prisma.ConsultationUncheckedUpdateInput,
            });
            return res.json(ApiResponse.success({ consultation: update }, "Reschedule requested successfully"));
        } catch (error: any) {
            logger.error("requestReschedule error:", error);
            return res.status(500).json(ApiResponse.error("Failed to request reschedule"));
        }
    }

    static async confirmReschedule(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { action } = req.body;

            if (action === 'REJECT') {
                await prisma.consultation.update({
                    where: { id},
                    data: {
                        rescheduleRequested: false,
                        requestedTime: null,
                    } as Prisma.ConsultationUncheckedUpdateInput,
                });
                return res.json({ success: true, message: "Reschedule accepted successfully" });
            }
            if (action === "ACCEPT") {
                const consultation = await prisma.consultation.findUnique({
                    where: { id },
                });
            
                if (!consultation) {
                    return res.status(404).json({ success: false, message: "Consultation not found" });
                }
            
                // Update: set startedAt = requestedTime
                await prisma.consultation.update({
                    where: { id },
                    data: {
                        startedAt: (consultation as any).requestedTime,
                        rescheduleRequested: false,
                    } as Prisma.ConsultationUncheckedUpdateInput,
                });
            
                return res.json({ success: true, message: "Reschedule accepted successfully" });
            }
            
        } catch (error: any) {
            logger.error("confirmReschedule error:", error);
            return res.status(500).json(ApiResponse.error("Failed to confirm reschedule"));
        }
    }
    static async updateConsultation(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const updates = req.body;

            const consultation = await prisma.consultation.findUnique({ where: { id } });
            if (!consultation) return res.status(404).json(ApiResponse.error("Consultation not found"));

            // If status is CONFIRMED or REJECTED, update timestamps automatically
            if (updates.status === "CONFIRMED" && !consultation.startedAt) updates.startedAt = new Date();
            if (["REJECTED", "CANCELED"].includes(updates.status)) updates.closedAt = new Date();

            const updated = await prisma.consultation.update({
                where: { id },
                data: updates,
                include: {
                    member: { include: { user: { select: { id: true, firstName: true, lastName: true } } } },
                    provider: { include: { user: { select: { firstName: true, lastName: true } } } }
                }
            });

            return res.json({
                success: true,
                message: "Consultation updated successfully",
                data: updated
            });

        } catch (error: any) {
            logger.error("updateConsultation error:", error);
            return res.status(500).json(ApiResponse.error("Failed to update consultation"));
        }
    }

    /**
     * Cancel consultation (soft delete)
     */
    static async cancelConsultation(req: Request, res: Response) {
        try {
            const { id } = req.params;

            const canceled = await prisma.consultation.update({
                where: { id },
                data: { status: "CANCELED", closedAt: new Date() }
            });

            return res.json(ApiResponse.success({ consultationId: canceled.id }, "Consultation canceled"));

        } catch (error: any) {
            logger.error("cancelConsultation error:", error);
            return res.status(500).json(ApiResponse.error("Failed to cancel consultation"));
        }
    }

    /**
     * Delete consultation (hard delete)
     */
    static async deleteConsultation(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await prisma.consultation.delete({ where: { id } });
            return res.json(ApiResponse.success(null, "Consultation deleted"));
        } catch (error: any) {
            logger.error("deleteConsultation error:", error);
            return res.status(500).json(ApiResponse.error("Failed to delete consultation"));
        }
    }

    /**
     * Get consultation by ID
     */
    static async getConsultationDetails(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const consultation = await prisma.consultation.findUnique({
                where: { id },
                include: {
                    contacts: { orderBy: { contactNo: "asc" } },
                    provider: { include: { user: { select: { firstName: true, lastName: true, profilePicture: true } } } },
                    member: { include: { user: { select: { id: true, firstName: true, lastName: true } } } },
                    subscription: true,
                    consultationNotes: true
                }
            });

            if (!consultation) return res.status(404).json(ApiResponse.error("Consultation not found"));

            return res.json(ApiResponse.success({ consultation }));

        } catch (error: any) {
            logger.error("getConsultationDetails error:", error);
            return res.status(500).json(ApiResponse.error("Failed to fetch consultation details"));
        }
    }

    /**
     * List consultations for the currently authenticated member (patient)
     */
    static async listMyConsultations(
        req: Request,
        res: Response,
        next: NextFunction
    ) {
        try {
            const userId = req.user?.id;
            const tenantId = req.user?.tenantId;

            if (!userId || !tenantId) {
                return res
                    .status(403)
                    .json(ApiResponse.error("Unauthorized: User or tenant not found"));
            }

            // Find the member record for this user
            const member = await prisma.member.findUnique({
                where: { userId },
            });

            if (!member) {
                return res
                    .status(404)
                    .json(ApiResponse.error("Patient profile not found for this user"));
            }

            // Extract pagination / search related query params
            const { page, limit, sortBy, order, search, status } = req.query as {
                page?: string;
                limit?: string;
                sortBy?: string;
                order?: string;
                search?: string;
                status?: string;
            };

            const { docs, meta } = await paginate(
                prisma.consultation,
                {
                    page,
                    limit,
                    sortBy,
                    order,
                    search,
                    // Search among selected text fields
                    searchFields: [
                        "reason",
                        "notes",
                        "status",
                        "consultationType",
                        "providerType",
                    ],
                    // Always scope to current tenant + member
                    filters: {
                        tenantId,
                        memberId: member.id,
                        ...(status ? { status } : {}),
                    },
                },
                {
                    provider: {
                        include: {
                            user: {
                                select: {
                                    firstName: true,
                                    lastName: true,
                                    profilePicture: true,
                                    staff: {
                                        select: {
                                            organization: {
                                                select: {
                                                    displayName: true,
                                                    address: true,
                                                    city: true,
                                                    state: true,
                                                },
                                            },
                                        },
                                        take: 1,
                                    },
                                },
                            },
                        },
                    },
                    member: {
                        include: {
                            user: {
                                select: {
                                    firstName: true,
                                    lastName: true,
                                },
                            },
                        },
                    },
                    contacts: { orderBy: { contactNo: "asc" } },
                    subscription: true,
                }
            );

            return res.json(
                ApiResponse.success(
                    { ...meta, docs },
                    "My consultations fetched successfully"
                )
            );
        } catch (error: any) {
            logger.error("listMyConsultations error:", error);
            next(error);
        }
    }

    /**
     * List consultations for the currently authenticated provider (doctor)
     * Scopes by tenant + provider (derived from logged-in user)
     */
    static async listProviderConsultations(
        req: Request,
        res: Response,
        next: NextFunction
    ) {
        try {
            const userId = req.user?.id;
            const tenantId = req.user?.tenantId;

            if (!userId || !tenantId) {
                return res
                    .status(403)
                    .json(ApiResponse.error("Unauthorized: User or tenant not found"));
            }

            // Find the care provider record for this user
            const provider = await prisma.careProvider.findFirst({
                where: {
                    userId,
                    tenantId,
                },
            });

            if (!provider) {
                return res
                    .status(404)
                    .json(ApiResponse.error("Provider profile not found for this user"));
            }

            // Extract pagination / search related query params
            const { page, limit, sortBy, order, search, status } = req.query as {
                page?: string;
                limit?: string;
                sortBy?: string;
                order?: string;
                search?: string;
                status?: string;
            };

            const { docs, meta } = await paginate(
                prisma.consultation,
                {
                    page,
                    limit,
                    sortBy,
                    order,
                    search,
                    // Search among selected text fields
                    searchFields: [
                        "reason",
                        "notes",
                        "status",
                        "consultationType",
                        "providerType",
                    ],
                    // Always scope to current tenant + provider
                    filters: {
                        tenantId,
                        providerId: provider.id,
                        ...(status ? { status } : {}),
                    },
                },
                {
                    provider: {
                        include: {
                            user: {
                                select: {
                                    firstName: true,
                                    lastName: true,
                                    profilePicture: true,
                                    staff: {
                                        select: {
                                            organization: {
                                                select: {
                                                    displayName: true,
                                                    address: true,
                                                    city: true,
                                                    state: true,
                                                },
                                            },
                                        },
                                        take: 1,
                                    },
                                },
                            },
                        },
                    },
                    member: {
                        include: {
                            user: {
                                select: {
                                    id: true,  // ✅ Added for video call functionality
                                    firstName: true,
                                    lastName: true,
                                },
                            },
                        },
                    },
                    contacts: { orderBy: { contactNo: "asc" } },
                    subscription: true,
                }
            );

            return res.json(
                ApiResponse.success(
                    { ...meta, docs },
                    "Provider consultations fetched successfully"
                )
            );
        } catch (error: any) {
            logger.error("listProviderConsultations error:", error);
            next(error);
        }
    }

    static async listConsultations(
        req: Request,
        res: Response,
        next: NextFunction
    ) {
        try {
            const tenantId = req.user?.tenantId;
            if (!tenantId) {
                return res
                    .status(403)
                    .json(ApiResponse.error("Unauthorized: Tenant not found"));
            }

            const filters = { tenantId, ...req.query } as any;
            delete filters.page;
            delete filters.limit;
            delete filters.sortBy;
            delete filters.order;
            delete filters.search;

            const { docs, meta } = await paginate(
                prisma.consultation,
                {
                    ...req.query,
                    // include all fields you want to be searchable
                    searchFields: [
                        "reason",
                        "notes",
                        "status",
                        "consultationType",
                        "providerType"
                    ],
                    filters,
                },
                {
                    provider: { include: { user: { select: { firstName: true, lastName: true } } } },
                    member: { include: { user: { select: { id: true, firstName: true, lastName: true } } } },
                    contacts: { orderBy: { contactNo: "asc" } },
                }
            );

            return res.json(
                ApiResponse.success(
                    { ...meta, docs },
                    "Consultations fetched successfully"
                )
            );

        } catch (error: any) {
            logger.error("listConsultations error:", error);
            next(error);
        }
    }



    /**
     * Create follow-up consultation
     */
    static async createFollowUpConsultation(req: Request, res: Response) {
        try {
            const { consultationId, providerId, channel, scheduledAt } = req.body;

            const original = await prisma.consultation.findUnique({
                where: { id: consultationId },
                select: { tenantId: true, memberId: true, subscriptionId: true }
            });

            if (!original) return res.status(404).json(ApiResponse.error("Original consultation not found"));

            const followUp = await prisma.$transaction(async (tx) => {
                const c = await tx.consultation.create({
                    data: {
                        tenantId: original.tenantId,
                        memberId: original.memberId,
                        providerId,
                        subscriptionId: original.subscriptionId,
                        reason: "Follow-up consultation",
                        status: "SCHEDULED",
                        notes: `Follow-up from consultation ${consultationId}`
                    }
                });

                await tx.consultationContact.create({
                    data: {
                        consultationId: c.id,
                        contactNo: 1,
                        type: "FOLLOW_UP",
                        channel,
                        scheduledAt: scheduledAt ? new Date(scheduledAt) : null
                    }
                });

                return c;
            });

            return res.json(ApiResponse.success({ followUpId: followUp.id }, "Follow-up consultation created"));

        } catch (error: any) {
            logger.error("createFollowUpConsultation error:", error);
            return res.status(500).json(ApiResponse.error("Failed to create follow-up consultation"));
        }
    }

    /**
     * Confirm or Reject consultation (doctor action)
     */
    static async confirmConsultation(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const updates = req.body;

            const userId = req.user?.id;
            const tenantId = req.user?.tenantId;

            if (!userId || !tenantId) {
                return res
                    .status(403)
                    .json(ApiResponse.error("Unauthorized: User or tenant not found"));
            }

            // Resolve the logged-in doctor's CareProvider record
            const provider = await prisma.careProvider.findFirst({
                where: {
                    userId,
                    tenantId,
                },
            });

            if (!provider) {
                return res
                    .status(404)
                    .json(ApiResponse.error("Provider profile not found for this user"));
            }

            const doctorId = provider.id;

            const consultation = await prisma.consultation.findUnique({
                where: { id },
                select: { providerId: true, status: true, startedAt: true }
            });

            if (!consultation) return res.status(404).json(ApiResponse.error("Consultation not found"));
            if (consultation.providerId !== doctorId) return res.status(403).json(ApiResponse.error("Not your patient"));

            if (updates.notes) updates.notes = `[Doctor ${new Date().toLocaleTimeString()}] ${updates.notes}`;
            if (updates.status === "CONFIRMED" && !consultation.startedAt) updates.startedAt = new Date();
            if (updates.status === "REJECTED") updates.closedAt = new Date();

            const updated = await prisma.consultation.update({
                where: { id },
                data: updates,
                include: {
                    member: { include: { user: { select: { id: true, firstName: true, lastName: true } } } },
                    provider: { include: { user: { select: { firstName: true, lastName: true } } } }
                }
            });

            return res.json(ApiResponse.success({
                consultationId: updated.id,
                patientName: `${updated.member.user.firstName} ${updated.member.user.lastName}`,
                doctorName: `${updated.provider.user.firstName} ${updated.provider.user.lastName}`,
                status: updated.status,
                reason: updated.reason,
                notes: updated.notes,
                startedAt: updated.startedAt,
                updatedAt: updated.updatedAt
            }, "Consultation status updated successfully"));

        } catch (error: any) {
            logger.error("confirmConsultation error:", error);
            next(error)
        }
    }

    /**
     * POST notes - Create consultation notes
     */
    static async postNotes(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const { subjective, objective, assessment, plan, vitals } = req.body;
            const tenantId = req.user?.tenantId;

            if (!tenantId) {
                return res.status(403).json(ApiResponse.error("Unauthorized: Tenant not found"));
            }

            // Verify consultation exists and belongs to tenant
            const consultation = await prisma.consultation.findFirst({
                where: { id, tenantId },
            });

            if (!consultation) {
                return res.status(404).json(ApiResponse.error("Consultation not found"));
            }

            // Check if notes already exist
            const existingNotes = await prisma.consultationNote.findUnique({
                where: { consultationId: id },
            });

            if (existingNotes) {
                return res.status(400).json(ApiResponse.error("Notes already exist. Use PUT to update."));
            }

            // Sample data if not provided
            const notesData: any = {
                consultationId: id,
                subjective: subjective || "Patient presents with chief complaint. History of present illness documented. Review of systems completed.",
                objective: objective || "Vital signs stable. Physical examination performed. No acute distress noted.",
                assessment: assessment || "Clinical assessment based on history and examination findings.",
                plan: plan || "Treatment plan discussed with patient. Medications prescribed as indicated. Follow-up scheduled.",
            };

            // Add vitals if provided
            if (vitals !== undefined) {
                notesData.vitals = vitals;
            }

            const consultationNotes = await prisma.consultationNote.create({
                data: notesData,
                include: {
                    consultation: {
                        include: {
                            member: {
                                include: { user: { select: { firstName: true, lastName: true } } },
                            },
                            provider: {
                                include: { user: { select: { firstName: true, lastName: true } } },
                            },
                        },
                    },
                },
            });

            return res.status(201).json(
                ApiResponse.success(
                    {
                        notes: consultationNotes,
                        consultation: {
                            id: consultationNotes.consultation.id,
                            status: consultationNotes.consultation.status,
                        },
                    },
                    "Consultation notes created successfully"
                )
            );
        } catch (error: any) {
            logger.error("postNotes error:", error);
            next(error);
        }
    }

    /**
     * PUT notes - Update consultation notes
     */
    static async putNotes(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const { subjective, objective, assessment, plan, vitals } = req.body;
            const tenantId = req.user?.tenantId;

            if (!tenantId) {
                return res.status(403).json(ApiResponse.error("Unauthorized: Tenant not found"));
            }

            // Verify consultation exists and belongs to tenant
            const consultation = await prisma.consultation.findFirst({
                where: { id, tenantId },
            });

            if (!consultation) {
                return res.status(404).json(ApiResponse.error("Consultation not found"));
            }

            // Build update data
            const updateData: any = {};
            if (subjective !== undefined) updateData.subjective = subjective;
            if (objective !== undefined) updateData.objective = objective;
            if (assessment !== undefined) updateData.assessment = assessment;
            if (plan !== undefined) updateData.plan = plan;
            if (vitals !== undefined) updateData.vitals = vitals;

            // If no notes exist, create with sample data
            const existingNotes = await prisma.consultationNote.findUnique({
                where: { consultationId: id },
            });

            let consultationNotes;
            if (!existingNotes) {
                // Create with provided data or sample data
                const createData: any = {
                    consultationId: id,
                    subjective: subjective || "Patient presents with chief complaint. History of present illness documented. Review of systems completed.",
                    objective: objective || "Vital signs stable. Physical examination performed. No acute distress noted.",
                    assessment: assessment || "Clinical assessment based on history and examination findings.",
                    plan: plan || "Treatment plan discussed with patient. Medications prescribed as indicated. Follow-up scheduled.",
                };
                if (vitals !== undefined) createData.vitals = vitals;
                
                consultationNotes = await prisma.consultationNote.create({
                    data: createData,
                    include: {
                        consultation: {
                            include: {
                                member: {
                                    include: { user: { select: { firstName: true, lastName: true } } },
                                },
                                provider: {
                                    include: { user: { select: { firstName: true, lastName: true } } },
                                },
                            },
                        },
                    },
                });
            } else {
                // Update existing notes
                consultationNotes = await prisma.consultationNote.update({
                    where: { consultationId: id },
                    data: updateData,
                    include: {
                        consultation: {
                            include: {
                                member: {
                                    include: { user: { select: { firstName: true, lastName: true } } },
                                },
                                provider: {
                                    include: { user: { select: { firstName: true, lastName: true } } },
                                },
                            },
                        },
                    },
                });
            }

            return res.json(
                ApiResponse.success(
                    {
                        notes: consultationNotes,
                        consultation: {
                            id: consultationNotes.consultation.id,
                            status: consultationNotes.consultation.status,
                        },
                    },
                    "Consultation notes updated successfully"
                )
            );
        } catch (error: any) {
            logger.error("putNotes error:", error);
            next(error);
        }
    }

    /**
     * Initialize Paystack payment for consultation
     */
    static async initializePayment(req: Request, res: Response, next: NextFunction) {
        try {
            const { consultationId } = req.body;
            const tenantId = req.user?.tenantId;
            const userId = req.user?.id;

            if (!tenantId || !userId) {
                return res.status(403).json(ApiResponse.error("Unauthorized: User or tenant not found"));
            }

            if (!consultationId) {
                return res.status(400).json(ApiResponse.error("Consultation ID is required"));
            }

            // Get consultation with user email
            const consultation = await prisma.consultation.findFirst({
                where: { 
                    id: consultationId,
                    tenantId,
                },
                include: {
                    member: {
                        include: {
                            user: {
                                select: {
                                    id: true,
                                    email: true,
                                    firstName: true,
                                    lastName: true,
                                }
                            }
                        }
                    }
                }
            });

            if (!consultation) {
                return res.status(404).json(ApiResponse.error("Consultation not found"));
            }

            // Verify consultation belongs to the authenticated user
            if (consultation.member.userId !== userId) {
                return res.status(403).json(ApiResponse.error("Unauthorized: This consultation does not belong to you"));
            }

            // Check if already paid
            if (consultation.payment_status === PaymentStatus.PAID) {
                return res.status(400).json(ApiResponse.error("This consultation has already been paid for"));
            }

            // Calculate amount in kobo (smallest currency unit)
            const amount = consultation.amount ? Number(consultation.amount) * 100 : 0;
            
            if (amount <= 0) {
                return res.status(400).json(ApiResponse.error("Invalid consultation amount"));
            }

            // Get user email from consultation member
            const userEmail = consultation.member.user.email;
            
            if (!userEmail) {
                return res.status(400).json(ApiResponse.error("User email not found. Please update your profile."));
            }

            // Generate unique reference
            const reference = `CONSULT_${consultationId}_${Date.now()}`;

            // Check if Paystack is disabled
            if (config.paystack.disable) {
                // Skip Paystack API call and mark payment as paid immediately
                await prisma.consultation.update({
                    where: { id: consultationId },
                    data: {
                        payment_reference: reference,
                        payment_status: PaymentStatus.PAID,
                        payment_verified_at: new Date(),
                    }
                });

                return res.json(ApiResponse.success({
                    reference: reference,
                    payment_completed: true,
                    // No authorization_url to prevent redirect
                }, "Payment completed successfully (Paystack disabled)"));
            }

            // Initialize Paystack payment
            const paymentData = await paystackService.initializeTransaction({
                email: userEmail,
                amount: Math.round(amount),
                currency: consultation.currency || "NGN",
                reference: reference,
                callback_url: `${config.frontend.url}/consultations/${consultationId}/payment/callback?reference=${reference}`,
                metadata: {
                    consultationId: consultation.id,
                    memberId: consultation.memberId,
                    providerId: consultation.providerId,
                    tenantId: consultation.tenantId,
                }
            });

            // Update consultation with payment reference
            await prisma.consultation.update({
                where: { id: consultationId },
                data: {
                    payment_reference: reference,
                    payment_status: "PENDING",
                }
            });

            return res.json(ApiResponse.success({
                authorization_url: paymentData.authorization_url,
                access_code: paymentData.access_code,
                reference: paymentData.reference,
            }, "Payment initialized successfully"));

        } catch (error: any) {
            logger.error("initializePayment error:", error);
            next(error);
        }
    }

    /**
     * Verify Paystack payment for consultation
     */
    static async verifyPayment(req: Request, res: Response, next: NextFunction) {
        try {
            const { reference } = req.body;
            const tenantId = req.user?.tenantId;
            const userId = req.user?.id;

            if (!tenantId || !userId) {
                return res.status(403).json(ApiResponse.error("Unauthorized: User or tenant not found"));
            }

            if (!reference) {
                return res.status(400).json(ApiResponse.error("Payment reference is required"));
            }

            // Find consultation by payment reference
            const consultation = await prisma.consultation.findFirst({
                where: {
                    payment_reference: reference,
                    tenantId,
                },
                include: {
                    member: true, // member has userId field directly
                }
            });

            if (!consultation) {
                logger.error(`Consultation not found for reference: ${reference}, tenantId: ${tenantId}`);
                return res.status(404).json(ApiResponse.error("Consultation not found for this payment reference"));
            }

            // Verify consultation belongs to the authenticated user
            // member.userId is the foreign key that references User.id
            if (consultation.member.userId !== userId) {
                logger.error(`User ${userId} attempted to verify payment for consultation belonging to user ${consultation.member.userId}`);
                return res.status(403).json(ApiResponse.error("Unauthorized: This consultation does not belong to you"));
            }

            // Check if Paystack is disabled
            if (config.paystack.disable) {
                // Skip Paystack verification and mark as paid if not already paid
                const updatedConsultation = await prisma.consultation.update({
                    where: { id: consultation.id },
                    data: {
                        payment_status: PaymentStatus.PAID,
                        payment_verified_at: new Date(),
                    },
                    include: {
                        provider: {
                            include: {
                                user: {
                                    select: {
                                        firstName: true,
                                        lastName: true,
                                    }
                                }
                            }
                        },
                        member: {
                            include: {
                                user: {
                                    select: {
                                        firstName: true,
                                        lastName: true,
                                    }
                                }
                            }
                        }
                    }
                });

                return res.json(ApiResponse.success({
                    consultation: updatedConsultation,
                    payment: {
                        reference: reference,
                        amount: consultation.amount ? Number(consultation.amount) * 100 : 0,
                        currency: consultation.currency || "NGN",
                        paidAt: new Date(),
                    }
                }, "Payment verified successfully (Paystack disabled)"));
            }

            // Verify payment with Paystack
            const verification = await paystackService.verifyTransaction(reference);

            if (!verification.success) {
                return res.status(400).json(ApiResponse.error(verification.message || "Payment verification failed"));
            }

            // Update consultation payment status
            const updatedConsultation = await prisma.consultation.update({
                where: { id: consultation.id },
                data: {
                    payment_status: PaymentStatus.PAID,
                    payment_verified_at: new Date(),
                },
                include: {
                    provider: {
                        include: {
                            user: {
                                select: {
                                    firstName: true,
                                    lastName: true,
                                }
                            }
                        }
                    },
                    member: {
                        include: {
                            user: {
                                select: {
                                    firstName: true,
                                    lastName: true,
                                }
                            }
                        }
                    }
                }
            });

            return res.json(ApiResponse.success({
                consultation: updatedConsultation,
                payment: {
                    reference: verification.reference,
                    amount: verification.amount,
                    currency: verification.currency,
                    paidAt: verification.paidAt,
                }
            }, "Payment verified successfully"));

        } catch (error: any) {
            logger.error("verifyPayment error:", error);
            next(error);
        }
    }

}
