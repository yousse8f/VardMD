import { Request, Response } from 'express';
import prisma from '../config/database';
import { ApiResponse } from '../utils/ApiResponse';
import { logger } from '../utils/logger';
import { generateMRN } from '../utils/nigerianUtils';

export class PatientController {
  static async getProfile(req: Request, res: Response) {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json(
          ApiResponse.error('Unauthorized')
        );
      }

      // Get member and patient profile
      const member = await prisma.member.findUnique({
        where: { userId },
        include: {
          patient: true
        }
      });

      if (!member || !member.patient) {
        return res.status(404).json(
          ApiResponse.error('Patient profile not found')
        );
      }

      return res.status(200).json(
        ApiResponse.success(
          {
            ...member,
            ...member.patient
          },
          'Profile fetched successfully'
        )
      );
    } catch (error: any) {
      logger.error('Get patient profile error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to fetch profile', error.message)
      );
    }
  }

  static async createProfile(req: Request, res: Response) {
    try {
      const userId = req.user?.id;
      const tenantId = req.user?.tenantId;

      if (!userId || !tenantId) {
        return res.status(401).json(
          ApiResponse.error('Unauthorized')
        );
      }

      // Check if member exists
      const existingMember = await prisma.member.findUnique({
        where: { userId }
      });

      if (existingMember) {
        return res.status(400).json(
          ApiResponse.error('Patient profile already exists')
        );
      }

      const {
        dateOfBirth,
        sex,
        idType,
        idNumber,
        address,
        city,
        state,
        country,
        emergencyContact,
        allergies,
        bloodGroup,
        chronicConditions,
        currentMedications,
        insuranceInfo
      } = req.body;

      // Create member and patient in transaction
      const result = await prisma.$transaction(async (tx) => {
        const member = await tx.member.create({
          data: {
            tenantId,
            userId,
            dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
            sex,
            idType,
            idNumber,
            address,
            city,
            state,
            country: country || 'Nigeria',
            emergencyContact
          }
        });

        const patient = await tx.patient.create({
          data: {
            tenantId,
            memberId: member.id,
            mrn: generateMRN(),
            firstName: req.user!.firstName,
            lastName: req.user!.lastName,
            dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
            sex,
            phone: req.user!.phone,
            email: req.user!.email,
            address,
            city,
            state,
            country: country || 'Nigeria',
            allergies,
            bloodGroup,
            chronicConditions,
            currentMedications,
            insuranceInfo
          }
        });

        return { member, patient };
      });

      logger.info(`Patient profile created: ${result.patient.mrn}`);

      return res.status(201).json(
        ApiResponse.success(
          {
            ...result.member,
            ...result.patient
          },
          'Profile created successfully'
        )
      );
    } catch (error: any) {
      logger.error('Create patient profile error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to create profile', error.message)
      );
    }
  }

  static async updateProfile(req: Request, res: Response) {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json(
          ApiResponse.error('Unauthorized')
        );
      }

      const {
        dateOfBirth,
        sex,
        idType,
        idNumber,
        address,
        city,
        state,
        country,
        emergencyContact,
        allergies,
        bloodGroup,
        chronicConditions,
        currentMedications,
        insuranceInfo
      } = req.body;

      // Find member
      const member = await prisma.member.findUnique({
        where: { userId },
        include: { patient: true }
      });

      if (!member || !member.patient) {
        return res.status(404).json(
          ApiResponse.error('Patient profile not found')
        );
      }

      // Update member and patient in transaction
      const result = await prisma.$transaction(async (tx) => {
        const updatedMember = await tx.member.update({
          where: { id: member.id },
          data: {
            dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
            sex,
            idType,
            idNumber,
            address,
            city,
            state,
            country,
            emergencyContact
          }
        });

        const updatedPatient = await tx.patient.update({
          where: { id: member.patient!.id },
          data: {
            dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
            sex,
            address,
            city,
            state,
            country,
            allergies,
            bloodGroup,
            chronicConditions,
            currentMedications,
            insuranceInfo
          }
        });

        return { member: updatedMember, patient: updatedPatient };
      });

      logger.info(`Patient profile updated: ${result.patient.mrn}`);

      return res.status(200).json(
        ApiResponse.success(
          {
            ...result.member,
            ...result.patient
          },
          'Profile updated successfully'
        )
      );
    } catch (error: any) {
      logger.error('Update patient profile error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to update profile', error.message)
      );
    }
  }

  static async uploadProfilePicture(req: Request, res: Response) {
    try {
      if (!req.file) {
        return res.status(400).json(
          ApiResponse.error('No file uploaded')
        );
      }

      const profilePictureUrl = (req as any).cloudinaryUrl;
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json(
          ApiResponse.error('Unauthorized')
        );
      }

      // Update user profile picture
      await prisma.user.update({
        where: { id: userId },
        data: { profilePicture: profilePictureUrl }
      });

      logger.info(`Profile picture uploaded for user: ${userId}`);

      return res.status(200).json(
        ApiResponse.success(
          { profilePicture: profilePictureUrl },
          'Profile picture uploaded successfully'
        )
      );
    } catch (error: any) {
      logger.error('Upload profile picture error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to upload profile picture', error.message)
      );
    }
  }

  /**
   * Get patient consultations grouped by status (SCHEDULED and COMPLETED)
   * Returns a single data object with scheduled and completed arrays (limit 2 each)
   */
  static async getPatientConsultationsSummary(req: Request, res: Response) {
    try {
      const userId = req.user?.id;
      const tenantId = req.user?.tenantId;

      if (!userId || !tenantId) {
        return res.status(403).json(
          ApiResponse.error('Unauthorized: User or tenant not found')
        );
      }

      // Find the member record for this user
      const member = await prisma.member.findUnique({
        where: { userId },
      });

      if (!member) {
        return res.status(404).json(
          ApiResponse.error('Patient profile not found for this user')
        );
      }

      // Fetch SCHEDULED and COMPLETED consultations in parallel (limit 2 each)
      const [scheduledConsultations, completedConsultations] = await Promise.all([
        prisma.consultation.findMany({
          where: {
            tenantId,
            memberId: member.id,
            status: 'CONFIRMED',
          },
          take: 2,
          orderBy: { createdAt: 'desc' },
          include: {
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
            contacts: { orderBy: { contactNo: 'asc' } },
            subscription: true,
          },
        }),
        prisma.consultation.findMany({
          where: {
            tenantId,
            memberId: member.id,
            status: 'COMPLETED',
          },
          take: 2,
          orderBy: { createdAt: 'desc' },
          include: {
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
            contacts: { orderBy: { contactNo: 'asc' } },
            subscription: true,
          },
        }),
      ]);

      // Return single data object with scheduled and completed arrays
      return res.status(200).json(
        ApiResponse.success(
          {
            scheduled: scheduledConsultations,
            completed: completedConsultations,
          },
          'Patient consultations fetched successfully'
        )
      );
    } catch (error: any) {
      logger.error('getPatientConsultations error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to fetch patient consultations', error.message)
      );
    }
  }

  /**
   * Get patient by user ID from query parameter
   * Route: GET /api/v1/patients?user={userId}&t={timestamp}
   */
  static async getPatientByUserId(req: Request, res: Response) {
    try {
      const { user: patientUserId, t } = req.query;

      // Validate user parameter
      if (!patientUserId || typeof patientUserId !== 'string') {
        return res.status(400).json(
          ApiResponse.error('User parameter is required')
        );
      }

      // Fetch user data
      const user = await prisma.user.findUnique({
        where: { id: patientUserId },
        include: {
          member: {
            include: {
              patient: true
            }
          }
        }
      });

      if (!user) {
        return res.status(404).json(
          ApiResponse.error('User not found')
        );
      }

      // Get member and patient data
      const member = user.member;
      const patient = member?.patient;

      // Fetch latest consultation with notes (for vitals)
      let latestConsultationWithNotes = null;
      if (member?.id) {
        latestConsultationWithNotes = await prisma.consultation.findFirst({
          where: {
            memberId: member.id,
            consultationNotes: {
              isNot: null
            }
          },
          include: {
            consultationNotes: true
          },
          orderBy: {
            updatedAt: 'desc'
          }
        });
      }

      // Fetch most recent completed consultation (for lastVisit)
      let lastCompletedConsultation = null;
      if (member?.id) {
        lastCompletedConsultation = await prisma.consultation.findFirst({
          where: {
            memberId: member.id,
            status: 'COMPLETED',
            closedAt: {
              not: null
            }
          },
          orderBy: {
            closedAt: 'desc'
          }
        });
      }

      // Calculate age from dateOfBirth
      const dateOfBirth = user.dob 
        ? new Date(user.dob) 
        : (member?.dateOfBirth || patient?.dateOfBirth);
      
      let age: number | undefined;
      if (dateOfBirth) {
        const today = new Date();
        const birthDate = new Date(dateOfBirth);
        age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }
      }

      // Parse allergies from string to array
      const allergiesString = user.allergies || patient?.allergies;
      const allergies = allergiesString 
        ? allergiesString.split(',').map(a => a.trim()).filter(a => a.length > 0)
        : [];

      // Parse conditions from string to array
      const conditionsString = user.conditions || patient?.chronicConditions;
      const conditions = conditionsString
        ? conditionsString.split(',').map(c => c.trim()).filter(c => c.length > 0)
        : [];

      // Format emergency contact
      let emergencyContact: { name: string; phone: string; relationship?: string } | undefined;
      if (member?.emergencyContact) {
        const ec = member.emergencyContact as any;
        if (typeof ec === 'object') {
          emergencyContact = {
            name: ec.name || '',
            phone: ec.phone || '',
            relationship: ec.relationship
          };
        } else if (typeof ec === 'string') {
          // Try to parse if it's a JSON string
          try {
            const parsed = JSON.parse(ec);
            emergencyContact = {
              name: parsed.name || '',
              phone: parsed.phone || '',
              relationship: parsed.relationship
            };
          } catch {
            // If parsing fails, try to extract from string format like "Name - Phone"
            const parts = ec.split(' - ');
            if (parts.length >= 2) {
              emergencyContact = {
                name: parts[0].trim(),
                phone: parts[1].trim()
              };
            }
          }
        }
      }

      // Format vitals from ConsultationNote
      let vitals: {
        bloodPressure?: string;
        heartRate?: string;
        temperature?: string;
        weight?: string;
        height?: string;
        respiratoryRate?: string;
        oxygenSaturation?: string;
      } | undefined;

      if (latestConsultationWithNotes?.consultationNotes?.vitals) {
        const vitalsData = latestConsultationWithNotes.consultationNotes.vitals as any;
        if (typeof vitalsData === 'object') {
          vitals = {
            bloodPressure: vitalsData.bloodPressure || vitalsData.blood_pressure,
            heartRate: vitalsData.heartRate || vitalsData.heart_rate,
            temperature: vitalsData.temperature,
            weight: vitalsData.weight,
            height: vitalsData.height,
            respiratoryRate: vitalsData.respiratoryRate || vitalsData.respiratory_rate,
            oxygenSaturation: vitalsData.oxygenSaturation || vitalsData.oxygen_saturation
          };
        }
      }

      // Format last visit date
      let lastVisit: string | undefined;
      if (lastCompletedConsultation?.closedAt) {
        const date = new Date(lastCompletedConsultation.closedAt);
        lastVisit = date.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      }

      // Build address string
      const addressParts = [
        patient?.address || member?.address,
        patient?.city || member?.city,
        patient?.state || member?.state,
        patient?.country || member?.country || 'Nigeria'
      ].filter(Boolean);
      const address = addressParts.length > 0 ? addressParts.join(', ') : undefined;

      // Format response
      const response = {
        id: patientUserId || 'UNKNOWN',
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || patient?.phone || '',
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth).toISOString().split('T')[0] : undefined,
        gender: user.gender || patient?.sex || undefined,
        address: address,
        profilePicture: user.profilePicture || undefined,
        bloodType: user.bloodGroup || patient?.bloodGroup || undefined,
        allergies: allergies.length > 0 ? allergies : undefined,
        conditions: conditions.length > 0 ? conditions : undefined,
        emergencyContact: emergencyContact,
        vitals: vitals,
        lastVisit: lastVisit
      };

      return res.status(200).json(
        ApiResponse.success(response, 'Patient data fetched successfully')
      );
    } catch (error: any) {
      logger.error('Get patient by user ID error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to fetch patient data', error.message)
      );
    }
  }
}
