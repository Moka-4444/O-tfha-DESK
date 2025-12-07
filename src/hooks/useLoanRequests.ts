import { useState, useEffect, useCallback } from 'react';
import { LoanRequest, LoanStatus } from '@/features/loanRequests/types';
import { LoanService } from '@/features/loanRequests/services/loan.service';

interface UseLoanRequestsOptions {
    status?: LoanStatus;
    farmerId?: string;
    autoFetch?: boolean;
}

export function useLoanRequests(options: UseLoanRequestsOptions = {}) {
    const { status, farmerId, autoFetch = true } = options;

    const [loanRequests, setLoanRequests] = useState<LoanRequest[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchLoanRequests = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await LoanService.getLoanRequests({ status, farmerId });
            setLoanRequests(data);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch loan requests');
        } finally {
            setLoading(false);
        }
    }, [status, farmerId]);

    const getLoanRequest = useCallback(async (id: string) => {
        setLoading(true);
        setError(null);

        try {
            const data = await LoanService.getLoanRequest(id);
            return data;
        } catch (err: any) {
            setError(err.message || 'Failed to fetch loan request');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const updateLoanStatus = useCallback(
        async (id: string, newStatus: LoanStatus, reviewNotes?: string) => {
            setLoading(true);
            setError(null);

            try {
                const updatedLoan = await LoanService.updateLoanStatus(
                    id,
                    newStatus,
                    reviewNotes
                );

                // Update local state
                setLoanRequests((prev) =>
                    prev.map((loan) => (loan.id === id ? updatedLoan : loan))
                );

                return updatedLoan;
            } catch (err: any) {
                setError(err.message || 'Failed to update loan status');
                throw err;
            } finally {
                setLoading(false);
            }
        },
        []
    );

    const approveLoan = useCallback(
        async (id: string, reviewNotes?: string) => {
            return updateLoanStatus(id, 'approved', reviewNotes);
        },
        [updateLoanStatus]
    );

    const rejectLoan = useCallback(
        async (id: string, reviewNotes?: string) => {
            return updateLoanStatus(id, 'rejected', reviewNotes);
        },
        [updateLoanStatus]
    );

    useEffect(() => {
        if (autoFetch) {
            fetchLoanRequests();
        }
    }, [autoFetch, fetchLoanRequests]);

    return {
        loanRequests,
        loading,
        error,
        fetchLoanRequests,
        getLoanRequest,
        updateLoanStatus,
        approveLoan,
        rejectLoan,
    };
}
