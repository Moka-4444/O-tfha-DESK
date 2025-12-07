import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import { categorySchema, type CategoryDoc } from "@/types/firestore";

const createSchema = categorySchema.omit({ id: true, createdAt: true, updatedAt: true });

export const categoriesService = createFirestoreService<CategoryDoc>({
  path: "categories",
  schema: categorySchema,
  createSchema,
  defaultSearchFields: ["name", "slug"],
  defaultOrderBy: "name",
});

