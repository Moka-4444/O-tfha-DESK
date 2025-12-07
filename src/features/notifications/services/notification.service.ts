import { Notification, NotificationType } from '../types';

const API_BASE = '/api/notifications';

export const NotificationService = {
    // Get user notifications
    async getNotifications(): Promise<Notification[]> {
        const response = await fetch(API_BASE, {
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch notifications');
        }

        const result = await response.json();
        return result.data;
    },

    // Mark notification as read
    async markAsRead(id: string): Promise<void> {
        const response = await fetch(`${API_BASE}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to mark notification as read');
        }
    },

    // Mark all notifications as read
    async markAllAsRead(notifications: Notification[]): Promise<void> {
        const unreadNotifications = notifications.filter((n) => !n.read);

        await Promise.all(
            unreadNotifications.map((notification) =>
                this.markAsRead(notification.id!)
            )
        );
    },

    // Get unread notifications (client-side helper)
    getUnreadNotifications(notifications: Notification[]): Notification[] {
        return notifications.filter((n) => !n.read);
    },

    // Get unread count (client-side helper)
    getUnreadCount(notifications: Notification[]): number {
        return notifications.filter((n) => !n.read).length;
    },

    // Group notifications by type (client-side helper)
    groupByType(
        notifications: Notification[]
    ): Record<NotificationType, Notification[]> {
        const grouped: Record<NotificationType, Notification[]> = {
            order: [],
            loan: [],
            product: [],
            review: [],
            system: [],
            payment: [],
        };

        notifications.forEach((notification) => {
            grouped[notification.type].push(notification);
        });

        return grouped;
    },

    // Get recent notifications (client-side helper)
    getRecentNotifications(
        notifications: Notification[],
        limit: number = 5
    ): Notification[] {
        return notifications.slice(0, limit);
    },
};
