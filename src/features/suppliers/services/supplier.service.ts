import { SupplierProfile, CreateSupplierProfile } from '@/features/products/types';

const API_BASE = '/api/suppliers';

export const SupplierService = {
    // Get all suppliers
    async getSuppliers(filters?: {
        verified?: boolean;
        location?: string;
        kycStatus?: 'pending' | 'approved' | 'rejected';
    }): Promise<SupplierProfile[]> {
        const params = new URLSearchParams();

        if (filters?.verified !== undefined) {
            params.append('verified', filters.verified.toString());
        }
        if (filters?.location) {
            params.append('location', filters.location);
        }
        if (filters?.kycStatus) {
            params.append('kycStatus', filters.kycStatus);
        }

        const response = await fetch(`${API_BASE}?${params.toString()}`, {
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch suppliers');
        }

        const result = await response.json();
        return result.data;
    },

    // Get single supplier
    async getSupplier(id: string): Promise<SupplierProfile> {
        const response = await fetch(`${API_BASE}/${id}`, {
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch supplier');
        }

        const result = await response.json();
        return result.data;
    },

    // Create supplier profile
    async createSupplier(data: CreateSupplierProfile): Promise<SupplierProfile> {
        const response = await fetch(API_BASE, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error('Failed to create supplier profile');
        }

        const result = await response.json();
        return result.data;
    },

    // Update supplier profile
    async updateSupplier(
        id: string,
        data: Partial<SupplierProfile>
    ): Promise<SupplierProfile> {
        const response = await fetch(`${API_BASE}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error('Failed to update supplier profile');
        }

        const result = await response.json();
        return result.data;
    },

    // Get verified suppliers only
    async getVerifiedSuppliers(): Promise<SupplierProfile[]> {
        return this.getSuppliers({ verified: true });
    },

    // Get suppliers by location
    async getSuppliersByLocation(location: string): Promise<SupplierProfile[]> {
        return this.getSuppliers({ location });
    },
};
