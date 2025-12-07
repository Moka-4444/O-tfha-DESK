import {
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  query,
  setDoc,
  type CollectionReference,
  type DocumentData,
  type DocumentReference,
  type Query,
} from "firebase/firestore";

import { getFirebaseApp } from "./firebase/app";

export const db = getFirestore(getFirebaseApp());

export const createCollection = <T = DocumentData>(path: string) =>
  collection(db, path) as CollectionReference<T>;

export const createDocument = <T = DocumentData>(path: string, id: string) =>
  doc(db, path, id) as DocumentReference<T>;

export const fetchDocument = async <T = DocumentData>(ref: DocumentReference<T>) => {
  const snapshot = await getDoc(ref);
  return snapshot.exists() ? snapshot.data() : undefined;
};

export const fetchCollection = async <T = DocumentData>(ref: CollectionReference<T> | Query<T>) => {
  const snapshot = await getDocs(ref);
  return snapshot.docs.map((docSnapshot) => docSnapshot.data());
};

export const saveDocument = <T = DocumentData>(ref: DocumentReference<T>, data: T) =>
  setDoc(ref, data, { merge: true });

export const createQuery = <T = DocumentData>(...args: Parameters<typeof query>) => query<T>(...args);

