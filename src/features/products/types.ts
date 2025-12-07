import { z } from "zod";

// Product Types
export const ProductSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Product name is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.number().positive("Price must be positive"),
  currency: z.string().default("USD"),
  bulkPricing: z.array(z.object({
    minQuantity: z.number().positive(),
    pricePerUnit: z.number().positive(),
  })).optional(),
  stock: z.number().int().nonnegative("Stock cannot be negative"),
  images: z.array(z.string().url()).min(1, "At least one image is required"),
  categoryId: z.string(),
  supplierId: z.string(),
  specs: z.record(z.string()).optional(),
  location: z.string().optional(),
  isOrganic: z.boolean().default(false),
  brand: z.string().optional(),
  rating: z.number().min(0).max(5).default(0),
  reviewCount: z.number().int().nonnegative().default(0),
  sku: z.string().optional(),
  createdAt: z.unknown().optional(),
  updatedAt: z.unknown().optional(),
});

export type Product = z.infer<typeof ProductSchema>;

export const CreateProductSchema = ProductSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  rating: true,
  reviewCount: true,
});

export type CreateProduct = z.infer<typeof CreateProductSchema>;

// Category Types
export const CategorySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Category name is required"),
  slug: z.string().min(1, "Slug is required"),
  description: z.string().optional(),
  image: z.string().url().optional(),
  parentId: z.string().optional(),
  createdAt: z.unknown().optional(),
  updatedAt: z.unknown().optional(),
});

export type Category = z.infer<typeof CategorySchema>;

export const CreateCategorySchema = CategorySchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type CreateCategory = z.infer<typeof CreateCategorySchema>;

// Supplier Types (Product-related)
export const SupplierProfileSchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  businessName: z.string().min(1, "Business name is required"),
  description: z.string().optional(),
  logo: z.string().url().optional(),
  location: z.string(),
  phone: z.string(),
  email: z.string().email(),
  rating: z.number().min(0).max(5).default(0),
  reviewCount: z.number().int().nonnegative().default(0),
  verified: z.boolean().default(false),
  kycStatus: z.enum(["pending", "approved", "rejected"]).default("pending"),
  createdAt: z.unknown().optional(),
  updatedAt: z.unknown().optional(),
});

export type SupplierProfile = z.infer<typeof SupplierProfileSchema>;

export const CreateSupplierProfileSchema = SupplierProfileSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  rating: true,
  reviewCount: true,
  verified: true,
});

export type CreateSupplierProfile = z.infer<typeof CreateSupplierProfileSchema>;

// Filters
export interface ProductFilters {
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  location?: string;
  isOrganic?: boolean;
  brand?: string;
  supplierId?: string;
  search?: string;
}

export type ProductSortOption =
  | "newest"
  | "oldest"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "popular";
