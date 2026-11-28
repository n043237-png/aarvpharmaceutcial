/**
 * AARV Pharmaceutical - Centralized Multi-Channel Notification Engine
 * Dispatches simulated & integrated Email, SMS, WhatsApp Business API, and In-App alerts
 * for clinical consultations, order shipments, low-stock thresholds, and dealer workflows.
 */

import logger from '../config/logger.js';

export type NotificationChannel = 'IN_APP' | 'EMAIL' | 'SMS' | 'WHATSAPP';

export interface NotificationRecord {
  id: string;
  userId?: string;
  recipientEmail?: string;
  recipientPhone?: string;
  channel: NotificationChannel;
  title: string;
  message: string;
  type: 'ORDER_UPDATE' | 'CLINICAL_ADVICE' | 'INVENTORY_ALERT' | 'DEALER_APPROVAL' | 'PROMO';
  isRead: boolean;
  actionUrl?: string;
  createdAt: string;
}

export class NotificationService {
  private notifications: NotificationRecord[] = [];

  constructor() {
    this.seedSampleNotifications();
  }

  private seedSampleNotifications() {
    this.notifications = [
      {
        id: 'notif-1',
        userId: 'usr-admin-1',
        channel: 'IN_APP',
        title: 'New Bulk Order Dispatched',
        message: 'Order #AARV-B2B-2026-081 (₹69,175) dispatched from Solan to Himalayan Ayur Medicos.',
        type: 'ORDER_UPDATE',
        isRead: false,
        actionUrl: '/dashboard/admin',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'notif-2',
        userId: 'usr-cust-1',
        channel: 'WHATSAPP',
        recipientPhone: '+91 98112 34567',
        title: 'Order Shipped via BlueDart',
        message: 'Namaste Vikramaditya ji. Your AARV order #AARV-2026-9041 has been dispatched with tracking #BLUEDART-88902144.',
        type: 'ORDER_UPDATE',
        isRead: true,
        actionUrl: '/portal/customer',
        createdAt: new Date(Date.now() - 3600000).toISOString(),
      },
    ];
  }

  public dispatchNotification(params: {
    userId?: string;
    recipientEmail?: string;
    recipientPhone?: string;
    channel?: NotificationChannel;
    title: string;
    message: string;
    type: NotificationRecord['type'];
    actionUrl?: string;
  }): NotificationRecord {
    const record: NotificationRecord = {
      id: `notif-${Date.now()}`,
      userId: params.userId,
      recipientEmail: params.recipientEmail,
      recipientPhone: params.recipientPhone,
      channel: params.channel || 'IN_APP',
      title: params.title,
      message: params.message,
      type: params.type,
      isRead: false,
      actionUrl: params.actionUrl,
      createdAt: new Date().toISOString(),
    };

    this.notifications.unshift(record);

    logger.info(
      `Notification dispatched [${record.channel}] [${record.type}]: "${record.title}" -> ${
        record.recipientPhone || record.recipientEmail || record.userId || 'Broadcast'
      }`
    );

    return record;
  }

  public getUserNotifications(userId: string): NotificationRecord[] {
    return this.notifications.filter((n) => n.userId === userId || !n.userId);
  }

  public markAsRead(notificationId: string): boolean {
    const notif = this.notifications.find((n) => n.id === notificationId);
    if (notif) {
      notif.isRead = true;
      return true;
    }
    return false;
  }
}

export const notificationService = new NotificationService();
