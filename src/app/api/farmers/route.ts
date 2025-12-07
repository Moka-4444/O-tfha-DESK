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
import { FarmerProfile, CreateFarmerProfileSchema } from '@/features/farmers/types';

// GET /api/farmers - List farmers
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

        // Query farmers
        const farmers = await queryDocuments<FarmerProfile>(COLLECTIONS.FARMERS, {
            filters,
            orderByField: 'createdAt',
            orderDirection: 'desc',
        });

        return farmers;
    });
}

// POST /api/farmers - Create farmer profile
export async function POST(request: NextRequest) {
    return handleApiRoute(async () => {
        const body = await parseRequestBody(request);

        // Validate body
        const validation = validateBody(CreateFarmerProfileSchema, body);
        if (!validation.success) {
            throw new Error('Validation failed');
        }

        // Create farmer profile
        const farmer = await createDocument(COLLECTIONS.FARMERS, validation.data);

        return farmer;
    });
}

// OPTIONS handler for CORS
export async function OPTIONS() {
    return handleOptions();
}
