import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import { productSchema, type ProductDoc } from "@/types/firestore";

const createSchema = productSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const productsService = createFirestoreService<ProductDoc>({
  path: "products",
  schema: productSchema,
  createSchema,
  defaultSearchFields: ["name", "sku"],
  defaultOrderBy: "createdAt",
});

