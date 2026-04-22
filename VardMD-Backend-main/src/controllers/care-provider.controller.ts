import { Request, Response } from 'express';
import prisma from '../config/database';
import { ApiResponse } from '../utils/ApiResponse';

import { ProviderStatus, AvailabilityStatus } from '@prisma/client';

export class CareProviderController {

  // =================== CREATE PROVIDER ===================
  static async createProvider(req: Request, res: Response) {
    const tenantId = req.user?.tenantId;
    try {
      const {
     
        userId,
        profession,
        specialties,
        licenseNo,
        licenseCountry,
        yearsExperience,
        status,
        bio,
        rating
      } = req.body;

      if (!tenantId || !userId || !profession || !status) {
        return res.status(400).json(ApiResponse.error('tenantId, userId, profession, and status are required'));
      }

      if (!Object.values(ProviderStatus).includes(status)) {
        return res.status(400).json(ApiResponse.error('Invalid provider status'));
      }

      const provider = await prisma.careProvider.create({
        data: {
          tenant: { connect: { id: tenantId } },
    user: { connect: { id: userId } },  
          profession,
          specialties,
          licenseNo,
          licenseCountry,
          yearsExperience,
          status,
          bio,
          rating
        },
      });


      return res.status(201).json(ApiResponse.success(provider, 'Care provider created successfully'));
    } catch (error: any) {
      return res.status(500).json(ApiResponse.error('Failed to create provider', error.message));
    }
  }

  // =================== GET PROVIDERS ===================
  static async getProviders(req: Request, res: Response) {
    try {
      const {
        page = 1,
        limit = 20,
        sortBy = 'createdAt:desc',
        search = '',
        ...filters
      } = req.query;

      const pageNum = Math.max(Number(page) || 1, 1);
      const limitNum = Math.min(Math.max(Number(limit) || 20, 1), 100);
      const skip = (pageNum - 1) * limitNum;

      // ✅ Build base where clause
      const where: any = {};
      const userWhere: any = {}; // collect nested user filters

      // ✅ Direct careProvider filters
      if (filters.status && Object.values(ProviderStatus).includes(filters.status as ProviderStatus)) {
        where.status = filters.status;
      }

      if (filters.profession) {
        where.profession = { contains: String(filters.profession), mode: 'insensitive' };
      }

      if (filters.specialties) {
        where.specialties = { contains: String(filters.specialties), mode: 'insensitive' };
      }

      if (filters.licenseCountry) {
        where.licenseCountry = { contains: String(filters.licenseCountry), mode: 'insensitive' };
      }

      if (filters.userId) {
        where.userId = String(filters.userId);
      }

      if (filters.rating && !isNaN(Number(filters.rating))) {
        where.rating = { gte: Number(filters.rating) };
      }

      if (filters.yearsExperience && !isNaN(Number(filters.yearsExperience))) {
        where.yearsExperience = { gte: Number(filters.yearsExperience) };
      }

      // ✅ Extract user.* filters like user.tenantId
      Object.keys(filters).forEach((key) => {
        if (key.startsWith('user.')) {
          const field = key.split('.')[1];
          userWhere[field] = { contains: String(filters[key]), mode: 'insensitive' };
        }
      });

      // ✅ Add global search (string fields only)
      const orConditions: any[] = [];

      if (search && String(search).trim() !== '') {
        const searchTerm = String(search).trim();

        orConditions.push(
          { profession: { contains: searchTerm, mode: 'insensitive' } },
          { specialties: { contains: searchTerm, mode: 'insensitive' } },
          { licenseNo: { contains: searchTerm, mode: 'insensitive' } },
          { licenseCountry: { contains: searchTerm, mode: 'insensitive' } },
          { bio: { contains: searchTerm, mode: 'insensitive' } },
          {
            user: {
              OR: [
                { firstName: { contains: searchTerm, mode: 'insensitive' } },
                { lastName: { contains: searchTerm, mode: 'insensitive' } },
                { email: { contains: searchTerm, mode: 'insensitive' } },
                { phone: { contains: searchTerm, mode: 'insensitive' } },
                { tenantId: { contains: searchTerm, mode: 'insensitive' } },
              ],
            },
          }
        );

        // ENUM matches for ProviderStatus or Role
        if (Object.values(ProviderStatus).includes(searchTerm as ProviderStatus)) {
          orConditions.push({ status: searchTerm });
        }
        if (['PATIENT', 'PROVIDER', 'ADMIN'].includes(searchTerm.toUpperCase())) {
          orConditions.push({ user: { role: searchTerm.toUpperCase() } });
        }
      }

      // ✅ Merge nested user filter if present
      if (Object.keys(userWhere).length > 0) {
        where.user = userWhere;
      }

      // ✅ If there are search conditions, merge safely
      if (orConditions.length > 0) {
        where.OR = orConditions;
      }

      // ✅ Sorting
      const orderBy: any[] = [];
      String(sortBy)
        .split(',')
        .forEach((s) => {
          const [field, order] = s.split(':');
          if (field) orderBy.push({ [field]: order === 'asc' ? 'asc' : 'desc' });
        });
      if (orderBy.length === 0) orderBy.push({ createdAt: 'desc' });

      // ✅ Fetch data safely
      const [providers, total] = await Promise.all([
        prisma.careProvider.findMany({
          where,
          include: {
            user: {
              select: {
                id: true,
                tenantId: true,
                email: true,
                phone: true,
                firstName: true,
                lastName: true,
                role: true,
                isActive: true,
                isVerified: true,
                emailVerified: true,
                phoneVerified: true,
                twoFactorEnabled: true,
                profilePicture: true,
                timezone: true,
                language: true,
                lastLoginAt: true,
                lastLoginIP: true,
                createdAt: true,
                updatedAt: true,
              },
            },
            availability: true,
          },
          skip,
          take: limitNum,
          orderBy,
        }),
        prisma.careProvider.count({ where }),
      ]);

      // ✅ Respond
      return res.status(200).json(
        ApiResponse.success(
          providers,
          'Providers fetched successfully',
          {
            total,
            page: pageNum,
            limit: limitNum,
            totalPages: Math.ceil(total / limitNum),
          }
        )
      );
    } catch (error: any) {
      console.error('❌ getProviders error:', error);
      return res
        .status(500)
        .json(ApiResponse.error('Failed to fetch providers', error.message));
    }
  }


