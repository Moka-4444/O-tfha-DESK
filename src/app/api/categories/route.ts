import { NextRequest } from 'next/server';
import {
    handleApiRoute,
    parseRequestBody,
    validateBody,
    handleOptions,
} from '@/lib/api-helpers';
import {
    queryDocuments,
    createDocument,
    COLLECTIONS,
} from '@/lib/firebase/firebase-helpers';
import { Category, CreateCategorySchema } from '@/features/products/types';

// GET /api/categories - List all categories
export async function GET(request: NextRequest) {
    return handleApiRoute(async () => {
        const categories = await queryDocuments<Category>(COLLECTIONS.CATEGORIES, {
            orderByField: 'name',
            orderDirection: 'asc',
        });

        return categories;
    });
}

// POST /api/categories - Create category (admin only)
export async function POST(request: NextRequest) {
    return handleApiRoute(async () => {
        const body = await parseRequestBody(request);

        // Validate body
        const validation = validateBody(CreateCategorySchema, body);
        if (!validation.success) {
            throw new Error('Validation failed');
        }

        // Create category
        const category = await createDocument(COLLECTIONS.CATEGORIES, validation.data);

        return category;
    });
}

// OPTIONS handler for CORS
export async function OPTIONS() {
    return handleOptions();
}
