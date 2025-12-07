import { createFirestoreService } from "@/lib/firestoreServiceFactory";
import { loanRequestSchema, type LoanRequestDoc } from "@/types/firestore";

const createSchema = loanRequestSchema.omit({ id: true, createdAt: true, updatedAt: true });

export const loanRequestsService = createFirestoreService<LoanRequestDoc>({
  path: "loanRequests",
  schema: loanRequestSchema,
  createSchema,
  defaultSearchFields: ["applicantId"],
  defaultOrderBy: "createdAt",
});

