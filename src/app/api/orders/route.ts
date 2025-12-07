import { NextRequest } from 'next/server';
import {
    handleApiRoute,
    parseRequestBody,
    requireAuth,
    validateBody,
    getQueryParams,
    handleOptions,
} from '@/lib/api-helpers';
import {
    queryDocuments,
    createDocument,
    getSubDocuments,
    deleteSubDocument,
    COLLECTIONS,
} from '@/lib/firebase/firebase-helpers';
import { Order, CreateOrderSchema, OrderStatus } from '@/features/orders/types';
import { CartItem } from '@/features/carts/types';

// GET /api/orders - List user orders
export async function GET(request: NextRequest) {
    return handleApiRoute(async () => {
        const authResult = await requireAuth(request);
        if ('status' in authResult) {
            throw new Error('Unauthorized');
        }
        const { userId } = authResult;

        const params = getQueryParams(request);

        // Build filters
        const filters: any[] = [
            {
                field: 'userId',
                operator: '==',
                value: userId,
            },
        ];

        // Filter by status
        if (params.status) {
            filters.push({
                field: 'status',
                operator: '==',
                value: params.status,
            });
        }

        // Query orders
        const orders = await queryDocuments<Order>(COLLECTIONS.ORDERS, {
            filters,
            orderByField: 'createdAt',
            orderDirection: 'desc',
        });

        return orders;
    });
}

// POST /api/orders - Create order from cart
export async function POST(request: NextRequest) {
    return handleApiRoute(async () => {
        const authResult = await requireAuth(request);
        if ('status' in authResult) {
            throw new Error('Unauthorized');
        }
        const { userId } = authResult;

        const body = await parseRequestBody(request);

        // Validate body
        const validation = validateBody(CreateOrderSchema, {
            ...body,
            userId,
        });

        if (!validation.success) {
            throw new Error('Validation failed');
        }

        // Generate order number
        const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

        // Create order
        const order = await createDocument(COLLECTIONS.ORDERS, {
            ...validation.data,
            orderNumber,
        });

        // Clear cart after order creation
        const cartItems = await getSubDocuments<CartItem>(
            COLLECTIONS.CARTS,
            userId,
            'items'
        );

        await Promise.all(
            cartItems.map((item) =>
                deleteSubDocument(COLLECTIONS.CARTS, userId, 'items', item.id!)
            )
        );

        return order;
    });
}

// OPTIONS handler for CORS
export async function OPTIONS() {
    return handleOptions();
}
