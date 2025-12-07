"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Check, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { otpVerifySchema, type OtpVerifySchema } from "@/features/auth/schemas";
import { confirmPhoneVerificationCode } from "@/features/auth/services/authClient";
import { getFriendlyAuthError } from "@/features/auth/utils/error-map";

export const OtpVerifyForm = () => {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [phoneNumber, setPhoneNumber] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setPhoneNumber(sessionStorage.getItem("phoneNumber"));
  }, []);

  const form = useForm<OtpVerifySchema>({
    resolver: zodResolver(otpVerifySchema),
    defaultValues: { code: "" },
  });

  const onSubmit = (values: OtpVerifySchema) => {
    setServerError(null);
    const verificationId = sessionStorage.getItem("firebaseVerificationId");
    if (!verificationId) {
      setServerError("Verification session expired. Please request a new code.");
      return;
    }

    startTransition(async () => {
      try {
        await confirmPhoneVerificationCode(verificationId, values.code);
        sessionStorage.removeItem("firebaseVerificationId");
        sessionStorage.removeItem("phoneNumber");
        router.push("/account");
      } catch (err) {
        setServerError(getFriendlyAuthError(err));
      }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="rounded-md border border-border/60 bg-muted/30 p-3 text-sm text-muted-foreground">
          {phoneNumber ? (
            <>A verification code was sent to <span className="font-medium text-foreground">{phoneNumber}</span>.</>
          ) : (
            "Enter the code sent to your phone."
          )}
        </div>
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem>
              <FormLabel>6-digit code</FormLabel>
              <FormControl>
                <Input placeholder="123456" inputMode="numeric" maxLength={6} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {serverError ? <p className="text-sm text-destructive">{serverError}</p> : null}
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Check className="mr-2 h-4 w-4" />}
          Verify & continue
        </Button>
      </form>
    </Form>
  );
};

