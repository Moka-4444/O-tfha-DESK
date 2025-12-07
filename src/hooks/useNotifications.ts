import { useState, useEffect, useCallback } from 'react';
import { Notification } from '@/features/notifications/types';
import { NotificationService } from '@/features/notifications/services/notification.service';

export function useNotifications() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchNotifications = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await NotificationService.getNotifications();
            setNotifications(data);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch notifications');
        } finally {
            setLoading(false);
        }
    }, []);

    const markAsRead = useCallback(async (id: string) => {
        setLoading(true);
        setError(null);

        try {
            await NotificationService.markAsRead(id);

            // Update local state
            setNotifications((prev) =>
                prev.map((notification) =>
                    notification.id === id ? { ...notification, read: true } : notification
                )
            );
        } catch (err: any) {
            setError(err.message || 'Failed to mark notification as read');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const markAllAsRead = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            await NotificationService.markAllAsRead(notifications);

            // Update local state
            setNotifications((prev) =>
                prev.map((notification) => ({ ...notification, read: true }))
            );
        } catch (err: any) {
            setError(err.message || 'Failed to mark all as read');
            throw err;
        } finally {
            setLoading(false);
        }
    }, [notifications]);

    const unreadCount = NotificationService.getUnreadCount(notifications);
    const unreadNotifications = NotificationService.getUnreadNotifications(notifications);

    useEffect(() => {
        fetchNotifications();

        // Poll for new notifications every 30 seconds
        const interval = setInterval(fetchNotifications, 30000);

        return () => clearInterval(interval);
    }, [fetchNotifications]);

    return {
        notifications,
        unreadNotifications,
        unreadCount,
        loading,
        error,
        fetchNotifications,
        markAsRead,
        markAllAsRead,
    };
}
