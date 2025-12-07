import { z } from 'zod';

// Loan Status
export type LoanStatus =
    | 'pending'
    | 'under_review'
    | 'approved'
    | 'rejected'
    | 'disbursed'
    | 'repaying'
    | 'completed'
    | 'defaulted';

// Loan Request Schema
export const LoanRequestSchema = z.object({
    id: z.string().optional(),
    userId: z.string(),
    farmerId: z.string(),
    amount: z.number().positive('Amount must be positive'),
    purpose: z.string().min(10, 'Purpose must be at least 10 characters'),
    duration: z.number().positive('Duration must be positive'), // in months
    interestRate: z.number().optional(),
    status: z.enum([
        'pending',
        'under_review',
        'approved',
        'rejected',
        'disbursed',
        'repaying',
        'completed',
        'defaulted',
    ]).default('pending'),
    requestedDate: z.unknown().optional(),
    approvedDate: z.unknown().optional(),
    disbursedDate: z.unknown().optional(),
    documents: z.array(z.string().url()).optional(),
    collateral: z.string().optional(),
    monthlyPayment: z.number().optional(),
    totalRepayment: z.number().optional(),
    paidAmount: z.number().default(0),
    remainingAmount: z.number().optional(),
    reviewNotes: z.string().optional(),
    createdAt: z.unknown().optional(),
    updatedAt: z.unknown().optional(),
});

export type LoanRequest = z.infer<typeof LoanRequestSchema>;

export const CreateLoanRequestSchema = LoanRequestSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    approvedDate: true,
    disbursedDate: true,
    paidAmount: true,
});

export type CreateLoanRequest = z.infer<typeof CreateLoanRequestSchema>;
