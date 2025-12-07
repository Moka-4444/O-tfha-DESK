"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ordersService } from "@/features/orders/services";
import { OrderDoc } from "@/types/firestore";
import { useToast } from "@/components/ui/use-toast";

export default function SupplierOrdersPage() {
    const [orders, setOrders] = useState<OrderDoc[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    const fetchOrders = async () => {
        try {
            // TODO: Replace with actual logged-in supplier ID
            // const supplierId = "supplier-1";
            // Fetching all for demo purposes as we don't have auth context yet
            const fetchedOrders = await ordersService.list(100);
            setOrders(fetchedOrders);
        } catch (error) {
            console.error("Failed to fetch orders:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const updateStatus = async (orderId: string, newStatus: OrderDoc["status"]) => {
        try {
            await ordersService.update(orderId, { status: newStatus });

            setOrders((prev) =>
                prev.map((order) =>
                    order.id === orderId ? { ...order, status: newStatus } : order
                )
            );

            toast({
                title: "Order updated",
                description: `Order status changed to ${newStatus}`,
            });
        } catch (error) {
            console.error("Failed to update order:", error);
            toast({
                title: "Update failed",
                description: "Could not update order status.",
                variant: "destructive",
            });
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "pending": return "secondary";
            case "paid": return "default";
            case "shipped": return "outline"; // using outline for shipped to differentiate
            case "completed": return "default"; // maybe green in future
            case "cancelled": return "destructive";
            default: return "outline";
        }
    };

    return (
        <div className="flex flex-col gap-4">
            <h1 className="text-lg font-semibold md:text-2xl">Orders</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Orders</CardTitle>
                    <CardDescription>
                        Manage and fulfill your incoming orders.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center py-8">
                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                        </div>
                    ) : orders.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-8 text-center">
                            <p className="text-muted-foreground">No orders found.</p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Order</TableHead>
                                    <TableHead>Customer</TableHead>
                                    <TableHead className="hidden sm:table-cell">Status</TableHead>
                                    <TableHead className="hidden md:table-cell">Date</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {orders.map((order) => (
                                    <TableRow key={order.id}>
                                        <TableCell>
                                            <div className="font-medium">{order.orderNumber}</div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="font-medium">Guest User</div>
                                            <div className="hidden text-sm text-muted-foreground md:inline">
                                                {order.userId}
                                            </div>
                                        </TableCell>
                                        <TableCell className="hidden sm:table-cell">
                                            <Badge className="text-xs" variant={getStatusColor(order.status) as any}>
                                                {order.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="hidden md:table-cell">
                                            {order.createdAt ? new Date(order.createdAt.seconds * 1000).toLocaleDateString() : "N/A"}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {new Intl.NumberFormat("en-US", {
                                                style: "currency",
                                                currency: order.currency,
                                            }).format(order.totalAmount)}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button size="sm" variant="outline">Update Status</Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem onClick={() => updateStatus(order.id!, "pending")}>
                                                        Mark as Pending
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem onClick={() => updateStatus(order.id!, "shipped")}>
                                                        Mark as Shipped
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem onClick={() => updateStatus(order.id!, "completed")}>
                                                        Mark as Completed
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem onClick={() => updateStatus(order.id!, "cancelled")} className="text-destructive">
                                                        Cancel Order
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
