import { useState, useEffect, useCallback } from 'react';
import { CartState } from '@/features/carts/types';
import { CartService } from '@/features/carts/services/cart.service';

export function useCart() {
    const [cart, setCart] = useState<CartState>({
        items: [],
        totalItems: 0,
        totalPrice: 0,
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchCart = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await CartService.getCart();
            setCart(data);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch cart');
        } finally {
            setLoading(false);
        }
    }, []);

    const addToCart = useCallback(async (productId: string, quantity: number = 1) => {
        setLoading(true);
        setError(null);

        try {
            await CartService.addToCart(productId, quantity);
            await fetchCart(); // Refresh cart
        } catch (err: any) {
            setError(err.message || 'Failed to add to cart');
            throw err;
        } finally {
            setLoading(false);
        }
    }, [fetchCart]);

    const updateQuantity = useCallback(async (itemId: string, quantity: number) => {
        setLoading(true);
        setError(null);

        try {
            await CartService.updateQuantity(itemId, quantity);
            await fetchCart(); // Refresh cart
        } catch (err: any) {
            setError(err.message || 'Failed to update quantity');
            throw err;
        } finally {
            setLoading(false);
        }
    }, [fetchCart]);

    const removeItem = useCallback(async (itemId: string) => {
        setLoading(true);
        setError(null);

        try {
            await CartService.removeItem(itemId);
            await fetchCart(); // Refresh cart
        } catch (err: any) {
            setError(err.message || 'Failed to remove item');
            throw err;
        } finally {
            setLoading(false);
        }
    }, [fetchCart]);

    const clearCart = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            await CartService.clearCart();
            setCart({
                items: [],
                totalItems: 0,
                totalPrice: 0,
            });
        } catch (err: any) {
            setError(err.message || 'Failed to clear cart');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCart();
    }, [fetchCart]);

    return {
        cart,
        loading,
        error,
        fetchCart,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
    };
}
