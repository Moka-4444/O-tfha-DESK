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
    COLLECTIONS,
    QueryFilter,
} from '@/lib/firebase/firebase-helpers';
import { Review, CreateReviewSchema } from '@/features/reviews/types';

// GET /api/reviews - List reviews
export async function GET(request: NextRequest) {
    return handleApiRoute(async () => {
        const params = getQueryParams(request);

        // Build filters
        const filters: QueryFilter[] = [];

        // Filter by product
        if (params.productId) {
            filters.push({
                field: 'productId',
                operator: '==',
                value: params.productId,
            });
        }

        // Filter by supplier
        if (params.supplierId) {
            filters.push({
                field: 'supplierId',
                operator: '==',
                value: params.supplierId,
            });
        }

        // Filter by user
        if (params.userId) {
            filters.push({
                field: 'userId',
                operator: '==',
                value: params.userId,
            });
        }

        // Query reviews
        const reviews = await queryDocuments<Review>(COLLECTIONS.REVIEWS, {
            filters,
            orderByField: 'createdAt',
            orderDirection: 'desc',
        });

        return reviews;
    });
}

// POST /api/reviews - Create review
export async function POST(request: NextRequest) {
    return handleApiRoute(async () => {
        const authResult = await requireAuth(request);
        if ('status' in authResult) {
            throw new Error('Unauthorized');
        }
        const { userId } = authResult;

        const body = await parseRequestBody(request);

        // Validate body
        const validation = validateBody(CreateReviewSchema, {
            ...body,
            userId,
        });

        if (!validation.success) {
            throw new Error('Validation failed');
        }

        // Create review
        const review = await createDocument(COLLECTIONS.REVIEWS, validation.data);

        return review;
    });
}

// OPTIONS handler for CORS
export async function OPTIONS() {
    return handleOptions();
}
