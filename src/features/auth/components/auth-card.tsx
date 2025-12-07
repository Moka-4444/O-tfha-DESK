import Link from "next/link";
import type { ReactNode } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type AuthCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  backLink?: { href: string; label: string };
};

export const AuthCard = ({ title, description, children, footer, backLink }: AuthCardProps) => {
  return (
    <div className="mx-auto w-full max-w-md">
      <Card className="border-border/70 bg-card/80 backdrop-blur">
        <CardHeader className="space-y-2">
          <CardTitle>{title}</CardTitle>
          {description ? <CardDescription>{description}</CardDescription> : null}
        </CardHeader>
        <CardContent className="space-y-4">{children}</CardContent>
      </Card>
      {footer ? <div className="mt-4 text-center text-sm text-muted-foreground">{footer}</div> : null}
      {backLink ? (
        <div className="mt-3 text-center text-sm">
          <Link href={backLink.href} className="text-primary underline-offset-4 hover:underline">
            {backLink.label}
          </Link>
        </div>
      ) : null}
    </div>
  );
};

