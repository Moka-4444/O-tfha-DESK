const firebaseErrorMessages: Record<string, string> = {
  "auth/invalid-email": "The email address appears to be invalid.",
  "auth/user-disabled": "This account has been disabled. Contact support for help.",
  "auth/user-not-found": "No account found with those credentials.",
  "auth/wrong-password": "Incorrect password. Try again or reset it.",
  "auth/email-already-in-use": "This email is already associated with an account.",
  "auth/weak-password": "Please choose a stronger password (min 6 characters).",
  "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
  "auth/invalid-verification-code": "The OTP code is invalid or expired.",
  "auth/invalid-verification-id": "Verification session expired. Request a new code.",
  "auth/missing-phone-number": "Please provide a valid phone number.",
  "auth/credential-already-in-use": "This credential is linked to another user.",
  "auth/network-request-failed": "Network error. Check your connection and retry.",
};

export const getFriendlyAuthError = (error: unknown) => {
  if (typeof error === "string") {
    return firebaseErrorMessages[error] ?? error;
  }

  if (error && typeof error === "object" && "code" in error) {
    const code = (error as { code?: string }).code;
    if (code && firebaseErrorMessages[code]) {
      return firebaseErrorMessages[code];
    }
    if (code) {
      return "Authentication error: " + code.replace("auth/", "").replace(/-/g, " ");
    }
  }

  return "Something went wrong. Please try again.";
};

