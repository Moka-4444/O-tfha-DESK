import { NextRequest } from 'next/server';
import {
    handleApiRoute,
    parseRequestBody,
    requireAuth,
    handleOptions,
} from '@/lib/api-helpers';
import {
    getDocument,
    updateDocument,
    COLLECTIONS,
} from '@/lib/firebase/firebase-helpers';
import { Order, OrderStatus } from '@/features/orders/types';

interface RouteParams {
    params: {
        id: string;
    };
}

// GET /api/orders/[id] - Get order details
export async function GET(request: NextRequest, { params }: RouteParams) {
    return handleApiRoute(async () => {
        const authResult = await requireAuth(request);
        if ('status' in authResult) {
            throw new Error('Unauthorized');
        }
        const { userId } = authResult;
        const { id } = params;

        const order = await getDocument<Order>(COLLECTIONS.ORDERS, id);

        if (!order) {
            throw new Error('Not found');
        }

        // Check if user owns this order
        if (order.userId !== userId) {
            throw new Error('Unauthorized');
        }

        return order;
    });
}

// PUT /api/orders/[id] - Update order status
export async function PUT(request: NextRequest, { params }: RouteParams) {
    return handleApiRoute(async () => {
        const { id } = params;

        // Check if order exists
        const existingOrder = await getDocument<Order>(COLLECTIONS.ORDERS, id);
        if (!existingOrder) {
            throw new Error('Not found');
        }

        const body = await parseRequestBody<{ status: OrderStatus }>(request);

        // Update order status
        const updatedOrder = await updateDocument(COLLECTIONS.ORDERS, id, {
            status: body.status,
        });

        return updatedOrder;
    });
}

// OPTIONS handler for CORS
export async function OPTIONS() {
    return handleOptions();
}
