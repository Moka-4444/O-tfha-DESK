import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import { userSchema, type UserDoc } from "@/types/firestore";

const createSchema = userSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const usersService = createFirestoreService<UserDoc>({
  path: "users",
  schema: userSchema,
  createSchema,
  defaultSearchFields: ["displayName", "email"],
  defaultOrderBy: "createdAt",
});

