import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import { disputeSchema, type DisputeDoc } from "@/types/firestore";

const createSchema = disputeSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const disputesService = createFirestoreService<DisputeDoc>({
  path: "disputes",
  schema: disputeSchema,
  createSchema,
  defaultSearchFields: ["orderId", "raisedBy"],
  defaultOrderBy: "createdAt",
});

