import type { Metadata } from "next";

import { AuthCard } from "@/features/auth/components/auth-card";
import { PhoneLoginForm } from "@/features/auth/forms/phone-login-form";
import { OtpVerifyForm } from "@/features/auth/forms/otp-verify-form";

export const metadata: Metadata = {
  title: "Phone verification",
  description: "Sign in securely with a one-time passcode.",
};

export default function VerifyPage() {
  return (
    <div className="grid w-full gap-8 md:grid-cols-2">
      <AuthCard
        title="Request OTP"
        description="We'll send a one-time verification code to your phone."
        backLink={{ href: "/login", label: "Back to login" }}
      >
        <PhoneLoginForm />
      </AuthCard>
      <AuthCard title="Verify code" description="Enter the 6-digit code you received via SMS.">
        <OtpVerifyForm />
      </AuthCard>
    </div>
  );
}

