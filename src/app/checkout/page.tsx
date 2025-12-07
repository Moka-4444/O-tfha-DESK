"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import { useCart } from "@/features/carts/context/cart-context";
import { ordersService } from "@/features/orders/services";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";

const shippingSchema = z.object({
    fullName: z.string().min(2, "Name is required"),
    email: z.string().email("Invalid email address"),
    address: z.string().min(5, "Address is required"),
    city: z.string().min(2, "City is required"),
    postalCode: z.string().min(3, "Postal code is required"),
    country: z.string().min(2, "Country is required"),
});

type ShippingFormValues = z.infer<typeof shippingSchema>;

export default function CheckoutPage() {
    const { items, totalPrice, clearCart } = useCart();
    const router = useRouter();
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const form = useForm<ShippingFormValues>({
        resolver: zodResolver(shippingSchema),
        defaultValues: {
            fullName: "",
            email: "",
            address: "",
            city: "",
            postalCode: "",
            country: "",
        },
    });

    const onSubmit = async (data: ShippingFormValues) => {
        if (items.length === 0) {
            toast({
                title: "Cart is empty",
                description: "Please add items to your cart before checking out.",
                variant: "destructive",
            });
            return;
        }

        setIsSubmitting(true);

        try {
            // Group items by supplier
            const itemsBySupplier = items.reduce((acc, item) => {
                const supplierId = item.product.supplierId;
                if (!acc[supplierId]) {
                    acc[supplierId] = [];
                }
                acc[supplierId].push(item);
                return acc;
            }, {} as Record<string, typeof items>);

            // Create an order for each supplier
            const promises = Object.entries(itemsBySupplier).map(async ([supplierId, supplierItems]) => {
                const supplierTotal = supplierItems.reduce(
                    (sum, item) => sum + item.product.price * item.quantity,
                    0
                );

                return ordersService.create({
                    orderNumber: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                    userId: "guest-user", // TODO: Replace with actual user ID
                    supplierId,
                    status: "pending",
                    items: supplierItems.map((item) => ({
                        productId: item.product.id!,
                        quantity: item.quantity,
                        price: item.product.price,
                        currency: "USD",
                    })),
                    totalAmount: supplierTotal,
                    currency: "USD",
                    shippingAddress: {
                        line1: data.address,
                        city: data.city,
                        state: "N/A", // Simplified for now
                        country: data.country,
                        postalCode: data.postalCode,
                        line2: null,
                    },
                    fulfillmentDate: null,
                });
            });

            await Promise.all(promises);

            toast({
                title: "Order placed successfully!",
                description: "Thank you for your purchase.",
            });

            clearCart();
            router.push("/");
        } catch (error) {
            console.error("Checkout error:", error);
            toast({
                title: "Checkout failed",
                description: "There was an error processing your order. Please try again.",
                variant: "destructive",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (items.length === 0) {
        router.push("/cart");
        return null;
    }

    return (
        <div className="container py-8">
            <h1 className="mb-8 text-3xl font-bold">Checkout</h1>
            <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Shipping Information</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form id="checkout-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="fullName">Full Name</Label>
                                        <Input id="fullName" {...form.register("fullName")} />
                                        {form.formState.errors.fullName && (
                                            <p className="text-sm text-destructive">{form.formState.errors.fullName.message}</p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input id="email" type="email" {...form.register("email")} />
                                        {form.formState.errors.email && (
                                            <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
                                        )}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="address">Address</Label>
                                    <Input id="address" {...form.register("address")} />
                                    {form.formState.errors.address && (
                                        <p className="text-sm text-destructive">{form.formState.errors.address.message}</p>
                                    )}
                                </div>
                                <div className="grid gap-4 md:grid-cols-3">
                                    <div className="space-y-2">
                                        <Label htmlFor="city">City</Label>
                                        <Input id="city" {...form.register("city")} />
                                        {form.formState.errors.city && (
                                            <p className="text-sm text-destructive">{form.formState.errors.city.message}</p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="postalCode">Postal Code</Label>
                                        <Input id="postalCode" {...form.register("postalCode")} />
                                        {form.formState.errors.postalCode && (
                                            <p className="text-sm text-destructive">{form.formState.errors.postalCode.message}</p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="country">Country</Label>
                                        <Input id="country" {...form.register("country")} />
                                        {form.formState.errors.country && (
                                            <p className="text-sm text-destructive">{form.formState.errors.country.message}</p>
                                        )}
                                    </div>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span className="font-semibold">
                                    {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(totalPrice)}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Shipping</span>
                                <span className="text-sm text-muted-foreground">Free</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between text-lg font-bold">
                                <span>Total</span>
                                <span>
                                    {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(totalPrice)}
                                </span>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button
                                className="w-full"
                                size="lg"
                                type="submit"
                                form="checkout-form"
                                disabled={isSubmitting}
                            >
                                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Place Order
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
}
