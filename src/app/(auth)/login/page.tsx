import type { Metadata } from "next";
import { AuthCard } from "@/features/auth/components/auth-card";
import { LoginForm } from "@/features/auth/forms/login-form";

export const metadata: Metadata = {
  title: "Login",
  description: "Access your marketplace account.",
};

export default function LoginPage() {
  return (
    <AuthCard
      title="Welcome back"
      description="Securely access your marketplace workspace."
      footer={
        <>
          New to the platform?{" "}
          <a href="/register" className="text-primary underline-offset-4 hover:underline">
            Create an account
          </a>
        </>
      }
    >
      <LoginForm />
    </AuthCard>
  );
}

