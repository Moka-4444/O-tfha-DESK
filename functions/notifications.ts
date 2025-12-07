import * as admin from "firebase-admin";
import * as functions from "firebase-functions";

const app = admin.apps.length ? admin.app() : admin.initializeApp();
const firestore = app.firestore();

export const notifications = functions
  .region("us-central1")
  .firestore.document("events/{eventId}")
  .onCreate(async (snapshot) => {
    const payload = snapshot.data();
    const recipients: string[] = payload?.recipients ?? [];

    if (!recipients.length) {
      functions.logger.info("No recipients defined", payload);
      return;
    }

    const batch = firestore.batch();
    recipients.forEach((recipientId) => {
      const ref = firestore.collection("notifications").doc();
      batch.set(ref, {
        recipientId,
        eventId: snapshot.id,
        type: payload?.type ?? "general",
        meta: payload?.meta ?? {},
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        status: "pending",
      });
    });

    await batch.commit();
  });

