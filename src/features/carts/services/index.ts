import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import { cartSchema, type CartDoc } from "@/types/firestore";

const createSchema = cartSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const cartsService = createFirestoreService<CartDoc>({
  path: "carts",
  schema: cartSchema,
  createSchema,
  defaultSearchFields: ["userId"],
  defaultOrderBy: "updatedAt",
});

