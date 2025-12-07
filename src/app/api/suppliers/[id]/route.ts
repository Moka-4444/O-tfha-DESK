import { NextRequest } from 'next/server';
import {
    handleApiRoute,
    parseRequestBody,
    validateBody,
    handleOptions,
} from '@/lib/api-helpers';
import {
    getDocument,
    updateDocument,
    COLLECTIONS,
} from '@/lib/firebase/firebase-helpers';
import { SupplierProfile, SupplierProfileSchema } from '@/features/products/types';

interface RouteParams {
    params: {
        id: string;
    };
}

// GET /api/suppliers/[id] - Get supplier profile
export async function GET(request: NextRequest, { params }: RouteParams) {
    return handleApiRoute(async () => {
        const { id } = params;

        const supplier = await getDocument<SupplierProfile>(
            COLLECTIONS.SUPPLIERS,
            id
        );

        if (!supplier) {
            throw new Error('Not found');
        }

        return supplier;
    });
}

// PUT /api/suppliers/[id] - Update supplier profile
export async function PUT(request: NextRequest, { params }: RouteParams) {
    return handleApiRoute(async () => {
        const { id } = params;

        // Check if supplier exists
        const existingSupplier = await getDocument<SupplierProfile>(
            COLLECTIONS.SUPPLIERS,
            id
        );
        if (!existingSupplier) {
            throw new Error('Not found');
        }

        const body = await parseRequestBody(request);

        // Validate body (partial update)
        const validation = validateBody(SupplierProfileSchema.partial(), body);
        if (!validation.success) {
            throw new Error('Validation failed');
        }

        // Update supplier
        const updatedSupplier = await updateDocument(
            COLLECTIONS.SUPPLIERS,
            id,
            validation.data
        );

        return updatedSupplier;
    });
}

// OPTIONS handler for CORS
export async function OPTIONS() {
    return handleOptions();
}
