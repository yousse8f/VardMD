import { Request, Response } from 'express';
import { logger } from "../utils/logger";
import { ApiResponse } from '../utils/ApiResponse';
import prisma from '../config/database';
import moment from "moment-timezone";

export class HealthcareProviderPortalController {
  static async getMe(req: Request, res: Response) {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json(ApiResponse.error('Unauthorized: User ID missing'));
      }

      const care_provider = await prisma.careProvider.findFirst({
        where: { userId },
        include: {
          user: {
            select: {
              id: true,
              tenantId: true,
              firstName: true,
              lastName: true,
              email: true,
              phone: true,
              role: true,
              isVerified: true,
              emailVerified: true,
              phoneVerified: true,
              profilePicture: true,
              timezone: true,
              language: true,
              createdAt: true,
            },
          },
        },
      });

      if (!care_provider) {
        return res.status(404).json(ApiResponse.error('Provider profile not found'));
      }

      const data = {
        ...care_provider,
        user: care_provider.user,
      };

      return res.status(200).json(ApiResponse.success(data, 'Provider profile fetched successfully'));
    } catch (error: any) {
      logger.error('Get provider profile error:', error);
      return res.status(500).json(ApiResponse.error('Failed to fetch provider profile', error.message));
    }
  }
  static async kpisCount(req: Request, res: Response) {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json(ApiResponse.error('Unauthorized: User ID missing'));
      }

      const care_provider = await prisma.careProvider.findFirst({
        where: { userId },
      });

      if (!care_provider) {
        return res.status(404).json(ApiResponse.error('Provider profile not found'));
      }

      const care_providerId = care_provider.id;

      const todayStart = moment.utc().startOf('day').toDate();
      const todayEnd = moment.utc().endOf('day').toDate();

      // Current week's start (Monday) and end (Sunday)
      // const now = moment.utc();
      // const weekStart = now.clone().startOf('isoWeek').toDate();
      // const weekEnd = now.clone().endOf('isoWeek').toDate();


      const [todaysConsultations, pendingConsultations, completedConsultations] = await Promise.all([     // We will add weeklyFollowUps here when we have the followup model ready
        prisma.consultation.findMany({
          where: {
            providerId: care_providerId,
            AND: [
              {
                startedAt: {
                  not: null,
                },
              },
              {
                startedAt: {
                  gte: todayStart,
                },
              },
              {
                startedAt: {
                  lte: todayEnd,
                },
              },
            ],
          },
        }),
        prisma.consultation.findMany({
          where: {
            providerId: care_providerId,
            status: 'PENDING',
            AND: [
              {
                startedAt: {
                  not: null,
                },
              },
              {
                startedAt: {
                  gte: todayStart,
                },
              },
              {
                startedAt: {
                  lte: todayEnd,
                },
              },
            ],
          },
        }),
        prisma.consultation.findMany({
          where: {
            providerId: care_providerId,
            status: 'COMPLETED',
            AND: [
              {
                startedAt: {
                  not: null,
                },
              },
              {
                startedAt: {
                  gte: todayStart,
                },
              },
              {
                startedAt: {
                  lte: todayEnd,
                },
              },
            ],
          },
        }),
        // prisma.followup.findMany({
        //   where: {
        //     providerId: care_providerId,
        //     dueDate: { gte: weekStart, lte: weekEnd },
        //   },
        // }),
      ]);
      const formatConsultation = (c: any) => ({
        ...c,
        startedAt: c.startedAt ? moment.utc(c.startedAt).format() : c.startedAt
      });

      const data = {
        todaysConsultations: {
          consultations: todaysConsultations.map(formatConsultation),
          description: '',
        },
        pendingConsultations: {
          consultations: pendingConsultations.map(formatConsultation),
          description: '',
        },
        completedConsultations: {
          consultations: completedConsultations.map(formatConsultation),
          description: '',
        },
        // weeklyFollowUps: {
        //   followUps: weeklyFollowUps,
        //   description: '',
        // },
      };
      return res.status(200).json(ApiResponse.success(data));
    } catch (error: any) {
      logger.error('Get patient profile error:', error);
      return res.status(500).json(ApiResponse.error(error.message));
    }
  }

  // static async todaySchedule(req: Request, res: Response) {
  //   try {
  //     const now = new Date();
  //     const data: any[] = [
  //       {
  //         title: 'Chioma Okeke',
  //         description: 'General Consultation',
  //         time: now.toISOString(),
  //         meetingStatus: 'scheduled',
  //       },
  //     ];
  //     return res.status(200).json(ApiResponse.success(data));
  //   } catch (error: any) {
  //     logger.error('Get patient profile error:', error);
  //     return res.status(500).json(ApiResponse.error('Failed to fetch profile', error.message));
  //   }
  // }

  static async recentActivity(req: Request, res: Response) {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json(ApiResponse.error('Unauthorized: User ID missing'));
      }

      const care_provider = await prisma.careProvider.findFirst({
        where: { userId },
      });

      if (!care_provider) {
        return res.status(404).json(ApiResponse.error('Provider profile not found'));
      }

      const care_providerId = care_provider.id;

      // Fetch all recent activities in parallel
      const [recentConsultations, recentFollowUps, recentPrescriptionRefills, recentLabResults] = await Promise.all([
        // Recent Consultations
        prisma.consultation.findMany({
          where: {
            providerId: care_providerId,
          },
          orderBy: {
            startedAt: 'desc',
          },
          take: 10,
          include: {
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
          },
        }),
        // Recent FollowUps
        prisma.followUp.findMany({
          where: {
            providerId: care_providerId,
          },
          orderBy: {
            dueDate: 'desc',
          },
          take: 10,
          include: {
            consultation: {
              include: {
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
              },
            },
          },
        }),
        // Recent Prescription Refills (Dispensings)
        prisma.dispensing.findMany({
          where: {
            prescriptionItem: {
              prescription: {
                prescriberUserId: userId,
              },
            },
          },
          orderBy: {
            dispensedAt: 'desc',
          },
          take: 10,
          include: {
            prescriptionItem: {
              include: {
                prescription: {
                  include: {
                    encounter: {
                      include: {
                        patient: {
                          select: {
                            firstName: true,
                            lastName: true,
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        }),
        // Recent Lab Results
        prisma.labResult.findMany({
          where: {
            labOrder: {
              order: {
                orderedBy: userId,
              },
            },
          },
          orderBy: {
            resultedAt: 'desc',
          },
          take: 10,
          include: {
            labOrder: {
              include: {
                test: {
                  select: {
                    name: true,
                  },
                },
                order: {
                  include: {
                    encounter: {
                      include: {
                        patient: {
                          select: {
                            firstName: true,
                            lastName: true,
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        }),
      ]);

      // Format consultations
      const formattedConsultations = recentConsultations.map((consultation) => ({
        title: `${consultation.member.user.firstName} ${consultation.member.user.lastName}`,
        description: `${consultation.status} consultation`,
        time: consultation.startedAt ? moment.utc(consultation.startedAt).format() : null,
        meetingStatus: consultation.status.toLowerCase(),
      }));

      // Format followups
      const formattedFollowUps = recentFollowUps.map((followUp) => ({
        title: `${followUp.consultation.member.user.firstName} ${followUp.consultation.member.user.lastName}`,
        description: `Follow-up - ${followUp.status}`,
        time: followUp.dueDate ? moment.utc(followUp.dueDate).format() : null,
        meetingStatus: followUp.status.toLowerCase(),
      }));

      // Format prescription refills
      const formattedPrescriptionRefills = recentPrescriptionRefills.map((dispensing) => ({
        title: `${dispensing.prescriptionItem.prescription.encounter.patient.firstName} ${dispensing.prescriptionItem.prescription.encounter.patient.lastName}`,
        description: 'Prescription refill',
        time: dispensing.dispensedAt ? moment.utc(dispensing.dispensedAt).format() : null,
        meetingStatus: 'dispensed',
      }));

      // Format lab results
      const formattedLabResults = recentLabResults.map((labResult) => ({
        title: `${labResult.labOrder.order.encounter.patient.firstName} ${labResult.labOrder.order.encounter.patient.lastName}`,
        description: `Lab result - ${labResult.labOrder.test.name}`,
        time: labResult.resultedAt ? moment.utc(labResult.resultedAt).format() : null,
        meetingStatus: labResult.status.toLowerCase(),
      }));

      const data = {
        recentConsultations: formattedConsultations,
        recentFollowUps: formattedFollowUps,
        recentPrescriptionRefills: formattedPrescriptionRefills,
        recentLabResults: formattedLabResults,
      };

      return res.status(200).json(ApiResponse.success(data));
    } catch (error: any) {
      logger.error('Get recent activity error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to fetch recent activity', error.message)
      );
    }
  }
}