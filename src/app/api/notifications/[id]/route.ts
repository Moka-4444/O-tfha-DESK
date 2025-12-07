import { NextRequest } from 'next/server';
import {
    handleApiRoute,
    requireAuth,
    handleOptions,
} from '@/lib/api-helpers';
import {
    getDocument,
    updateDocument,
    COLLECTIONS,
} from '@/lib/firebase/firebase-helpers';
import { Notification } from '@/features/notifications/types';
import { Timestamp } from 'firebase/firestore';

interface RouteParams {
    params: {
        id: string;
    };
}

// PUT /api/notifications/[id] - Mark notification as read
export async function PUT(request: NextRequest, { params }: RouteParams) {
    return handleApiRoute(async () => {
        const authResult = await requireAuth(request);
        if ('status' in authResult) {
            throw new Error('Unauthorized');
        }
        const { userId } = authResult;
        const { id } = params;

        // Check if notification exists
        const notification = await getDocument<Notification>(
            COLLECTIONS.NOTIFICATIONS,
            id
        );

        if (!notification) {
            throw new Error('Not found');
        }

        // Check if user owns this notification
        if (notification.userId !== userId) {
            throw new Error('Unauthorized');
        }

        // Mark as read
        const updatedNotification = await updateDocument(
            COLLECTIONS.NOTIFICATIONS,
            id,
            {
                read: true,
                readAt: Timestamp.now(),
            }
        );

        return updatedNotification;
    });
}

// OPTIONS handler for CORS
export async function OPTIONS() {
    return handleOptions();
}
