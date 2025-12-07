import { useState, useEffect, useCallback } from 'react';
import { Order, OrderStatus } from '@/features/orders/types';
import { OrderService } from '@/features/orders/services/order.service';

interface UseOrdersOptions {
    status?: OrderStatus;
    autoFetch?: boolean;
}

export function useOrders(options: UseOrdersOptions = {}) {
    const { status, autoFetch = true } = options;

    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchOrders = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await OrderService.getOrders(status ? { status } : undefined);
            setOrders(data);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    }, [status]);

    const getOrder = useCallback(async (id: string) => {
        setLoading(true);
        setError(null);

        try {
            const data = await OrderService.getOrder(id);
            return data;
        } catch (err: any) {
            setError(err.message || 'Failed to fetch order');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const updateOrderStatus = useCallback(async (id: string, newStatus: OrderStatus) => {
        setLoading(true);
        setError(null);

        try {
            const updatedOrder = await OrderService.updateOrderStatus(id, newStatus);

            // Update local state
            setOrders((prev) =>
                prev.map((order) => (order.id === id ? updatedOrder : order))
            );

            return updatedOrder;
        } catch (err: any) {
            setError(err.message || 'Failed to update order status');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const cancelOrder = useCallback(async (id: string) => {
        return updateOrderStatus(id, 'cancelled');
    }, [updateOrderStatus]);

    useEffect(() => {
        if (autoFetch) {
            fetchOrders();
        }
    }, [autoFetch, fetchOrders]);

    return {
        orders,
        loading,
        error,
        fetchOrders,
        getOrder,
        updateOrderStatus,
        cancelOrder,
    };
}
