import { NextRequest } from 'next/server';
import {
    handleApiRoute,
    parseRequestBody,
    requireAuth,
    handleOptions,
} from '@/lib/api-helpers';
import {
    getSubDocuments,
    createSubDocument,
    deleteSubDocument,
    getDocument,
    COLLECTIONS,
} from '@/lib/firebase/firebase-helpers';
import { CartItem } from '@/features/carts/types';
import { Product } from '@/features/products/types';

// GET /api/cart - Get user's cart
export async function GET(request: NextRequest) {
    return handleApiRoute(async () => {
        const authResult = await requireAuth(request);
        if ('status' in authResult) {
            throw new Error('Unauthorized');
        }
        const { userId } = authResult;

        // Get cart items from subcollection
        const cartItems = await getSubDocuments<CartItem>(
            COLLECTIONS.CARTS,
            userId,
            'items'
        );

        // Calculate totals
        const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = cartItems.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
        );

        return {
            items: cartItems,
            totalItems,
            totalPrice,
        };
    });
}

// POST /api/cart - Add item to cart
export async function POST(request: NextRequest) {
    return handleApiRoute(async () => {
        const authResult = await requireAuth(request);
        if ('status' in authResult) {
            throw new Error('Unauthorized');
        }
        const { userId } = authResult;

        const body = await parseRequestBody<{
            productId: string;
            quantity: number;
        }>(request);

        // Get product details
        const product = await getDocument<Product>(
            COLLECTIONS.PRODUCTS,
            body.productId
        );

        if (!product) {
            throw new Error('Product not found');
        }

        // Check stock
        if (product.stock < body.quantity) {
            throw new Error('Insufficient stock');
        }

        // Add to cart
        const cartItem = await createSubDocument(
            COLLECTIONS.CARTS,
            userId,
            'items',
            {
                product,
                quantity: body.quantity,
            }
        );

        return cartItem;
    });
}

// DELETE /api/cart - Clear cart
export async function DELETE(request: NextRequest) {
    return handleApiRoute(async () => {
        const authResult = await requireAuth(request);
        if ('status' in authResult) {
            throw new Error('Unauthorized');
        }
        const { userId } = authResult;

        // Get all cart items
        const cartItems = await getSubDocuments<CartItem>(
            COLLECTIONS.CARTS,
            userId,
            'items'
        );

        // Delete all items
        await Promise.all(
            cartItems.map((item) =>
                deleteSubDocument(COLLECTIONS.CARTS, userId, 'items', item.id!)
            )
        );

        return { message: 'Cart cleared successfully' };
    });
}

// OPTIONS handler for CORS
export async function OPTIONS() {
    return handleOptions();
}
