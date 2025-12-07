import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { firebaseConfig } from "@/config/firebaseConfig";

type GlobalWithFirebase = typeof globalThis & {
  _firebaseApp?: FirebaseApp;
};

const globalWithFirebase = globalThis as GlobalWithFirebase;

const initFirebaseApp = (): FirebaseApp => {
  if (globalWithFirebase._firebaseApp) {
    return globalWithFirebase._firebaseApp;
  }

  const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  globalWithFirebase._firebaseApp = app;
  return app;
};

export const getFirebaseApp = () => initFirebaseApp();
export const getFirebaseAppServer = () => initFirebaseApp();

