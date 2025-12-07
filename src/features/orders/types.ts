import { z } from 'zod';
import { Product } from '@/features/products/types';

// Order Status
export type OrderStatus =
    | 'pending'
    | 'confirmed'
    | 'processing'
    | 'shipped'
    | 'delivered'
    | 'cancelled';

// Payment Status
export type PaymentStatus =
    | 'pending'
    | 'paid'
    | 'failed'
    | 'refunded';

// Order Item
export interface OrderItem {
    productId: string;
    product: Product;
    quantity: number;
    price: number;
    subtotal: number;
}

// Shipping Address
export interface ShippingAddress {
    fullName: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
}

// Order Schema
export const OrderSchema = z.object({
    id: z.string().optional(),
    userId: z.string(),
    orderNumber: z.string().optional(),
    items: z.array(z.any()),
    subtotal: z.number(),
    tax: z.number().default(0),
    shippingCost: z.number().default(0),
    total: z.number(),
    status: z.enum(['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']).default('pending'),
    paymentStatus: z.enum(['pending', 'paid', 'failed', 'refunded']).default('pending'),
    paymentMethod: z.string().optional(),
    shippingAddress: z.object({
        fullName: z.string(),
        phone: z.string(),
        address: z.string(),
        city: z.string(),
        state: z.string(),
        postalCode: z.string(),
        country: z.string(),
    }),
    notes: z.string().optional(),
    createdAt: z.unknown().optional(),
    updatedAt: z.unknown().optional(),
});

export type Order = z.infer<typeof OrderSchema>;

export const CreateOrderSchema = OrderSchema.omit({
    id: true,
    orderNumber: true,
    createdAt: true,
    updatedAt: true,
});

export type CreateOrder = z.infer<typeof CreateOrderSchema>;
