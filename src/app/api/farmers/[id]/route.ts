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
import { FarmerProfile, FarmerProfileSchema } from '@/features/farmers/types';

interface RouteParams {
    params: {
        id: string;
    };
}

// GET /api/farmers/[id] - Get farmer profile
export async function GET(request: NextRequest, { params }: RouteParams) {
    return handleApiRoute(async () => {
        const { id } = params;

        const farmer = await getDocument<FarmerProfile>(COLLECTIONS.FARMERS, id);

        if (!farmer) {
            throw new Error('Not found');
        }

        return farmer;
    });
}

// PUT /api/farmers/[id] - Update farmer profile
export async function PUT(request: NextRequest, { params }: RouteParams) {
    return handleApiRoute(async () => {
        const { id } = params;

        // Check if farmer exists
        const existingFarmer = await getDocument<FarmerProfile>(
            COLLECTIONS.FARMERS,
            id
        );
        if (!existingFarmer) {
            throw new Error('Not found');
        }

        const body = await parseRequestBody(request);

        // Validate body (partial update)
        const validation = validateBody(FarmerProfileSchema.partial(), body);
        if (!validation.success) {
            throw new Error('Validation failed');
        }

        // Update farmer
        const updatedFarmer = await updateDocument(
            COLLECTIONS.FARMERS,
            id,
            validation.data
        );

        return updatedFarmer;
    });
}

// OPTIONS handler for CORS
export async function OPTIONS() {
    return handleOptions();
}
