import { NextRequest } from 'next/server';
import {
    handleApiRoute,
    parseRequestBody,
    requireAuth,
    handleOptions,
} from '@/lib/api-helpers';
import {
    getDocument,
    updateDocument,
    COLLECTIONS,
} from '@/lib/firebase/firebase-helpers';
import { LoanRequest, LoanStatus } from '@/features/loanRequests/types';
import { Timestamp } from 'firebase/firestore';

interface RouteParams {
    params: {
        id: string;
    };
}

// GET /api/loan-requests/[id] - Get loan request details
export async function GET(request: NextRequest, { params }: RouteParams) {
    return handleApiRoute(async () => {
        const authResult = await requireAuth(request);
        if ('status' in authResult) {
            throw new Error('Unauthorized');
        }
        const { userId } = authResult;
        const { id } = params;

        const loanRequest = await getDocument<LoanRequest>(
            COLLECTIONS.LOAN_REQUESTS,
            id
        );

        if (!loanRequest) {
            throw new Error('Not found');
        }

        // Check if user owns this loan request
        if (loanRequest.userId !== userId) {
            throw new Error('Unauthorized');
        }

        return loanRequest;
    });
}

// PUT /api/loan-requests/[id] - Update loan status
export async function PUT(request: NextRequest, { params }: RouteParams) {
    return handleApiRoute(async () => {
        const { id } = params;

        // Check if loan request exists
        const existingLoan = await getDocument<LoanRequest>(
            COLLECTIONS.LOAN_REQUESTS,
            id
        );
        if (!existingLoan) {
            throw new Error('Not found');
        }

        const body = await parseRequestBody<{
            status: LoanStatus;
            reviewNotes?: string;
        }>(request);

        const updateData: any = {
            status: body.status,
        };

        // Add timestamps based on status
        if (body.status === 'approved') {
            updateData.approvedDate = Timestamp.now();
        } else if (body.status === 'disbursed') {
            updateData.disbursedDate = Timestamp.now();
        }

        if (body.reviewNotes) {
            updateData.reviewNotes = body.reviewNotes;
        }

        // Update loan request
        const updatedLoan = await updateDocument(
            COLLECTIONS.LOAN_REQUESTS,
            id,
            updateData
        );

        return updatedLoan;
    });
}

// OPTIONS handler for CORS
export async function OPTIONS() {
    return handleOptions();
}
