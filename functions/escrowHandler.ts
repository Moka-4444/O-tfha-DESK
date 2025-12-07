import * as admin from "firebase-admin";
import * as functions from "firebase-functions";

const app = admin.apps.length ? admin.app() : admin.initializeApp();
const firestore = app.firestore();

export const escrowHandler = functions
  .region("us-central1")
  .https.onRequest(async (req, res) => {
    if (req.method !== "POST") {
      res.status(405).send("Method Not Allowed");
      return;
    }

    const { orderId, amount, currency, event } = req.body ?? {};
    if (!orderId || !amount || !currency || !event) {
      res.status(400).send("Invalid payload");
      return;
    }

    await firestore.collection("escrowEvents").add({
      orderId,
      amount,
      currency,
      event,
      processedAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    res.status(200).send({ ok: true });
  });

