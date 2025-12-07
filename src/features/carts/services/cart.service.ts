import { CartItem, CartState } from '../types';
import { Product } from '@/features/products/types';

const API_BASE = '/api/cart';

export const CartService = {
    // Get user's cart
    async getCart(): Promise<CartState> {
        const response = await fetch(API_BASE, {
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch cart');
        }

        const result = await response.json();
        return result.data;
    },

    // Add item to cart
    async addToCart(productId: string, quantity: number = 1): Promise<CartItem> {
        const response = await fetch(API_BASE, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ productId, quantity }),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to add to cart');
        }

        const result = await response.json();
        return result.data;
    },

    // Update cart item quantity
    async updateQuantity(itemId: string, quantity: number): Promise<void> {
        const response = await fetch(`${API_BASE}/${itemId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ quantity }),
        });

        if (!response.ok) {
            throw new Error('Failed to update cart item');
        }
    },

    // Remove item from cart
    async removeItem(itemId: string): Promise<void> {
        const response = await fetch(`${API_BASE}/${itemId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to remove cart item');
        }
    },

    // Clear entire cart
    async clearCart(): Promise<void> {
        const response = await fetch(API_BASE, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to clear cart');
        }
    },

    // Calculate cart totals (client-side helper)
    calculateTotals(items: CartItem[]): {
        subtotal: number;
        totalItems: number;
    } {
        const subtotal = items.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
        );
        const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

        return { subtotal, totalItems };
    },
};
