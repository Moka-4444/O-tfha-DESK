import { Order, CreateOrder, OrderStatus } from '../types';

const API_BASE = '/api/orders';

export const OrderService = {
    // Get all orders for current user
    async getOrders(filters?: { status?: OrderStatus }): Promise<Order[]> {
        const params = new URLSearchParams();
        if (filters?.status) {
            params.append('status', filters.status);
        }

        const response = await fetch(`${API_BASE}?${params.toString()}`, {
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch orders');
        }

        const result = await response.json();
        return result.data;
    },

    // Get single order by ID
    async getOrder(id: string): Promise<Order> {
        const response = await fetch(`${API_BASE}/${id}`, {
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch order');
        }

        const result = await response.json();
        return result.data;
    },

    // Create new order from cart
    async createOrder(orderData: CreateOrder): Promise<Order> {
        const response = await fetch(API_BASE, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(orderData),
        });

        if (!response.ok) {
            throw new Error('Failed to create order');
        }

        const result = await response.json();
        return result.data;
    },

    // Update order status
    async updateOrderStatus(id: string, status: OrderStatus): Promise<Order> {
        const response = await fetch(`${API_BASE}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ status }),
        });

        if (!response.ok) {
            throw new Error('Failed to update order status');
        }

        const result = await response.json();
        return result.data;
    },

    // Get orders by status
    async getOrdersByStatus(status: OrderStatus): Promise<Order[]> {
        return this.getOrders({ status });
    },

    // Cancel order
    async cancelOrder(id: string): Promise<Order> {
        return this.updateOrderStatus(id, 'cancelled');
    },
};
