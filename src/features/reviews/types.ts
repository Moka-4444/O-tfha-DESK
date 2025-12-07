import { z } from 'zod';

// Review Schema
export const ReviewSchema = z.object({
    id: z.string().optional(),
    userId: z.string(),
    productId: z.string().optional(),
    supplierId: z.string().optional(),
    rating: z.number().min(1).max(5),
    title: z.string().optional(),
    comment: z.string().min(10, 'Comment must be at least 10 characters'),
    images: z.array(z.string().url()).optional(),
    verified: z.boolean().default(false),
    helpful: z.number().default(0),
    createdAt: z.unknown().optional(),
    updatedAt: z.unknown().optional(),
});

export type Review = z.infer<typeof ReviewSchema>;

export const CreateReviewSchema = ReviewSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    verified: true,
    helpful: true,
});

export type CreateReview = z.infer<typeof CreateReviewSchema>;
