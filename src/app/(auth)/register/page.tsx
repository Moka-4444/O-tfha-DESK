import type { Metadata } from "next";

import { AuthCard } from "@/features/auth/components/auth-card";
import { RegisterForm } from "@/features/auth/forms/register-form";

export const metadata: Metadata = {
  title: "Register",
  description: "Create a new marketplace account.",
};

export default function RegisterPage() {
  return (
    <AuthCard
      title="Create your account"
      description="Collaborate with suppliers, manage orders, and unlock insights."
      backLink={{ href: "/login", label: "Back to login" }}
    >
      <RegisterForm />
    </AuthCard>
  );
}