  // =================== GET PROVIDER BY ID ===================
  static async getProviderById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const provider = await prisma.careProvider.findUnique({
        where: { id },
        include: { user: true, availability: true },
      });

      if (!provider) {
        return res.status(404).json(ApiResponse.error('Provider not found'));
      }

      return res.status(200).json(ApiResponse.success(provider, 'Provider fetched successfully'));
    } catch (error: any) {
      return res.status(500).json(ApiResponse.error('Failed to fetch provider', error.message));
    }
  }

  // =================== UPDATE PROVIDER ===================
  static async updateProvider(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = req.body;

      if (data.status && !Object.values(ProviderStatus).includes(data.status)) {
        return res.status(400).json(ApiResponse.error('Invalid provider status'));
      }

      const provider = await prisma.careProvider.update({
        where: { id },
        data,
      });

      return res.status(200).json(ApiResponse.success(provider, 'Provider updated successfully'));
    } catch (error: any) {
      if (error.code === 'P2025') {
        return res.status(404).json(ApiResponse.error('Provider not found'));
      }
      return res.status(500).json(ApiResponse.error('Failed to update provider', error.message));
    }
  }

  // =================== DELETE PROVIDER ===================
  static async deleteProvider(req: Request, res: Response) {
    try {
      const { id } = req.params;

      await prisma.careProvider.delete({ where: { id } });

      return res.status(200).json(ApiResponse.success(null, 'Provider deleted successfully'));
    } catch (error: any) {
      if (error.code === 'P2025') {
        return res.status(404).json(ApiResponse.error('Provider not found'));
      }
      return res.status(500).json(ApiResponse.error('Failed to delete provider', error.message));
    }
  }

  // =================== CREATE AVAILABILITY ===================
  static async createAvailability(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status, tz, weekday, startTime, endTime, effectiveFrom, effectiveTo } = req.body;

      if (!status || !Object.values(AvailabilityStatus).includes(status)) {
        return res.status(400).json(ApiResponse.error('Invalid availability status'));
      }

      const availability = await prisma.providerAvailability.create({
        data: {
          providerId: id,
          status,
          tz,
          weekday,
          startTime,
          endTime,
          effectiveFrom: effectiveFrom ? new Date(effectiveFrom) : undefined,
          effectiveTo: effectiveTo ? new Date(effectiveTo) : undefined,
        },
      });

      return res.status(201).json(ApiResponse.success(availability, 'Availability created successfully'));
    } catch (error: any) {
      return res.status(500).json(ApiResponse.error('Failed to create availability', error.message));
    }
  }

  // =================== GET AVAILABILITY ===================
  static async getAvailability(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const availability = await prisma.providerAvailability.findMany({ where: { providerId: id } });

      return res.status(200).json(ApiResponse.success(availability, 'Availability fetched successfully'));
    } catch (error: any) {
      return res.status(500).json(ApiResponse.error('Failed to fetch availability', error.message));
    }
  }

  // =================== UPDATE AVAILABILITY ===================
  static async updateAvailability(req: Request, res: Response) {
    try {
      const { availabilityId } = req.params;
      const data = req.body;

      if (data.status && !Object.values(AvailabilityStatus).includes(data.status)) {
        return res.status(400).json(ApiResponse.error('Invalid availability status'));
      }

      const availability = await prisma.providerAvailability.update({
        where: { id: availabilityId },
        data: {
          ...data,
          effectiveFrom: data.effectiveFrom ? new Date(data.effectiveFrom) : undefined,
          effectiveTo: data.effectiveTo ? new Date(data.effectiveTo) : undefined,
        },
      });

      return res.status(200).json(ApiResponse.success(availability, 'Availability updated successfully'));
    } catch (error: any) {
      if (error.code === 'P2025') {
        return res.status(404).json(ApiResponse.error('Availability not found'));
      }
      return res.status(500).json(ApiResponse.error('Failed to update availability', error.message));
    }
  }

  // =================== DELETE AVAILABILITY ===================
  static async deleteAvailability(req: Request, res: Response) {
    try {
      const { availabilityId } = req.params;

      await prisma.providerAvailability.delete({ where: { id: availabilityId } });

      return res.status(200).json(ApiResponse.success(null, 'Availability deleted successfully'));
    } catch (error: any) {
      if (error.code === 'P2025') {
        return res.status(404).json(ApiResponse.error('Availability not found'));
      }
      return res.status(500).json(ApiResponse.error('Failed to delete availability', error.message));
    }
  }

  // =================== CREATE OR UPDATE MY PROVIDER (FOR PROVIDER ROLE) ===================
  static async createOrUpdateMyProvider(req: Request, res: Response) {
    try {
      const authUser: any = req.user;
      const tenantId = authUser?.tenantId;
      const userId = authUser?.id;

      if (!userId) {
        return res.status(401).json(ApiResponse.error('Unauthorized'));
      }

      if (!tenantId) {
        return res.status(400).json(ApiResponse.error('Tenant ID is required'));
      }

      const {
        profession,
        specialties,
        licenseNo,
        licenseCountry,
        yearsExperience,
        bio
      } = req.body;

      // Check if provider already exists
      const existingProvider = await prisma.careProvider.findFirst({
        where: { userId }
      });

      let provider;

      if (existingProvider) {
        // Update existing provider
        const updateData: any = {};
        if (profession !== undefined) updateData.profession = profession;
        if (specialties !== undefined) updateData.specialties = specialties;
        if (licenseNo !== undefined) updateData.licenseNo = licenseNo;
        if (licenseCountry !== undefined) updateData.licenseCountry = licenseCountry;
        if (yearsExperience !== undefined && yearsExperience !== null && yearsExperience !== '') {
          updateData.yearsExperience = parseInt(yearsExperience, 10);
        }
        if (bio !== undefined) updateData.bio = bio;

        provider = await prisma.careProvider.update({
          where: { id: existingProvider.id },
          data: updateData,
          include: { user: true }
        });
      } else {
        // Create new provider
        const createData: any = {
          tenant: { connect: { id: tenantId } },
          user: { connect: { id: userId } },
          profession: profession || 'Doctor',
          specialties: specialties || null,
          licenseNo: licenseNo || null,
          licenseCountry: licenseCountry || null,
          yearsExperience: (yearsExperience !== undefined && yearsExperience !== null && yearsExperience !== '') 
            ? parseInt(yearsExperience, 10) 
            : null,
          status: ProviderStatus.APPLIED,
          bio: bio || null,
          rating: 0
        };

        provider = await prisma.careProvider.create({
          data: createData,
          include: { user: true }
        });
      }

      return res.status(existingProvider ? 200 : 201).json(
        ApiResponse.success(
          provider,
          existingProvider ? 'Provider profile updated successfully' : 'Provider profile created successfully'
        )
      );
    } catch (error: any) {
      console.error('❌ createOrUpdateMyProvider error:', error);
      return res.status(500).json(ApiResponse.error('Failed to create/update provider', error.message));
    }
  }
}
