import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import { notificationSchema, type NotificationDoc } from "@/types/firestore";

const createSchema = notificationSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const notificationsService = createFirestoreService<NotificationDoc>({
  path: "notifications",
  schema: notificationSchema,
  createSchema,
  defaultSearchFields: ["recipientId", "type"],
  defaultOrderBy: "createdAt",
});

