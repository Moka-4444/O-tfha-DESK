import type { Metadata } from "next";

import { AuthCard } from "@/features/auth/components/auth-card";
import { ForgotPasswordForm } from "@/features/auth/forms/forgot-password-form";

export const metadata: Metadata = {
  title: "Reset password",
  description: "Recover access to your account.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Reset password"
      description="Enter your email address and we'll send you reset instructions."
      backLink={{ href: "/login", label: "Back to login" }}
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}

