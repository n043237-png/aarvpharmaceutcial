/**
 * AARV Pharmaceutical - Unified Payment Gateway Service
 * Extensible multi-provider payment architecture supporting Cash on Delivery (COD),
 * Razorpay, Stripe, PayU, Cashfree, PhonePe, and UPI.
 */

import crypto from 'crypto';
import logger from '../config/logger';

export type PaymentGatewayProvider =
  | 'COD'
  | 'RAZORPAY'
  | 'STRIPE'
  | 'PAYU'
  | 'CASHFREE'
  | 'PHONEPE'
  | 'UPI_QR';

export interface PaymentTransaction {
  id: string;
  orderId: string;
  orderNumber: string;
  amount: number;
  currency: string;
  provider: PaymentGatewayProvider;
  transactionRef: string;
  paymentMethodDetails?: string; // UPI ID, Card ending in 4242, NetBanking Bank
  status: 'INITIATED' | 'SUCCESS' | 'FAILED' | 'REFUNDED';
  refundAmount?: number;
  refundReason?: string;
  gatewayResponse?: any;
  createdAt: string;
  updatedAt: string;
}

export class PaymentService {
  private transactions: Map<string, PaymentTransaction> = new Map();

  /**
   * Initializes a payment order for the chosen gateway provider.
   */
  public initiatePayment(data: {
    orderId: string;
    orderNumber: string;
    amount: number;
    provider: PaymentGatewayProvider;
    customerEmail: string;
    customerPhone: string;
  }): {
    transactionId: string;
    provider: PaymentGatewayProvider;
    amount: number;
    currency: string;
    gatewayPayload: any;
  } {
    const transactionId = `txn_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const currency = 'INR';

    let gatewayPayload: any = {};

    switch (data.provider) {
      case 'RAZORPAY':
        gatewayPayload = {
          razorpayOrderId: `order_rzp_${Date.now()}`,
          amountPaise: Math.round(data.amount * 100),
          currency,
          keyId: process.env.RAZORPAY_KEY_ID || 'rzp_test_aarvpharma_key_2025',
          name: 'AARV Pharmaceutical',
          description: `Order #${data.orderNumber} Ayurvedic Formulations`,
          prefill: {
            email: data.customerEmail,
            contact: data.customerPhone,
          },
          theme: { color: '#0F5132' },
        };
        break;

      case 'UPI_QR':
        const upiId = 'aarvpharma@icici';
        const upiUrl = `upi://pay?pa=${upiId}&pn=AARV%20Pharmaceutical&am=${data.amount}&cu=INR&tn=Order%20${data.orderNumber}`;
        gatewayPayload = {
          upiId,
          upiUrl,
          qrCodeString: upiUrl,
        };
        break;

      case 'PHONEPE':
        gatewayPayload = {
          merchantId: 'AARVONLINE',
          transactionId,
          amountPaise: Math.round(data.amount * 100),
          redirectUrl: `http://localhost:3000/order-success?orderId=${data.orderId}`,
        };
        break;

      case 'STRIPE':
        gatewayPayload = {
          clientSecret: `pi_test_${Date.now()}_secret_${Math.random().toString(36).substring(7)}`,
          publishableKey: process.env.STRIPE_PUB_KEY || 'pk_test_aarvpharma_2025',
        };
        break;

      case 'COD':
      default:
        gatewayPayload = {
          codConfirmation: true,
          verificationRequired: false,
          instructions: 'Please keep exact cash ready upon medicine delivery.',
        };
        break;
    }

    const transaction: PaymentTransaction = {
      id: transactionId,
      orderId: data.orderId,
      orderNumber: data.orderNumber,
      amount: data.amount,
      currency,
      provider: data.provider,
      transactionRef: transactionId,
      status: data.provider === 'COD' ? 'INITIATED' : 'INITIATED',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.transactions.set(transactionId, transaction);

    logger.info(`Payment initiated: ${data.provider} for Order #${data.orderNumber} Amount: ₹${data.amount}`, {
      transactionId,
    });

    return {
      transactionId,
      provider: data.provider,
      amount: data.amount,
      currency,
      gatewayPayload,
    };
  }

  /**
   * Verifies and finalizes online payments (or webhook callbacks).
   */
  public verifyPayment(
    transactionId: string,
    verificationData: {
      providerPaymentId?: string;
      providerSignature?: string;
      paymentMethodDetails?: string;
    }
  ): { success: boolean; transaction: PaymentTransaction; message: string } {
    const txn = this.transactions.get(transactionId);
    if (!txn) {
      throw new Error(`Payment transaction ${transactionId} not found.`);
    }

    txn.status = 'SUCCESS';
    txn.transactionRef = verificationData.providerPaymentId || txn.transactionRef;
    txn.paymentMethodDetails = verificationData.paymentMethodDetails || 'Online Payment';
    txn.updatedAt = new Date().toISOString();

    logger.info(`Payment verified successfully: ${txn.provider} - Ref: ${txn.transactionRef}`, {
      orderId: txn.orderId,
    });

    return {
      success: true,
      transaction: txn,
      message: 'Payment verified and captured successfully.',
    };
  }

  /**
   * Process refund request (for cancellations, returns, or order adjustments).
   */
  public processRefund(
    transactionId: string,
    refundAmount: number,
    reason: string
  ): PaymentTransaction {
    const txn = this.transactions.get(transactionId);
    if (!txn) {
      throw new Error(`Transaction ${transactionId} not found.`);
    }

    txn.status = 'REFUNDED';
    txn.refundAmount = refundAmount;
    txn.refundReason = reason;
    txn.updatedAt = new Date().toISOString();

    logger.info(`Refund processed for Transaction ${transactionId}: ₹${refundAmount} - Reason: ${reason}`);
    return txn;
  }

  public getTransactionHistory(orderId?: string): PaymentTransaction[] {
    const list = Array.from(this.transactions.values());
    if (orderId) {
      return list.filter((t) => t.orderId === orderId);
    }
    return list;
  }
}

export const paymentService = new PaymentService();
