import { NextFunction, Request, Response } from "express";
import { PrismaClient, AvailabilityStatus, ProviderStatus } from "@prisma/client";
import { ApiResponse } from "../utils/ApiResponse";
import { logger } from "../utils/logger";
import { paginate } from "../utils/paginate";

const prisma = new PrismaClient();
// ✅ Custom retry helper (no external library needed)
async function retry<T>(fn: () => Promise<T>, retries = 3, delay = 500): Promise<T> {
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            return await fn();
        } catch (error) {
            if (attempt === retries) throw error;
            logger.warn(`Attempt ${attempt} failed. Retrying in ${delay * attempt}ms...`);
            await new Promise((res) => setTimeout(res, delay * attempt)); // exponential backoff
        }
    }
    throw new Error("Failed after multiple retries");
}
export default class ProviderAvailabilityController {


    static async getByProvider(req: Request, res: Response, next: NextFunction) {
        try {
            const { providerId } = req.params;

            if (!providerId || providerId.trim() === "") {
                return res
                    .status(400)
                    .json(ApiResponse.error("Valid Provider ID is required"));
            }

            // ---------------- Extract filters ----------------
            const filters: any = { providerId };

            const status = req.query.status as AvailabilityStatus | undefined;
            const weekday = req.query.weekday
                ? parseInt(req.query.weekday as string)
                : undefined;
            const fromDate = req.query.fromDate
                ? new Date(req.query.fromDate as string)
                : undefined;
            const toDate = req.query.toDate
                ? new Date(req.query.toDate as string)
                : undefined;

            if (status) filters.status = status;
            if (weekday !== undefined) {
                if (isNaN(weekday) || weekday < 0 || weekday > 6) {
                    return res
                        .status(400)
                        .json(ApiResponse.error("weekday must be between 0 and 6"));
                }
                filters.weekday = weekday;
            }

            if (fromDate || toDate) {
                filters.AND = [];
                if (fromDate && !isNaN(fromDate.getTime())) {
                    filters.AND.push({ effectiveFrom: { gte: fromDate } });
                }
                if (toDate && !isNaN(toDate.getTime())) {
                    filters.AND.push({ effectiveTo: { lte: toDate } });
                }
            }

            // ---------------- Paginate ----------------
            const { docs, meta } = await paginate(
                prisma.providerAvailability,
                {
                    ...req.query,
                    searchFields: ["status"], // optional: add fields that support text search
                    filters,
                }
            );

            // ---------------- Success ----------------
            return res.json(
                ApiResponse.success(
                    { ...meta, docs },
                    "Provider availability fetched successfully"
                )
            );
        } catch (error: any) {
            logger.error("getByProvider error:", error);
            next(error);
        }
    }



    static async createProviderAvailability(req: Request, res: Response) {
        try {
            const { 
                providerId: providerIdFromBody, 
                slots,
                // Optional provider data for auto-creation
                profession,
                specialties,
                licenseNo,
                licenseCountry,
                yearsExperience,
                bio
            } = req.body;
            const authUser: any = (req as any).user;

            // Determine providerId: prefer body, otherwise resolve by authenticated user
            let providerId: string | null = providerIdFromBody ?? null;

            if (!Array.isArray(slots) || slots.length === 0) {
                return res.status(400).json(ApiResponse.error("Slots must be a non-empty array"));
            }

            // Try to resolve provider by ID first; if not present or not found, resolve by userId
            let provider = providerId
                ? await prisma.careProvider.findUnique({ where: { id: providerId } })
                : null;

            if (!provider && authUser?.id) {
                provider = await prisma.careProvider.findFirst({
                    where: { userId: authUser.id },
                });
                if (provider) {
                    providerId = provider.id;
                }
            }

            // If still no provider, auto-create a careProvider for this authenticated user
            if (!provider && authUser?.id) {
                const data: any = {
                    user: { connect: { id: authUser.id } },
                    profession: profession || "Doctor", // Use provided profession or default
                    status: ProviderStatus.APPLIED,
                    specialties: specialties || "General", // Use provided specialties or default
                    licenseNo: licenseNo || null,
                    licenseCountry: licenseCountry || null,
                    yearsExperience: yearsExperience || 0,
                    bio: bio || "",
                    rating: 0
                };
                if (authUser.tenantId) {
                    data.tenant = { connect: { id: authUser.tenantId } };
                }
                provider = await prisma.careProvider.create({ data });
                providerId = provider.id;
            }

            if (!provider) {
                return res.status(404).json(ApiResponse.error("Provider not found"));
            }

            // Map slots and cast status to Prisma enum
            const formattedSlots = slots.map(slot => {
                if (!Object.values(AvailabilityStatus).includes(slot.status)) {
                    throw new Error(`Invalid status: ${slot.status}`);
                }

                return {
                    providerId: providerId!, // Non-null assertion since we verified provider exists above
                    status: slot.status as AvailabilityStatus, // ✅ cast to enum
                    tz: slot.tz || "UTC",
                    weekday: slot.weekday,
                    startTime: slot.startTime,
                    endTime: slot.endTime,
                    effectiveFrom: slot.effectiveFrom ? new Date(slot.effectiveFrom) : null,
                    effectiveTo: slot.effectiveTo ? new Date(slot.effectiveTo) : null
                };
            });

            // Create slots in DB
            const createdSlots = await prisma.providerAvailability.createMany({
                data: formattedSlots,
                skipDuplicates: true,
            });

            return res.status(201).json(ApiResponse.success({
                message: "Availability slots created successfully",
                createdCount: createdSlots.count
            }));

        } catch (error: any) {
            logger.error("Create provider availability error:", error);
            return res.status(500).json(ApiResponse.error("Failed to create availability", error.message));
        }
    }

