"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { ProductFilters as IProductFilters, ProductSortOption } from "../types";
import { X } from "lucide-react";

interface ProductFiltersProps {
    onFilterChange: (filters: IProductFilters) => void;
    onSortChange: (sort: ProductSortOption) => void;
    categories?: Array<{ id: string; name: string }>;
}

export function ProductFilters({
    onFilterChange,
    onSortChange,
    categories = [],
}: ProductFiltersProps) {
    const [filters, setFilters] = useState<IProductFilters>({});
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const handleFilterUpdate = (key: keyof IProductFilters, value: any) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handlePriceChange = () => {
        const newFilters = {
            ...filters,
            minPrice: minPrice ? parseFloat(minPrice) : undefined,
            maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
        };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const clearFilters = () => {
        setFilters({});
        setMinPrice("");
        setMaxPrice("");
        onFilterChange({});
    };

    const hasActiveFilters = Object.keys(filters).length > 0;

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Filters</CardTitle>
                {hasActiveFilters && (
                    <Button variant="ghost" size="sm" onClick={clearFilters}>
                        <X className="mr-2 h-4 w-4" />
                        Clear All
                    </Button>
                )}
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Sorting */}
                <div className="space-y-2">
                    <Label>Sort By</Label>
                    <select
                        className="w-full p-2 border rounded-md"
                        onChange={(e) => onSortChange(e.target.value as ProductSortOption)}
                    >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="rating">Highest Rated</option>
                        <option value="popular">Most Popular</option>
                    </select>
                </div>

                {/* Category */}
                {categories.length > 0 && (
                    <div className="space-y-2">
                        <Label>Category</Label>
                        <select
                            className="w-full p-2 border rounded-md"
                            value={filters.categoryId || ""}
                            onChange={(e) =>
                                handleFilterUpdate("categoryId", e.target.value || undefined)
                            }
                        >
                            <option value="">All Categories</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                {/* Price Range */}
                <div className="space-y-2">
                    <Label>Price Range</Label>
                    <div className="flex gap-2">
                        <Input
                            type="number"
                            placeholder="Min"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                            onBlur={handlePriceChange}
                        />
                        <Input
                            type="number"
                            placeholder="Max"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            onBlur={handlePriceChange}
                        />
                    </div>
                </div>

                {/* Organic */}
                <div className="flex items-center space-x-2">
                    <Checkbox
                        id="organic"
                        checked={filters.isOrganic || false}
                        onCheckedChange={(checked) =>
                            handleFilterUpdate("isOrganic", checked === true ? true : undefined)
                        }
                    />
                    <Label htmlFor="organic" className="cursor-pointer">
                        Organic Only
                    </Label>
                </div>

                {/* Location */}
                <div className="space-y-2">
                    <Label>Location</Label>
                    <Input
                        placeholder="Enter location"
                        value={filters.location || ""}
                        onChange={(e) =>
                            handleFilterUpdate("location", e.target.value || undefined)
                        }
                    />
                </div>

                {/* Brand */}
                <div className="space-y-2">
                    <Label>Brand</Label>
                    <Input
                        placeholder="Enter brand name"
                        value={filters.brand || ""}
                        onChange={(e) =>
                            handleFilterUpdate("brand", e.target.value || undefined)
                        }
                    />
                </div>
            </CardContent>
        </Card>
    );
}
