import { FarmerProfile, CreateFarmerProfile } from '../types';

const API_BASE = '/api/farmers';

export const FarmerService = {
    // Get all farmers
    async getFarmers(filters?: {
        verified?: boolean;
        location?: string;
        kycStatus?: 'pending' | 'approved' | 'rejected';
    }): Promise<FarmerProfile[]> {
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
            throw new Error('Failed to fetch farmers');
        }

        const result = await response.json();
        return result.data;
    },

    // Get single farmer
    async getFarmer(id: string): Promise<FarmerProfile> {
        const response = await fetch(`${API_BASE}/${id}`, {
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch farmer');
        }

        const result = await response.json();
        return result.data;
    },

    // Create farmer profile
    async createFarmer(data: CreateFarmerProfile): Promise<FarmerProfile> {
        const response = await fetch(API_BASE, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error('Failed to create farmer profile');
        }

        const result = await response.json();
        return result.data;
    },

    // Update farmer profile
    async updateFarmer(
        id: string,
        data: Partial<FarmerProfile>
    ): Promise<FarmerProfile> {
        const response = await fetch(`${API_BASE}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error('Failed to update farmer profile');
        }

        const result = await response.json();
        return result.data;
    },

    // Get verified farmers only
    async getVerifiedFarmers(): Promise<FarmerProfile[]> {
        return this.getFarmers({ verified: true });
    },

    // Get farmers by location
    async getFarmersByLocation(location: string): Promise<FarmerProfile[]> {
        return this.getFarmers({ location });
    },
};
