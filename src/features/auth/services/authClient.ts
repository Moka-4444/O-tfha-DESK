"use client";

import {
  auth,
  ensureRecaptchaVerifier,
  sendPasswordReset,
  sendPhoneOtp,
  signInWithEmail,
  signInWithFacebook,
  signInWithGoogle,
  signOutUser,
  signUpWithEmail,
  verifyPhoneOtp,
} from "@/lib/auth";
import {
  updateProfile,
  PhoneAuthProvider,
  signInWithCredential,
  type User,
  type UserCredential,
} from "firebase/auth";

export const loginWithEmail = (email: string, password: string) => signInWithEmail(email, password);

export const registerWithEmail = async (opts: { email: string; password: string; displayName: string }) => {
  const credential = await signUpWithEmail(opts.email, opts.password);
  if (opts.displayName) {
    await updateProfile(credential.user, { displayName: opts.displayName });
  }
  return credential;
};

export const loginWithGoogle = () => signInWithGoogle();

export const loginWithFacebook = () => signInWithFacebook();

export const requestPasswordReset = (email: string) => sendPasswordReset(email);

export const logout = () => signOutUser();

export const sendPhoneVerificationCode = async (phoneNumber: string) => {
  ensureRecaptchaVerifier("recaptcha-container");
  return sendPhoneOtp(phoneNumber);
};

export const confirmPhoneVerificationCode = async (verificationId: string, code: string) => {
  return verifyPhoneOtp(verificationId, code);
};

export const linkPhoneCredential = async (user: User, verificationId: string, code: string) => {
  const credential = PhoneAuthProvider.credential(verificationId, code);
  return signInWithCredential(auth, credential);
};

export const getCurrentUser = () => auth.currentUser;

