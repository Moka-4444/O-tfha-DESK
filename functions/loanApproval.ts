import * as admin from "firebase-admin";
import * as functions from "firebase-functions";

const app = admin.apps.length ? admin.app() : admin.initializeApp();
const firestore = app.firestore();

type LoanApprovalPayload = {
  supplierId: string;
  amountRequested: number;
  currency: string;
};

export const loanApproval = functions
  .region("us-central1")
  .https.onCall(async (payload: LoanApprovalPayload, context) => {
    if (!context.auth) {
      throw new functions.https.HttpsError("unauthenticated", "User must be authenticated.");
    }

    const { supplierId, amountRequested, currency } = payload;
    if (!supplierId || !amountRequested || !currency) {
      throw new functions.https.HttpsError("invalid-argument", "Missing required fields.");
    }

    const riskScore = Math.random();
    const approved = riskScore > 0.35;
    const limit = approved ? amountRequested : amountRequested * 0.4;

    await firestore.collection("microLoans").add({
      supplierId,
      amountRequested,
      currency,
      approvedLimit: limit,
      approved,
      riskScore,
      requestedBy: context.auth.uid,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    return {
      approved,
      approvedLimit: limit,
      riskScore,
    };
  });

