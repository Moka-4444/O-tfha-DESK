import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import { bannerSchema, type BannerDoc } from "@/types/firestore";

const createSchema = bannerSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const bannersService = createFirestoreService<BannerDoc>({
  path: "banners",
  schema: bannerSchema,
  createSchema,
  defaultSearchFields: ["title"],
  defaultOrderBy: "priority",
});

