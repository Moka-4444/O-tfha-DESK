"use client";

import { useState, useTransition } from "react";
import { Facebook, Loader2, Phone, ShieldCheck, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { getFriendlyAuthError } from "@/features/auth/utils/error-map";
import { loginWithFacebook, loginWithGoogle } from "@/features/auth/services/authClient";

type SocialAuthButtonsProps = {
  onPhoneLogin?: () => void;
};

export const SocialAuthButtons = ({ onPhoneLogin }: SocialAuthButtonsProps) => {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleProvider = (provider: "google" | "facebook") => {
    setError(null);
    startTransition(async () => {
      try {
        if (provider === "google") {
          await loginWithGoogle();
        } else {
          await loginWithFacebook();
        }
        router.push("/account");
      } catch (err) {
        setError(getFriendlyAuthError(err));
      }
    });
  };

  return (
    <div className="space-y-3">
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => handleProvider("google")}
        disabled={isPending}
      >
        {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ShieldCheck className="mr-2 h-4 w-4" />}
        Continue with Google
      </Button>
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => handleProvider("facebook")}
        disabled={isPending}
      >
        {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Facebook className="mr-2 h-4 w-4" />}
        Continue with Facebook
      </Button>
      {onPhoneLogin ? (
        <Button type="button" className="w-full" variant="secondary" onClick={onPhoneLogin}>
          <Phone className="mr-2 h-4 w-4" />
          Use phone number
        </Button>
      ) : null}
      <Button type="button" className="w-full" variant="ghost" onClick={() => router.push("/register")}>
        <UserPlus className="mr-2 h-4 w-4" />
        Create a new account
      </Button>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
};

