import * as admin from "firebase-admin";
import * as functions from "firebase-functions";

const app = admin.apps.length ? admin.app() : admin.initializeApp();
const firestore = app.firestore();

export const supplierVerification = functions
  .region("us-central1")
  .pubsub.schedule("every 1 hours")
  .onRun(async () => {
    const pendingSnapshot = await firestore
      .collection("suppliers")
      .where("verificationStatus", "==", "pending")
      .limit(25)
      .get();

    if (pendingSnapshot.empty) {
      functions.logger.info("No suppliers pending verification.");
      return;
    }

    const batch = firestore.batch();
    pendingSnapshot.docs.forEach((doc) => {
      const approved = Math.random() > 0.2;
      batch.update(doc.ref, {
        verificationStatus: approved ? "approved" : "manual-review",
        reviewedAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    });

    await batch.commit();
  });

