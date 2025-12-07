import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import { analyticsRecordSchema, type AnalyticsRecordDoc } from "@/types/firestore";

const createSchema = analyticsRecordSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const analyticsService = createFirestoreService<AnalyticsRecordDoc>({
  path: "analytics",
  schema: analyticsRecordSchema,
  createSchema,
  defaultSearchFields: ["metric"],
  defaultOrderBy: "createdAt",
});

