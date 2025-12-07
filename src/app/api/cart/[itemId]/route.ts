import { NextRequest } from 'next/server';
import {
    handleApiRoute,
    parseRequestBody,
    requireAuth,
    handleOptions,
} from '@/lib/api-helpers';
import {
    deleteSubDocument,
    COLLECTIONS,
} from '@/lib/firebase/firebase-helpers';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase-helpers';

interface RouteParams {
    params: {
        itemId: string;
    };
}

// PUT /api/cart/[itemId] - Update cart item quantity
export async function PUT(request: NextRequest, { params }: RouteParams) {
    return handleApiRoute(async () => {
        const authResult = await requireAuth(request);
        if ('status' in authResult) {
            throw new Error('Unauthorized');
        }
        const { userId } = authResult;
        const { itemId } = params;

        const body = await parseRequestBody<{ quantity: number }>(request);

        if (body.quantity <= 0) {
            throw new Error('Quantity must be greater than 0');
        }

        // Update cart item
        const itemRef = doc(db, COLLECTIONS.CARTS, userId, 'items', itemId);
        await updateDoc(itemRef, {
            quantity: body.quantity,
            updatedAt: new Date(),
        });

        return { message: 'Cart item updated successfully' };
    });
}

// DELETE /api/cart/[itemId] - Remove item from cart
export async function DELETE(request: NextRequest, { params }: RouteParams) {
    return handleApiRoute(async () => {
        const authResult = await requireAuth(request);
        if ('status' in authResult) {
            throw new Error('Unauthorized');
        }
        const { userId } = authResult;
        const { itemId } = params;

        // Delete cart item
        await deleteSubDocument(COLLECTIONS.CARTS, userId, 'items', itemId);

        return { message: 'Item removed from cart successfully' };
    });
}

// OPTIONS handler for CORS
export async function OPTIONS() {
    return handleOptions();
}
