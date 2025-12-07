import {
  getDownloadURL,
  getStorage,
  ref,
  uploadBytesResumable,
  type UploadMetadata,
} from "firebase/storage";

import { getFirebaseApp } from "./firebase/app";

export const storage = getStorage(getFirebaseApp());

export const createStorageRef = (path: string) => ref(storage, path);

export const uploadFile = (path: string, file: Blob | Uint8Array | ArrayBuffer, metadata?: UploadMetadata) => {
  const storageRef = createStorageRef(path);
  return uploadBytesResumable(storageRef, file, metadata);
};

export const getFileUrl = (path: string) => getDownloadURL(createStorageRef(path));

