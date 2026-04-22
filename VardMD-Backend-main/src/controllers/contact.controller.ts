import { Request, Response } from 'express';
import prisma from '../config/database';
import { ApiResponse } from '../utils/ApiResponse';
import { logger } from '../utils/logger';
import { ContactFormStatus, ContactFormPriority } from '@prisma/client';

export class ContactController {
  static async submitContactForm(req: Request, res: Response) {
    try {
      const { name, email, organization, role, subject, message } = req.body;

      const contactForm = await prisma.contactForm.create({
        data: {
          name,
          email,
          organization,
          role,
          subject,
          message,
          ipAddress: req.ip || '',
          userAgent: req.get('user-agent'),
          status: ContactFormStatus.NEW,
          priority: ContactFormPriority.MEDIUM
        }
      });

      logger.info(`New contact form submission from: ${email}`);

      return res.status(201).json(
        ApiResponse.success(
          { id: contactForm.id },
          'Thank you for contacting us! We will get back to you within 24 hours.'
        )
      );
    } catch (error: any) {
      logger.error('Contact form submission error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to submit contact form', error.message)
      );
    }
  }

  static async getAllContactForms(req: Request, res: Response) {
    try {
      const {
        status,
        priority,
        page = 1,
        limit = 20,
        sortBy = 'createdAt'
      } = req.query;

      const where: any = {};

      if (status) where.status = status;
      if (priority) where.priority = priority;

      const skip = (Number(page) - 1) * Number(limit);

      // Determine sort order
      const sortField = (sortBy as string).startsWith('-')
        ? (sortBy as string).substring(1)
        : (sortBy as string);
      const sortOrder = (sortBy as string).startsWith('-') ? 'desc' : 'asc';

      const [contactForms, total] = await Promise.all([
        prisma.contactForm.findMany({
          where,
          orderBy: { [sortField]: sortOrder },
          skip,
          take: Number(limit)
        }),
        prisma.contactForm.count({ where })
      ]);

      return res.status(200).json(
        ApiResponse.success(
          contactForms,
          'Contact forms fetched successfully',
          {
            total,
            page: Number(page),
            limit: Number(limit),
            totalPages: Math.ceil(total / Number(limit))
          }
        )
      );
    } catch (error: any) {
      logger.error('Get contact forms error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to fetch contact forms', error.message)
      );
    }
  }

  static async getContactForm(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const contactForm = await prisma.contactForm.findUnique({
        where: { id }
      });

      if (!contactForm) {
        return res.status(404).json(
          ApiResponse.error('Contact form not found')
        );
      }

      return res.status(200).json(
        ApiResponse.success(contactForm, 'Contact form fetched successfully')
      );
    } catch (error: any) {
      logger.error('Get contact form error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to fetch contact form', error.message)
      );
    }
  }

  static async updateContactFormStatus(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status, priority, response } = req.body;

      const updateData: any = {};
      if (status) updateData.status = status;
      if (priority) updateData.priority = priority;
      if (response) {
        updateData.response = response;
        updateData.respondedAt = new Date();
      }

      const contactForm = await prisma.contactForm.update({
        where: { id },
        data: updateData
      });

      logger.info(`Contact form updated: ${id}`);

      return res.status(200).json(
        ApiResponse.success(contactForm, 'Contact form updated successfully')
      );
    } catch (error: any) {
      if (error.code === 'P2025') {
        return res.status(404).json(
          ApiResponse.error('Contact form not found')
        );
      }

      logger.error('Update contact form error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to update contact form', error.message)
      );
    }
  }

  static async deleteContactForm(req: Request, res: Response) {
    try {
      const { id } = req.params;

      await prisma.contactForm.delete({
        where: { id }
      });

      logger.info(`Contact form deleted: ${id}`);

      return res.status(200).json(
        ApiResponse.success(null, 'Contact form deleted successfully')
      );
    } catch (error: any) {
      if (error.code === 'P2025') {
        return res.status(404).json(
          ApiResponse.error('Contact form not found')
        );
      }

      logger.error('Delete contact form error:', error);
      return res.status(500).json(
        ApiResponse.error('Failed to delete contact form', error.message)
      );
    }
  }
}
