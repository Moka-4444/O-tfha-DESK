import type { Timestamp } from "firebase/firestore";
import { z } from "zod";

export type FirestoreTimestamp = Timestamp | null | undefined;

const timestampSchema = z.any().optional();

export const baseDocSchema = z.object({
  id: z.string().optional(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
});

export type BaseDoc = z.infer<typeof baseDocSchema>;

export const addressSchema = z.object({
  line1: z.string(),
  line2: z.string().optional().nullable(),
  city: z.string(),
  state: z.string(),
  country: z.string(),
  postalCode: z.string(),
});

export type Address = z.infer<typeof addressSchema>;

export const orderItemSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().positive(),
  price: z.number().nonnegative(),
  currency: z.string(),
});

export type OrderItem = z.infer<typeof orderItemSchema>;

// Users
export const userSchema = baseDocSchema.extend({
  displayName: z.string(),
  email: z.string().email(),
  role: z.enum(["buyer", "supplier", "farmer", "admin"]),
  status: z.enum(["active", "invited", "suspended"]).default("active"),
  avatarUrl: z.string().url().optional().nullable(),
  phone: z.string().optional().nullable(),
  organizationId: z.string().optional().nullable(),
});
export type UserDoc = z.infer<typeof userSchema>;

// Farmers
export const farmerSchema = baseDocSchema.extend({
  userId: z.string(),
  farmName: z.string(),
  location: addressSchema,
  produceTypes: z.array(z.string()),
  acreage: z.number().nonnegative().optional(),
  certifications: z.array(z.string()).optional(),
  rating: z.number().min(0).max(5).optional(),
});
export type FarmerDoc = z.infer<typeof farmerSchema>;

// Suppliers
export const supplierSchema = baseDocSchema.extend({
  companyName: z.string(),
  contactEmail: z.string().email(),
  phone: z.string().optional().nullable(),
  categories: z.array(z.string()),
  rating: z.number().min(0).max(5).default(0),
  verified: z.boolean().default(false),
  address: addressSchema.optional(),
});
export type SupplierDoc = z.infer<typeof supplierSchema>;

// Categories
export const categorySchema = baseDocSchema.extend({
  name: z.string(),
  slug: z.string(),
  description: z.string().optional(),
  parentId: z.string().optional().nullable(),
  isActive: z.boolean().default(true),
});
export type CategoryDoc = z.infer<typeof categorySchema>;

// Products
export const productSchema = baseDocSchema.extend({
  name: z.string(),
  description: z.string(),
  categoryId: z.string(),
  supplierId: z.string(),
  price: z.number().nonnegative(),
  currency: z.string(),
  stock: z.number().int().nonnegative(),
  sku: z.string(),
  tags: z.array(z.string()).optional(),
  images: z.array(z.string()).optional(),
  status: z.enum(["draft", "active", "archived"]).default("draft"),
});
export type ProductDoc = z.infer<typeof productSchema>;

// Orders
export const orderSchema = baseDocSchema.extend({
  orderNumber: z.string(),
  userId: z.string(),
  supplierId: z.string(),
  status: z.enum(["draft", "pending", "paid", "shipped", "completed", "cancelled"]),
  items: z.array(orderItemSchema),
  totalAmount: z.number().nonnegative(),
  currency: z.string(),
  shippingAddress: addressSchema,
  fulfillmentDate: timestampSchema,
});
export type OrderDoc = z.infer<typeof orderSchema>;

// Carts
export const cartSchema = baseDocSchema.extend({
  userId: z.string(),
  items: z.array(
    z.object({
      productId: z.string(),
      quantity: z.number().int().positive(),
      notes: z.string().optional(),
    })
  ),
  currency: z.string(),
});
export type CartDoc = z.infer<typeof cartSchema>;

// Reviews
export const reviewSchema = baseDocSchema.extend({
  orderId: z.string(),
  productId: z.string(),
  authorId: z.string(),
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
  visibility: z.enum(["public", "private"]).default("public"),
});
export type ReviewDoc = z.infer<typeof reviewSchema>;

// Disputes
export const disputeSchema = baseDocSchema.extend({
  orderId: z.string(),
  raisedBy: z.string(),
  status: z.enum(["open", "investigating", "resolved", "rejected"]),
  reason: z.string(),
  resolutionNotes: z.string().optional(),
  assignedTo: z.string().optional(),
});
export type DisputeDoc = z.infer<typeof disputeSchema>;

// Logistics Points
export const logisticsPointSchema = baseDocSchema.extend({
  name: z.string(),
  type: z.enum(["warehouse", "hub", "port"]),
  location: addressSchema,
  capacity: z.number().nonnegative().optional(),
  contact: z.object({
    name: z.string(),
    phone: z.string().optional(),
    email: z.string().email().optional(),
  }),
});
export type LogisticsPointDoc = z.infer<typeof logisticsPointSchema>;

// Loan Requests
export const loanRequestSchema = baseDocSchema.extend({
  applicantId: z.string(),
  amount: z.number().positive(),
  currency: z.string(),
  status: z.enum(["draft", "submitted", "approved", "rejected", "funded"]),
  purpose: z.string(),
  riskScore: z.number().min(0).max(1).optional(),
});
export type LoanRequestDoc = z.infer<typeof loanRequestSchema>;

// Notifications
export const notificationSchema = baseDocSchema.extend({
  recipientId: z.string(),
  type: z.string(),
  payload: z.record(z.any()),
  read: z.boolean().default(false),
  sentAt: timestampSchema,
});
export type NotificationDoc = z.infer<typeof notificationSchema>;

// Analytics
export const analyticsRecordSchema = baseDocSchema.extend({
  metric: z.string(),
  value: z.number(),
  dimension: z.record(z.string()).optional(),
  timeframe: z.object({
    start: timestampSchema,
    end: timestampSchema,
  }),
});
export type AnalyticsRecordDoc = z.infer<typeof analyticsRecordSchema>;

// Banners
export const bannerSchema = baseDocSchema.extend({
  title: z.string(),
  description: z.string().optional(),
  imageUrl: z.string().url(),
  ctaUrl: z.string().url().optional(),
  active: z.boolean().default(true),
  priority: z.number().int().default(0),
});
export type BannerDoc = z.infer<typeof bannerSchema>;

// Reports
export const reportSchema = baseDocSchema.extend({
  name: z.string(),
  type: z.enum(["compliance", "finance", "performance", "custom"]),
  generatedBy: z.string(),
  status: z.enum(["pending", "processing", "ready", "failed"]),
  fileUrl: z.string().url().optional(),
  parameters: z.record(z.any()).optional(),
});
export type ReportDoc = z.infer<typeof reportSchema>;

