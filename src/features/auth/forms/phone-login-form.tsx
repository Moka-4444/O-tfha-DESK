"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Loader2, Smartphone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { phoneLoginSchema, type PhoneLoginSchema } from "@/features/auth/schemas";
import { sendPhoneVerificationCode } from "@/features/auth/services/authClient";
import { getFriendlyAuthError } from "@/features/auth/utils/error-map";

export const PhoneLoginForm = () => {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const form = useForm<PhoneLoginSchema>({
    resolver: zodResolver(phoneLoginSchema),
    defaultValues: { phoneNumber: "" },
  });

  useEffect(() => {
    const container = document.getElementById("recaptcha-container");
    if (!container) {
      const div = document.createElement("div");
      div.id = "recaptcha-container";
      div.style.display = "none";
      document.body.appendChild(div);
    }
  }, []);

  const onSubmit = (values: PhoneLoginSchema) => {
    setServerError(null);
    startTransition(async () => {
      try {
        const verificationId = await sendPhoneVerificationCode(values.phoneNumber);
        sessionStorage.setItem("firebaseVerificationId", verificationId);
        sessionStorage.setItem("phoneNumber", values.phoneNumber);
        router.push("/verify");
      } catch (err) {
        setServerError(getFriendlyAuthError(err));
      }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="phoneNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone number</FormLabel>
              <FormControl>
                <Input placeholder="+1 555 000 1234" inputMode="tel" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {serverError ? <p className="text-sm text-destructive">{serverError}</p> : null}
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Smartphone className="mr-2 h-4 w-4" />}
          Send OTP
        </Button>
      </form>
    </Form>
  );
};

