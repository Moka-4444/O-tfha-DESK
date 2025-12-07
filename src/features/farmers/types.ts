import { z } from 'zod';

// Farmer Profile Schema
export const FarmerProfileSchema = z.object({
    id: z.string().optional(),
    userId: z.string(),
    fullName: z.string().min(1, 'Full name is required'),
    phone: z.string(),
    email: z.string().email(),
    farmName: z.string().optional(),
    farmSize: z.number().optional(),
    location: z.string(),
    address: z.string().optional(),
    crops: z.array(z.string()).optional(),
    verified: z.boolean().default(false),
    kycStatus: z.enum(['pending', 'approved', 'rejected']).default('pending'),
    creditScore: z.number().optional(),
    totalOrders: z.number().default(0),
    totalSpent: z.number().default(0),
    createdAt: z.unknown().optional(),
    updatedAt: z.unknown().optional(),
});

export type FarmerProfile = z.infer<typeof FarmerProfileSchema>;

export const CreateFarmerProfileSchema = FarmerProfileSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    verified: true,
    totalOrders: true,
    totalSpent: true,
});

export type CreateFarmerProfile = z.infer<typeof CreateFarmerProfileSchema>;