    // ================================
    // Update availability
    // ================================
    static async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const updateData = req.body;

            const existing = await prisma.providerAvailability.findUnique({ where: { id } });
            if (!existing) return res.status(404).json(ApiResponse.error("Availability not found"));

            const updated = await prisma.providerAvailability.update({
                where: { id },
                data: {
                    ...updateData,
                    status: updateData.status ? updateData.status as AvailabilityStatus : existing.status,
                    effectiveFrom: updateData.effectiveFrom ? new Date(updateData.effectiveFrom) : existing.effectiveFrom,
                    effectiveTo: updateData.effectiveTo ? new Date(updateData.effectiveTo) : existing.effectiveTo
                }
            });

            return res.status(200).json(ApiResponse.success(updated));

        } catch (error: any) {
            logger.error("Update provider availability error:", error);
            return res.status(500).json(ApiResponse.error("Failed to update availability", error.message));
        }
    }

    // ================================
    // Delete availability
    // ================================
    static async delete(req: Request, res: Response) {
        try {
            const { id } = req.params;

            const existing = await prisma.providerAvailability.findUnique({ where: { id } });
            if (!existing) return res.status(404).json(ApiResponse.error("Availability not found"));

            await prisma.providerAvailability.delete({ where: { id } });

            return res.status(200).json(ApiResponse.success({ message: "Availability deleted successfully" }));

        } catch (error: any) {
            logger.error("Delete provider availability error:", error);
            return res.status(500).json(ApiResponse.error("Failed to delete availability", error.message));
        }
    }
    // ================================
    // Get supported channels for provider
    // ================================
    static async getConsultationModes(req: Request, res: Response) {
        try {
            const { providerId } = req.params;

            if (!providerId?.trim()) {
                return res.status(400).json(ApiResponse.error("Valid Provider ID is required"));
            }

            const provider = await prisma.careProvider.findUnique({
                where: { id: providerId },
                select: {
                    availability: {
                        where: { status: AvailabilityStatus.ON },
                        select: { id: true },
                        take: 1
                    },
                    user: {
                        select: {
                            staff: {
                                select: { id: true },
                                take: 1
                            }
                        }
                    }
                }
            });

            if (!provider) {
                return res.status(404).json(ApiResponse.error("Provider not found"));
            }

            const modes: string[] = ['chat'];

            if (provider.availability.length > 0) {
                modes.push('video');
            }
            if (provider.user?.staff?.length > 0) {
                modes.push('inperson');
            }

            return res.status(200).json(ApiResponse.success({
                providerId,
                modes,
                message: "List of consultation modes that doctor supports"
            }));
        } catch (error: any) {
            logger.error("getConsultationModes error:", error);
            return res.status(500).json(ApiResponse.error("Failed to fetch modes"));
        }
    }
}
