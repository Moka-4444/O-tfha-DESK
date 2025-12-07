import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import { orderSchema, type OrderDoc } from "@/types/firestore";

const createSchema = orderSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const ordersService = createFirestoreService<OrderDoc>({
  path: "orders",
  schema: orderSchema,
  createSchema,
  defaultSearchFields: ["orderNumber"],
  defaultOrderBy: "createdAt",
});

