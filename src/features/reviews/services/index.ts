import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import { reviewSchema, type ReviewDoc } from "@/types/firestore";

const createSchema = reviewSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const reviewsService = createFirestoreService<ReviewDoc>({
  path: "reviews",
  schema: reviewSchema,
  createSchema,
  defaultSearchFields: ["productId", "authorId"],
  defaultOrderBy: "createdAt",
});

