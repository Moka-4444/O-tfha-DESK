import { Review, CreateReview } from '../types';

const API_BASE = '/api/reviews';

export const ReviewService = {
    // Get reviews with filters
    async getReviews(filters?: {
        productId?: string;
        supplierId?: string;
        userId?: string;
    }): Promise<Review[]> {
        const params = new URLSearchParams();

        if (filters?.productId) {
            params.append('productId', filters.productId);
        }
        if (filters?.supplierId) {
            params.append('supplierId', filters.supplierId);
        }
        if (filters?.userId) {
            params.append('userId', filters.userId);
        }

        const response = await fetch(`${API_BASE}?${params.toString()}`, {
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch reviews');
        }

        const result = await response.json();
        return result.data;
    },

    // Create new review
    async createReview(data: CreateReview): Promise<Review> {
        const response = await fetch(API_BASE, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error('Failed to create review');
        }

        const result = await response.json();
        return result.data;
    },

    // Get reviews for a product
    async getProductReviews(productId: string): Promise<Review[]> {
        return this.getReviews({ productId });
    },

    // Get reviews for a supplier
    async getSupplierReviews(supplierId: string): Promise<Review[]> {
        return this.getReviews({ supplierId });
    },

    // Get user's reviews
    async getUserReviews(userId: string): Promise<Review[]> {
        return this.getReviews({ userId });
    },

    // Calculate average rating (client-side helper)
    calculateAverageRating(reviews: Review[]): number {
        if (reviews.length === 0) return 0;

        const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
        return Math.round((sum / reviews.length) * 10) / 10;
    },

    // Get rating distribution (client-side helper)
    getRatingDistribution(reviews: Review[]): Record<number, number> {
        const distribution: Record<number, number> = {
            1: 0,
            2: 0,
            3: 0,
            4: 0,
            5: 0,
        };

        reviews.forEach((review) => {
            distribution[review.rating]++;
        });

        return distribution;
    },
};
