import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

const ctaItems = [
  {
    title: "Browse Marketplace",
    description: "Explore curated categories, live pricing, and supplier performance data.",
    href: siteConfig.cta.browse,
    action: "Browse",
  },
  {
    title: "Login / Register",
    description: "Access saved orders, collaborate with your team, and unlock supplier tools.",
    href: siteConfig.cta.auth,
    action: "Get Started",
  },
];

export const MarketplaceCTA = () => {
  return (
    <section className="container py-16">
      <div className="grid gap-6 md:grid-cols-2">
        {ctaItems.map((item) => (
          <Card key={item.href} className="flex h-full flex-col border-border/70">
            <CardHeader>
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardFooter className="mt-auto">
              <Button asChild size="lg" variant="outline" className="w-full justify-between">
                <Link href={item.href}>
                  {item.action}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
};

