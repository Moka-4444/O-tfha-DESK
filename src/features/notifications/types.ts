import { z } from 'zod';

// Notification Type
export type NotificationType =
    | 'order'
    | 'loan'
    | 'product'
    | 'review'
    | 'system'
    | 'payment';

// Notification Schema
export const NotificationSchema = z.object({
    id: z.string().optional(),
    userId: z.string(),
    type: z.enum(['order', 'loan', 'product', 'review', 'system', 'payment']),
    title: z.string(),
    message: z.string(),
    link: z.string().optional(),
    read: z.boolean().default(false),
    data: z.record(z.any()).optional(),
    createdAt: z.unknown().optional(),
    readAt: z.unknown().optional(),
});

export type Notification = z.infer<typeof NotificationSchema>;

export const CreateNotificationSchema = NotificationSchema.omit({
    id: true,
    createdAt: true,
    readAt: true,
    read: true,
});

export type CreateNotification = z.infer<typeof CreateNotificationSchema>;
