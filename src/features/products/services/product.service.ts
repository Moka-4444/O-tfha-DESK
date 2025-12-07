import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import {
    Product,
    ProductSchema,
    CreateProductSchema,
    ProductFilters,
    ProductSortOption
} from "../types";
import { getDocs, query, where, orderBy, limit as limitQuery } from "firebase/firestore";
import { collection } from "firebase/firestore";
import { db } from "@/lib/firestore";

// Base Product Service
const baseProductService = createFirestoreService<Product>({
    path: "products",
    schema: ProductSchema,
    createSchema: CreateProductSchema,
    defaultOrderBy: "createdAt",
    defaultSearchFields: ["name", "description", "brand"],
});

// Extended Product Service with custom methods
export const ProductService = {
    ...baseProductService,

    /**
     * Get products with advanced filters
     */
    async getFilteredProducts(filters: ProductFilters, sortBy: ProductSortOption = "newest", limitCount = 20): Promise<Product[]> {
        const constraints: any[] = [];

        // Apply filters
        if (filters.categoryId) {
            constraints.push(where("categoryId", "==", filters.categoryId));
        }
        if (filters.minPrice !== undefined) {
            constraints.push(where("price", ">=", filters.minPrice));
        }
        if (filters.maxPrice !== undefined) {
            constraints.push(where("price", "<=", filters.maxPrice));
        }
        if (filters.location) {
            constraints.push(where("location", "==", filters.location));
        }
        if (filters.isOrganic !== undefined) {
            constraints.push(where("isOrganic", "==", filters.isOrganic));
        }
        if (filters.brand) {
            constraints.push(where("brand", "==", filters.brand));
        }
        if (filters.supplierId) {
            constraints.push(where("supplierId", "==", filters.supplierId));
        }

        // Apply sorting
        switch (sortBy) {
            case "newest":
                constraints.push(orderBy("createdAt", "desc"));
                break;
            case "oldest":
                constraints.push(orderBy("createdAt", "asc"));
                break;
            case "price-asc":
                constraints.push(orderBy("price", "asc"));
                break;
            case "price-desc":
                constraints.push(orderBy("price", "desc"));
                break;
            case "rating":
                constraints.push(orderBy("rating", "desc"));
                break;
            case "popular":
                constraints.push(orderBy("reviewCount", "desc"));
                break;
        }

        constraints.push(limitQuery(limitCount));

        const q = query(collection(db, "products"), ...constraints);
        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => ProductSchema.parse({
            id: doc.id,
            ...doc.data(),
        }));
    },

    /**
     * Get recommended products (placeholder - can be enhanced with AI)
     */
    async getRecommendedProducts(productId: string, limitCount = 4): Promise<Product[]> {
        const product = await this.get(productId);
        if (!product) return [];

        // Simple recommendation: same category
        return this.getFilteredProducts(
            { categoryId: product.categoryId },
            "rating",
            limitCount
        );
    },

    /**
     * Update product stock
     */
    async updateStock(productId: string, newStock: number): Promise<void> {
        await this.update(productId, { stock: newStock });
    },

    /**
     * Update product rating
     */
    async updateRating(productId: string, newRating: number, reviewCount: number): Promise<void> {
        await this.update(productId, {
            rating: newRating,
            reviewCount
        });
    },
};
