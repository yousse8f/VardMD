import axios from 'axios';
import { config } from '../config/env';
import { logger } from '../utils/logger';

class PaystackService {
  private secretKey: string;
  private baseUrl = 'https://api.paystack.co';

  constructor() {
    this.secretKey = config.paystack.secretKey;
    if (!this.secretKey) {
      logger.warn('Paystack secret key not configured');
    }
  }

  private getHeaders() {
    return {
      Authorization: `Bearer ${this.secretKey}`,
      'Content-Type': 'application/json',
    };
  }

  /**
   * Initialize a payment transaction
   */
  async initializeTransaction(data: {
    email: string;
    amount: number; // in kobo (smallest currency unit)
    currency?: string;
    reference?: string;
    callback_url?: string;
    metadata?: Record<string, any>;
  }) {
    try {
      const response = await axios.post(
        `${this.baseUrl}/transaction/initialize`,
        {
          email: data.email,
          amount: data.amount,
          currency: data.currency || 'NGN',
          reference: data.reference,
          callback_url: data.callback_url,
          metadata: data.metadata || {},
        },
        {
          headers: this.getHeaders(),
        }
      );

      if (response.data.status) {
        return {
          success: true,
          authorization_url: response.data.data.authorization_url,
          access_code: response.data.data.access_code,
          reference: response.data.data.reference,
        };
      }

      throw new Error(response.data.message || 'Failed to initialize transaction');
    } catch (error: any) {
      logger.error('Paystack initialize transaction error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to initialize Paystack transaction';
      throw new Error(errorMessage);
    }
  }

  /**
   * Verify a payment transaction
   */
  async verifyTransaction(reference: string) {
    try {
      const response = await axios.get(
        `${this.baseUrl}/transaction/verify/${reference}`,
        {
          headers: this.getHeaders(),
        }
      );

      if (response.data.status && response.data.data.status === 'success') {
        return {
          success: true,
          status: response.data.data.status,
          amount: response.data.data.amount,
          currency: response.data.data.currency,
          reference: response.data.data.reference,
          customer: response.data.data.customer,
          authorization: response.data.data.authorization,
          paidAt: response.data.data.paid_at,
          metadata: response.data.data.metadata,
        };
      }

      return {
        success: false,
        status: response.data.data?.status || 'failed',
        message: response.data.message || 'Transaction verification failed',
      };
    } catch (error: any) {
      logger.error('Paystack verify transaction error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to verify Paystack transaction';
      throw new Error(errorMessage);
    }
  }

  /**
   * Create a customer
   */
  async createCustomer(data: {
    email: string;
    first_name?: string;
    last_name?: string;
    phone?: string;
    metadata?: Record<string, any>;
  }) {
    try {
      const response = await axios.post(
        `${this.baseUrl}/customer`,
        {
          email: data.email,
          first_name: data.first_name,
          last_name: data.last_name,
          phone: data.phone,
          metadata: data.metadata || {},
        },
        {
          headers: this.getHeaders(),
        }
      );

      if (response.data.status) {
        return {
          success: true,
          customer: response.data.data,
        };
      }

      throw new Error(response.data.message || 'Failed to create customer');
    } catch (error: any) {
      logger.error('Paystack create customer error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to create Paystack customer';
      throw new Error(errorMessage);
    }
  }
}

export default new PaystackService();

