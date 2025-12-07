"use client";

import { useEffect, useState } from "react";
import { ProductService } from "@/features/products/services/product.service";
import { CategoryService } from "@/features/products/services/category.service";
import { ProductFilters } from "@/features/products/components/product-filters";
import { ProductCard } from "@/features/products/components/product-card";
import { Product, ProductFilters as IProductFilters, ProductSortOption, Category } from "@/features/products/types";
import { Loader2 } from "lucide-react";

export default function MarketplacePage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filters, setFilters] = useState<IProductFilters>({});
    const [sortBy, setSortBy] = useState<ProductSortOption>("newest");

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await CategoryService.list(100);
                setCategories(data);
            } catch (error) {
                console.error("Failed to fetch categories:", error);
            }
        };

        fetchCategories();
    }, []);

    useEffect(() => {
        const fetchProducts = async () => {
            setIsLoading(true);
            try {
                const data = await ProductService.getFilteredProducts(filters, sortBy);
                setProducts(data);
            } catch (error) {
                console.error("Failed to fetch products:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, [filters, sortBy]);

    const handleFilterChange = (newFilters: IProductFilters) => {
        setFilters(newFilters);
    };

    const handleSortChange = (newSort: ProductSortOption) => {
        setSortBy(newSort);
    };

    return (
        <div className="container py-8">
            <div className="flex flex-col gap-4 md:flex-row md:gap-8">
                {/* Sidebar Filters */}
                <aside className="w-full md:w-64 shrink-0">
                    <div className="sticky top-20">
                        <ProductFilters
                            onFilterChange={handleFilterChange}
                            onSortChange={handleSortChange}
                            categories={categories
                                .filter(c => c.id)
                                .map(c => ({ id: c.id!, name: c.name }))}
                        />
                    </div>
                </aside>

                {/* Product Grid */}
                <main className="flex-1">
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold tracking-tight">Marketplace</h1>
                        <p className="text-muted-foreground">
                            Browse quality products from trusted suppliers.
                        </p>
                    </div>

                    {isLoading ? (
                        <div className="flex h-64 items-center justify-center">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    ) : products.length > 0 ? (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex h-64 flex-col items-center justify-center rounded-lg border border-dashed">
                            <p className="text-lg font-medium">No products found</p>
                            <p className="text-sm text-muted-foreground">
                                Try adjusting your filters or check back later.
                            </p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
