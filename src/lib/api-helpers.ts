import { NextRequest, NextResponse } from 'next/server';
import { getAuth } from 'firebase/auth';
import { getFirebaseApp } from './firebase/app';

// Response types
export interface ApiSuccessResponse<T = any> {
    success: true;
    data: T;
    message?: string;
}

export interface ApiErrorResponse {
    success: false;
    error: string;
    details?: any;
}

export type ApiResponse<T = any> = ApiSuccessResponse<T> | ApiErrorResponse;

// Success response helper
export function successResponse<T>(
    data: T,
    message?: string,
    status: number = 200
): NextResponse<ApiSuccessResponse<T>> {
    return NextResponse.json(
        {
            success: true,
            data,
            message,
        },
        { status }
    );
}

// Error response helper
export function errorResponse(
    error: string,
    status: number = 400,
    details?: any
): NextResponse<ApiErrorResponse> {
    return NextResponse.json(
        {
            success: false,
            error,
            details,
        },
        { status }
    );
}

// Common error responses
export const ErrorResponses = {
    unauthorized: () => errorResponse('Unauthorized', 401),
    forbidden: () => errorResponse('Forbidden', 403),
    notFound: (resource: string = 'Resource') =>
        errorResponse(`${resource} not found`, 404),
    badRequest: (message: string) => errorResponse(message, 400),
    serverError: (message: string = 'Internal server error') =>
        errorResponse(message, 500),
    validationError: (details: any) =>
        errorResponse('Validation failed', 400, details),
};

// Get user ID from request (Firebase Auth)
export async function getUserIdFromRequest(
    request: NextRequest
): Promise<string | null> {
    try {
        // Get token from Authorization header
        const authHeader = request.headers.get('authorization');
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return null;
        }

        const token = authHeader.split('Bearer ')[1];

        // Verify token with Firebase Admin
        // Note: This requires Firebase Admin SDK setup
        // For now, we'll extract from the token (client-side verification)
        // In production, use Firebase Admin verifyIdToken

        const auth = getAuth(getFirebaseApp());
        const user = auth.currentUser;

        return user?.uid || null;
    } catch (error) {
        console.error('Error getting user from request:', error);
        return null;
    }
}

// Middleware to require authentication
export async function requireAuth(
    request: NextRequest
): Promise<{ userId: string } | NextResponse> {
    const userId = await getUserIdFromRequest(request);

    if (!userId) {
        return ErrorResponses.unauthorized();
    }

    return { userId };
}

// Parse request body
export async function parseRequestBody<T>(request: NextRequest): Promise<T> {
    try {
        return await request.json();
    } catch (error) {
        throw new Error('Invalid JSON body');
    }
}

// Validate request body with Zod schema
export function validateBody<T>(
    schema: any,
    data: any
): { success: true; data: T } | { success: false; errors: any } {
    try {
        const validated = schema.parse(data);
        return { success: true, data: validated };
    } catch (error: any) {
        return {
            success: false,
            errors: error.errors || error.message,
        };
    }
}

// Get query parameters
export function getQueryParams(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    return Object.fromEntries(searchParams.entries());
}

// Pagination helpers
export interface PaginationParams {
    page?: number;
    limit?: number;
}

export function getPaginationParams(
    request: NextRequest
): Required<PaginationParams> {
    const params = getQueryParams(request);
    return {
        page: parseInt(params.page || '1'),
        limit: parseInt(params.limit || '10'),
    };
}

export interface PaginatedResponse<T> {
    items: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export function createPaginatedResponse<T>(
    items: T[],
    total: number,
    page: number,
    limit: number
): PaginatedResponse<T> {
    return {
        items,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    };
}

// Try-catch wrapper for API routes
export async function handleApiRoute<T>(
    handler: () => Promise<T>
): Promise<NextResponse> {
    try {
        const result = await handler();
        return successResponse(result);
    } catch (error: any) {
        console.error('API Route Error:', error);

        // Handle specific error types
        if (error.message === 'Unauthorized') {
            return ErrorResponses.unauthorized();
        }

        if (error.message === 'Not found') {
            return ErrorResponses.notFound();
        }

        if (error.message?.includes('Validation')) {
            return ErrorResponses.validationError(error.details);
        }

        return ErrorResponses.serverError(error.message);
    }
}

// CORS headers helper
export function corsHeaders() {
    return {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    };
}

// Handle OPTIONS request for CORS
export function handleOptions() {
    return new NextResponse(null, {
        status: 200,
        headers: corsHeaders(),
    });
}
