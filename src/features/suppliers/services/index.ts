import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import { supplierSchema, type SupplierDoc } from "@/types/firestore";

const createSchema = supplierSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const suppliersService = createFirestoreService<SupplierDoc>({
  path: "suppliers",
  schema: supplierSchema,
  createSchema,
  defaultSearchFields: ["companyName", "contactEmail"],
  defaultOrderBy: "createdAt",
});

