import { NextRequest } from 'next/server';
import {
    handleApiRoute,
    parseRequestBody,
    validateBody,
    getQueryParams,
    handleOptions,
} from '@/lib/api-helpers';
import {
    queryDocuments,
    createDocument,
    COLLECTIONS,
    QueryFilter,
} from '@/lib/firebase/firebase-helpers';
import { SupplierProfile, CreateSupplierProfileSchema } from '@/features/products/types';

// GET /api/suppliers - List suppliers
export async function GET(request: NextRequest) {
    return handleApiRoute(async () => {
        const params = getQueryParams(request);

        // Build filters
        const filters: QueryFilter[] = [];

        if (params.verified === 'true') {
            filters.push({
                field: 'verified',
                operator: '==',
                value: true,
            });
        }

        if (params.location) {
            filters.push({
                field: 'location',
                operator: '==',
                value: params.location,
            });
        }

        if (params.kycStatus) {
            filters.push({
                field: 'kycStatus',
                operator: '==',
                value: params.kycStatus,
            });
        }

        // Query suppliers
        const suppliers = await queryDocuments<SupplierProfile>(
            COLLECTIONS.SUPPLIERS,
            {
                filters,
                orderByField: 'rating',
                orderDirection: 'desc',
            }
        );

        return suppliers;
    });
}

// POST /api/suppliers - Create supplier profile
export async function POST(request: NextRequest) {
    return handleApiRoute(async () => {
        const body = await parseRequestBody(request);

        // Validate body
        const validation = validateBody(CreateSupplierProfileSchema, body);
        if (!validation.success) {
            throw new Error('Validation failed');
        }

        // Create supplier profile
        const supplier = await createDocument(
            COLLECTIONS.SUPPLIERS,
            validation.data
        );

        return supplier;
    });
}

// OPTIONS handler for CORS
export async function OPTIONS() {
    return handleOptions();
}
