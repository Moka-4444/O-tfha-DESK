import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import { farmerSchema, type FarmerDoc } from "@/types/firestore";

const createSchema = farmerSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const farmersService = createFirestoreService<FarmerDoc>({
  path: "farmers",
  schema: farmerSchema,
  createSchema,
  defaultSearchFields: ["farmName"],
  defaultOrderBy: "createdAt",
});

