"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "@/features/carts/context/cart-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function CartPage() {
    const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCart();

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(price);
    };

    if (items.length === 0) {
        return (
            <div className="container flex flex-col items-center justify-center py-20 text-center">
                <div className="mb-4 rounded-full bg-muted p-6">
                    <Trash2 className="h-12 w-12 text-muted-foreground" />
                </div>
                <h1 className="text-2xl font-bold">Your cart is empty</h1>
                <p className="mt-2 text-muted-foreground">
                    Looks like you haven't added anything to your cart yet.
                </p>
                <Button asChild className="mt-8">
                    <Link href="/marketplace">Start Shopping</Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="container py-8">
            <h1 className="mb-8 text-3xl font-bold">Shopping Cart</h1>
            <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Items ({items.length})</CardTitle>
                            <Button variant="ghost" size="sm" onClick={clearCart} className="text-destructive hover:text-destructive">
                                Clear Cart
                            </Button>
                        </CardHeader>
                        <CardContent className="divide-y">
                            {items.map(({ product, quantity }) => (
                                <div key={product.id} className="flex gap-4 py-4">
                                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md border bg-muted">
                                        <Image
                                            src={product.images[0] || "/placeholder-product.png"}
                                            alt={product.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="flex flex-1 flex-col justify-between">
                                        <div className="flex justify-between gap-2">
                                            <div>
                                                <h3 className="font-semibold">
                                                    <Link href={`/product/${product.id}`} className="hover:underline">
                                                        {product.name}
                                                    </Link>
                                                </h3>
                                                <p className="text-sm text-muted-foreground">{product.brand}</p>
                                            </div>
                                            <p className="font-semibold">{formatPrice(product.price * quantity)}</p>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    className="h-8 w-8"
                                                    onClick={() => updateQuantity(product.id!, quantity - 1)}
                                                >
                                                    <Minus className="h-3 w-3" />
                                                </Button>
                                                <span className="w-8 text-center text-sm">{quantity}</span>
                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    className="h-8 w-8"
                                                    onClick={() => updateQuantity(product.id!, quantity + 1)}
                                                    disabled={quantity >= product.stock}
                                                >
                                                    <Plus className="h-3 w-3" />
                                                </Button>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="text-muted-foreground hover:text-destructive"
                                                onClick={() => removeItem(product.id!)}
                                            >
                                                <Trash2 className="mr-2 h-4 w-4" />
                                                Remove
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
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
                                <span className="font-semibold">{formatPrice(totalPrice)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Shipping</span>
                                <span className="text-sm text-muted-foreground">Calculated at checkout</span>
                            </div>
                            <div className="my-4 h-[1px] bg-border" />
                            <div className="flex justify-between text-lg font-bold">
                                <span>Total</span>
                                <span>{formatPrice(totalPrice)}</span>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" size="lg" asChild>
                                <Link href="/checkout">
                                    Proceed to Checkout
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
}
