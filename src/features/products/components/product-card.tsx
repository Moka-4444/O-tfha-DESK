"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "@/features/carts/context/cart-context";
import { Product } from "../types";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
    product: Product;
}

const { addItem } = useCart();
const [isAdded, setIsAdded] = useState(false);

const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
};

const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(price);
};

const imageUrl = product.images[0] || "/placeholder-product.png";

return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
        <Link href={`/product/${product.id}`}>
            <div className="relative aspect-square overflow-hidden bg-gray-100">
                <Image
                    src={imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {product.isOrganic && (
                    <Badge className="absolute top-2 right-2 bg-green-600">
                        Organic
                    </Badge>
                )}
                {product.stock === 0 && (
                    <Badge className="absolute top-2 left-2 bg-red-600">
                        Out of Stock
                    </Badge>
                )}
            </div>
        </Link>

        <CardContent className="p-4">
            <Link href={`/product/${product.id}`}>
                <h3 className="font-semibold text-lg line-clamp-2 hover:text-primary transition-colors">
                    {product.name}
                </h3>
            </Link>

            {product.brand && (
                <p className="text-sm text-muted-foreground mt-1">{product.brand}</p>
            )}

            <div className="flex items-center gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        className={`h-4 w-4 ${i < Math.round(product.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                            }`}
                    />
                ))}
                <span className="text-sm text-muted-foreground ml-1">
                    ({product.reviewCount})
                </span>
            </div>

            <div className="mt-3">
                <span className="text-2xl font-bold text-primary">
                    {formatPrice(product.price)}
                </span>
                {product.stock > 0 && product.stock < 10 && (
                    <p className="text-sm text-orange-600 mt-1">
                        Only {product.stock} left in stock!
                    </p>
                )}
            </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
            <Button
                className="w-full"
                onClick={handleAddToCart}
                disabled={product.stock === 0 || isAdded}
            >
                <ShoppingCart className="mr-2 h-4 w-4" />
                {product.stock === 0 ? "Out of Stock" : isAdded ? "Added!" : "Add to Cart"}
            </Button>
        </CardFooter>
    </Card>
);
}
