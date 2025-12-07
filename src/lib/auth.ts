"use client";

import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  FacebookAuthProvider,
  getAuth,
  GoogleAuthProvider,
  PhoneAuthProvider,
  RecaptchaVerifier,
  sendPasswordResetEmail,
  setPersistence,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  signInWithPopup,
  signOut,
  type ConfirmationResult,
  type UserCredential,
} from "firebase/auth";

import { getFirebaseApp } from "./firebase/app";

const auth = getAuth(getFirebaseApp());

if (typeof window !== "undefined") {
  void setPersistence(auth, browserLocalPersistence);
}

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

const facebookProvider = new FacebookAuthProvider();

let recaptchaVerifier: RecaptchaVerifier | null = null;

export const signUpWithEmail = (email: string, password: string): Promise<UserCredential> =>
  createUserWithEmailAndPassword(auth, email, password);

export const signInWithEmail = (email: string, password: string): Promise<UserCredential> =>
  signInWithEmailAndPassword(auth, email, password);

export const signInWithGoogle = (): Promise<UserCredential> => signInWithPopup(auth, googleProvider);

export const signInWithFacebook = (): Promise<UserCredential> => signInWithPopup(auth, facebookProvider);

export const ensureRecaptchaVerifier = (containerId: string, invisible = true) => {
  if (typeof window === "undefined") return null;
  if (recaptchaVerifier) return recaptchaVerifier;

  recaptchaVerifier = new RecaptchaVerifier(
    containerId,
    {
      size: invisible ? "invisible" : "normal",
    },
    auth
  );

  void recaptchaVerifier.render();

  return recaptchaVerifier;
};

export const sendPhoneOtp = async (phoneNumber: string, containerId = "recaptcha-container") => {
  const verifier = ensureRecaptchaVerifier(containerId);
  if (!verifier) {
    throw new Error("ReCAPTCHA is not available.");
  }
  const confirmation: ConfirmationResult = await signInWithPhoneNumber(auth, phoneNumber, verifier);
  return confirmation.verificationId;
};

export const verifyPhoneOtp = (verificationId: string, code: string) => {
  const credential = PhoneAuthProvider.credential(verificationId, code);
  return signInWithCredential(auth, credential);
};

export const sendPasswordReset = (email: string) => sendPasswordResetEmail(auth, email);

export const signOutUser = () => signOut(auth);

export { auth };

