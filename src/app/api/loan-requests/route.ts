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
import { LoanRequest, CreateLoanRequestSchema } from '@/features/loanRequests/types';

// GET /api/loan-requests - List loan requests
export async function GET(request: NextRequest) {
    return handleApiRoute(async () => {
        const authResult = await requireAuth(request);
        if ('status' in authResult) {
            throw new Error('Unauthorized');
        }
        const { userId } = authResult;

        const params = getQueryParams(request);

        // Build filters
        const filters: QueryFilter[] = [];

        // Filter by user (farmer)
        if (!params.all) {
            filters.push({
                field: 'userId',
                operator: '==',
                value: userId,
            });
        }

        // Filter by status
        if (params.status) {
            filters.push({
                field: 'status',
                operator: '==',
                value: params.status,
            });
        }

        // Filter by farmer ID
        if (params.farmerId) {
            filters.push({
                field: 'farmerId',
                operator: '==',
                value: params.farmerId,
            });
        }

        // Query loan requests
        const loanRequests = await queryDocuments<LoanRequest>(
            COLLECTIONS.LOAN_REQUESTS,
            {
                filters,
                orderByField: 'createdAt',
                orderDirection: 'desc',
            }
        );

        return loanRequests;
    });
}

// POST /api/loan-requests - Create loan request
export async function POST(request: NextRequest) {
    return handleApiRoute(async () => {
        const authResult = await requireAuth(request);
        if ('status' in authResult) {
            throw new Error('Unauthorized');
        }
        const { userId } = authResult;

        const body = await parseRequestBody(request);

        // Validate body
        const validation = validateBody(CreateLoanRequestSchema, {
            ...body,
            userId,
        });

        if (!validation.success) {
            throw new Error('Validation failed');
        }

        // Calculate loan details
        const { amount, duration, interestRate = 5 } = validation.data;
        const monthlyInterest = interestRate / 100 / 12;
        const monthlyPayment =
            (amount * monthlyInterest * Math.pow(1 + monthlyInterest, duration)) /
            (Math.pow(1 + monthlyInterest, duration) - 1);
        const totalRepayment = monthlyPayment * duration;
        const remainingAmount = totalRepayment;

        // Create loan request
        const loanRequest = await createDocument(COLLECTIONS.LOAN_REQUESTS, {
            ...validation.data,
            interestRate,
            monthlyPayment,
            totalRepayment,
            remainingAmount,
        });

        return loanRequest;
    });
}

// OPTIONS handler for CORS
export async function OPTIONS() {
    return handleOptions();
}
