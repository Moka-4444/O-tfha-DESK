"use client";

import Image from "next/image";
import { Loader2, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCurrentUser } from "@/features/auth/hooks/use-current-user";
import { logout } from "@/features/auth/services/authClient";
import { getFriendlyAuthError } from "@/features/auth/utils/error-map";
import { useState, useTransition } from "react";

export const AccountOverview = () => {
  const { user, loading } = useCurrentUser();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleLogout = () => {
    setError(null);
    startTransition(async () => {
      try {
        await logout();
        router.push("/login");
      } catch (err) {
        setError(getFriendlyAuthError(err));
      }
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-border/60 p-8 text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin" />
        Loading your account...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-muted-foreground">You must be logged in to view this page.</p>
        <Button onClick={() => router.push("/login")}>Go to login</Button>
      </div>
    );
  }

  return (
    <Card className="border-border/70 bg-card/70 backdrop-blur">
      <CardHeader>
        <CardTitle>Your Account</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-4">
          {user.photoURL ? (
            <Image
              src={user.photoURL}
              alt={user.displayName ?? "User Avatar"}
              width={64}
              height={64}
              className="rounded-full border border-border/70"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border/70 bg-muted text-lg font-semibold">
              {(user.displayName ?? user.email ?? "U").slice(0, 2).toUpperCase()}
            </div>
          )}
          <div>
            <p className="text-lg font-semibold">{user.displayName ?? "Unnamed user"}</p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            {user.phoneNumber ? <p className="text-sm text-muted-foreground">{user.phoneNumber}</p> : null}
          </div>
        </div>
        <div className="rounded-lg border border-border/60 bg-muted/20 p-4 text-sm">
          <p className="text-muted-foreground">
            UID: <span className="font-mono text-foreground">{user.uid}</span>
          </p>
          <p className="text-muted-foreground">
            Provider: <span className="font-medium text-foreground">{user.providerData[0]?.providerId}</span>
          </p>
        </div>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        <Button variant="outline" className="w-full" onClick={handleLogout} disabled={isPending}>
          {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <LogOut className="mr-2 h-4 w-4" />}
          Sign out
        </Button>
      </CardContent>
    </Card>
  );
};

