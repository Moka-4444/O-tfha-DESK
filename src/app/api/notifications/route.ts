import { NextRequest } from 'next/server';
import {
    handleApiRoute,
    requireAuth,
    handleOptions,
} from '@/lib/api-helpers';
import {
    queryDocuments,
    COLLECTIONS,
} from '@/lib/firebase/firebase-helpers';
import { Notification } from '@/features/notifications/types';

// GET /api/notifications - Get user notifications
export async function GET(request: NextRequest) {
    return handleApiRoute(async () => {
        const authResult = await requireAuth(request);
        if ('status' in authResult) {
            throw new Error('Unauthorized');
        }
        const { userId } = authResult;

        // Query user notifications
        const notifications = await queryDocuments<Notification>(
            COLLECTIONS.NOTIFICATIONS,
            {
                filters: [
                    {
                        field: 'userId',
                        operator: '==',
                        value: userId,
                    },
                ],
                orderByField: 'createdAt',
                orderDirection: 'desc',
                limitCount: 50,
            }
        );

        return notifications;
    });
}

// OPTIONS handler for CORS
export async function OPTIONS() {
    return handleOptions();
}
