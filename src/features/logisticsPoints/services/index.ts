import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import { logisticsPointSchema, type LogisticsPointDoc } from "@/types/firestore";

const createSchema = logisticsPointSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const logisticsPointsService = createFirestoreService<LogisticsPointDoc>({
  path: "logisticsPoints",
  schema: logisticsPointSchema,
  createSchema,
  defaultSearchFields: ["name"],
  defaultOrderBy: "createdAt",
});

