import { NextRequest } from 'next/server';
import {
    successResponse,
    errorResponse,
    ErrorResponses,
    handleApiRoute,
    getQueryParams,
    getPaginationParams,
    createPaginatedResponse,
    handleOptions,
} from '@/lib/api-helpers';
import {
    queryDocuments,
    COLLECTIONS,
    QueryFilter,
} from '@/lib/firebase/firebase-helpers';
import { Product, ProductFilters } from '@/features/products/types';

// GET /api/products - List products with filters
export async function GET(request: NextRequest) {
    return handleApiRoute(async () => {
        const params = getQueryParams(request);
        const { page, limit } = getPaginationParams(request);

        // Build filters
        const filters: QueryFilter[] = [];

        if (params.categoryId) {
            filters.push({
                field: 'categoryId',
                operator: '==',
                value: params.categoryId,
            });
        }

        if (params.supplierId) {
            filters.push({
                field: 'supplierId',
                operator: '==',
                value: params.supplierId,
            });
        }

        if (params.isOrganic === 'true') {
            filters.push({
                field: 'isOrganic',
                operator: '==',
                value: true,
            });
        }

        if (params.minPrice) {
            filters.push({
                field: 'price',
                operator: '>=',
                value: parseFloat(params.minPrice),
            });
        }

        if (params.maxPrice) {
            filters.push({
                field: 'price',
                operator: '<=',
                value: parseFloat(params.maxPrice),
            });
        }

        if (params.location) {
            filters.push({
                field: 'location',
                operator: '==',
                value: params.location,
            });
        }

        if (params.brand) {
            filters.push({
                field: 'brand',
                operator: '==',
                value: params.brand,
            });
        }

        // Determine sort field and direction
        let orderByField = 'createdAt';
        let orderDirection: 'asc' | 'desc' = 'desc';

        switch (params.sort) {
            case 'price-asc':
                orderByField = 'price';
                orderDirection = 'asc';
                break;
            case 'price-desc':
                orderByField = 'price';
                orderDirection = 'desc';
                break;
            case 'rating':
                orderByField = 'rating';
                orderDirection = 'desc';
                break;
            case 'popular':
                orderByField = 'reviewCount';
                orderDirection = 'desc';
                break;
            case 'newest':
                orderByField = 'createdAt';
                orderDirection = 'desc';
                break;
            case 'oldest':
                orderByField = 'createdAt';
                orderDirection = 'asc';
                break;
        }

        // Query products
        const products = await queryDocuments<Product>(COLLECTIONS.PRODUCTS, {
            filters,
            orderByField,
            orderDirection,
            limitCount: limit,
        });

        // Filter by search term (client-side for now)
        let filteredProducts = products;
        if (params.search) {
            const searchTerm = params.search.toLowerCase();
            filteredProducts = products.filter(
                (p) =>
                    p.name.toLowerCase().includes(searchTerm) ||
                    p.description.toLowerCase().includes(searchTerm)
            );
        }

        // Calculate pagination
        const total = filteredProducts.length;
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

        return createPaginatedResponse(paginatedProducts, total, page, limit);
    });
}

// POST /api/products - Create product
export async function POST(request: NextRequest) {
    return handleApiRoute(async () => {
        const { createDocument } = await import('@/lib/firebase/firebase-helpers');
        const { CreateProductSchema } = await import('@/features/products/types');
        const { parseRequestBody, validateBody } = await import('@/lib/api-helpers');

        const body = await parseRequestBody(request);

        // Validate body
        const validation = validateBody(CreateProductSchema, body);
        if (!validation.success) {
            throw new Error('Validation failed');
        }

        // Create product
        const product = await createDocument(COLLECTIONS.PRODUCTS, validation.data);

        return product;
    });
}

// OPTIONS handler for CORS
export async function OPTIONS() {
    return handleOptions();
}
