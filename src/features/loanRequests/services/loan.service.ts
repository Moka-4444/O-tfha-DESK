import { LoanRequest, CreateLoanRequest, LoanStatus } from '../types';

const API_BASE = '/api/loan-requests';

export const LoanService = {
    // Get all loan requests for current user
    async getLoanRequests(filters?: {
        status?: LoanStatus;
        farmerId?: string;
    }): Promise<LoanRequest[]> {
        const params = new URLSearchParams();

        if (filters?.status) {
            params.append('status', filters.status);
        }
        if (filters?.farmerId) {
            params.append('farmerId', filters.farmerId);
        }

        const response = await fetch(`${API_BASE}?${params.toString()}`, {
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch loan requests');
        }

        const result = await response.json();
        return result.data;
    },

    // Get single loan request
    async getLoanRequest(id: string): Promise<LoanRequest> {
        const response = await fetch(`${API_BASE}/${id}`, {
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch loan request');
        }

        const result = await response.json();
        return result.data;
    },

    // Create new loan request
    async createLoanRequest(data: CreateLoanRequest): Promise<LoanRequest> {
        const response = await fetch(API_BASE, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error('Failed to create loan request');
        }

        const result = await response.json();
        return result.data;
    },

    // Update loan status
    async updateLoanStatus(
        id: string,
        status: LoanStatus,
        reviewNotes?: string
    ): Promise<LoanRequest> {
        const response = await fetch(`${API_BASE}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ status, reviewNotes }),
        });

        if (!response.ok) {
            throw new Error('Failed to update loan status');
        }

        const result = await response.json();
        return result.data;
    },

    // Get loans by status
    async getLoansByStatus(status: LoanStatus): Promise<LoanRequest[]> {
        return this.getLoanRequests({ status });
    },

    // Approve loan
    async approveLoan(id: string, reviewNotes?: string): Promise<LoanRequest> {
        return this.updateLoanStatus(id, 'approved', reviewNotes);
    },

    // Reject loan
    async rejectLoan(id: string, reviewNotes?: string): Promise<LoanRequest> {
        return this.updateLoanStatus(id, 'rejected', reviewNotes);
    },

    // Disburse loan
    async disburseLoan(id: string): Promise<LoanRequest> {
        return this.updateLoanStatus(id, 'disbursed');
    },

    // Calculate monthly payment (client-side helper)
    calculateMonthlyPayment(
        amount: number,
        duration: number,
        interestRate: number = 5
    ): {
        monthlyPayment: number;
        totalRepayment: number;
        totalInterest: number;
    } {
        const monthlyInterest = interestRate / 100 / 12;
        const monthlyPayment =
            (amount * monthlyInterest * Math.pow(1 + monthlyInterest, duration)) /
            (Math.pow(1 + monthlyInterest, duration) - 1);
        const totalRepayment = monthlyPayment * duration;
        const totalInterest = totalRepayment - amount;

        return {
            monthlyPayment: Math.round(monthlyPayment * 100) / 100,
            totalRepayment: Math.round(totalRepayment * 100) / 100,
            totalInterest: Math.round(totalInterest * 100) / 100,
        };
    },
};
