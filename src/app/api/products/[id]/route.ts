import { NextRequest } from 'next/server';
import {
    successResponse,
    errorResponse,
    ErrorResponses,
    handleApiRoute,
    parseRequestBody,
    validateBody,
    handleOptions,
} from '@/lib/api-helpers';
import {
    getDocument,
    updateDocument,
    deleteDocument,
    COLLECTIONS,
} from '@/lib/firebase/firebase-helpers';
import { Product, ProductSchema } from '@/features/products/types';

interface RouteParams {
    params: {
        id: string;
    };
}

// GET /api/products/[id] - Get single product
export async function GET(request: NextRequest, { params }: RouteParams) {
    return handleApiRoute(async () => {
        const { id } = params;

        const product = await getDocument<Product>(COLLECTIONS.PRODUCTS, id);

        if (!product) {
            throw new Error('Not found');
        }

        return product;
    });
}

// PUT /api/products/[id] - Update product
export async function PUT(request: NextRequest, { params }: RouteParams) {
    return handleApiRoute(async () => {
        const { id } = params;

        // Check if product exists
        const existingProduct = await getDocument<Product>(COLLECTIONS.PRODUCTS, id);
        if (!existingProduct) {
            throw new Error('Not found');
        }

        const body = await parseRequestBody(request);

        // Validate body (partial update)
        const validation = validateBody(ProductSchema.partial(), body);
        if (!validation.success) {
            throw new Error('Validation failed');
        }

        // Update product
        const updatedProduct = await updateDocument(
            COLLECTIONS.PRODUCTS,
            id,
            validation.data
        );

        return updatedProduct;
    });
}

// DELETE /api/products/[id] - Delete product
export async function DELETE(request: NextRequest, { params }: RouteParams) {
    return handleApiRoute(async () => {
        const { id } = params;

        // Check if product exists
        const existingProduct = await getDocument<Product>(COLLECTIONS.PRODUCTS, id);
        if (!existingProduct) {
            throw new Error('Not found');
        }

        // Delete product
        await deleteDocument(COLLECTIONS.PRODUCTS, id);

        return { message: 'Product deleted successfully' };
    });
}

// OPTIONS handler for CORS
export async function OPTIONS() {
    return handleOptions();
}
