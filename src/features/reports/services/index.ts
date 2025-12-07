import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import { reportSchema, type ReportDoc } from "@/types/firestore";

const createSchema = reportSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const reportsService = createFirestoreService<ReportDoc>({
  path: "reports",
  schema: reportSchema,
  createSchema,
  defaultSearchFields: ["name", "type"],
  defaultOrderBy: "createdAt",
});

