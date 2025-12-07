import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import { Category, CategorySchema, CreateCategorySchema } from "../types";

export const CategoryService = createFirestoreService<Category>({
    path: "categories",
    schema: CategorySchema,
    createSchema: CreateCategorySchema,
    defaultOrderBy: "name",
    defaultSearchFields: ["name"],
});
