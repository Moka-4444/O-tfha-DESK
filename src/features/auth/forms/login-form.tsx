"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Loader2, Shield } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { loginSchema, type LoginSchema } from "@/features/auth/schemas";
import { loginWithEmail } from "@/features/auth/services/authClient";
import { getFriendlyAuthError } from "@/features/auth/utils/error-map";
import { SocialAuthButtons } from "@/features/auth/components/social-auth-buttons";

export const LoginForm = () => {
  const router = useRouter();
  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [serverError, setServerError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const onSubmit = (values: LoginSchema) => {
    setServerError(null);
    startTransition(async () => {
      try {
        await loginWithEmail(values.email, values.password);
        router.push("/account");
      } catch (err) {
        setServerError(getFriendlyAuthError(err));
      }
    });
  };

  return (
    <div className="space-y-6">
      <SocialAuthButtons onPhoneLogin={() => router.push("/verify")} />
      <div className="relative text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
        <span className="bg-background px-3">or continue with email</span>
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-dashed border-border/60" />
        </div>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email address</FormLabel>
                <FormControl>
                  <Input placeholder="you@example.com" type="email" autoComplete="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input placeholder="••••••••" type="password" autoComplete="current-password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {serverError ? <p className="text-sm text-destructive">{serverError}</p> : null}
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Shield className="mr-2 h-4 w-4" />}
            Secure Login
          </Button>
        </form>
      </Form>
      <div className="text-center text-sm text-muted-foreground">
        <Link href="/forgot-password" className="text-primary underline-offset-4 hover:underline">
          Forgot password?
        </Link>
      </div>
    </div>
  );
};

