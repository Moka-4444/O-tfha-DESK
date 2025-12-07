import Link from "next/link";
import { ArrowRight, ShieldCheck, Store, Truck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

const stats = [
  { label: "Suppliers", value: "350+" },
  { label: "Products", value: "42K" },
  { label: "Fulfilled Orders", value: "1.2M" },
];

const highlights = [
  {
    icon: ShieldCheck,
    title: "Verified Network",
    description: "Every supplier is vetted with quality and compliance checks.",
  },
  {
    icon: Store,
    title: "Unified Catalog",
    description: "Browse inventory, pricing, and availability in real time.",
  },
  {
    icon: Truck,
    title: "Logistics Ready",
    description: "Integrated shipping partners for global delivery coverage.",
  },
];

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-background/40">
      <div className="container grid gap-10 py-16 md:grid-cols-2 md:py-24">
        <div className="space-y-6">
          <Badge className="w-fit bg-primary/10 text-primary">Marketplace OS</Badge>
          <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Connect with trusted suppliers and scale your modern marketplace.
          </h1>
          <p className="text-lg text-muted-foreground">
            The Beginner brings together sourcing, purchasing, and collaboration for high-performing
            operations teams. Launch catalog experiences faster with PWA-ready performance.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href={siteConfig.cta.browse} className="flex items-center gap-2">
                Browse Marketplace
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href={siteConfig.cta.auth}>Login / Register</Link>
            </Button>
          </div>
          <div className="grid grid-cols-3 gap-3 rounded-xl border border-border/50 bg-card/40 p-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-semibold text-foreground">{stat.value}</p>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-4">
          {highlights.map((item) => (
            <Card key={item.title} className="border-border/60 bg-card/80 backdrop-blur">
              <CardContent className="flex items-start gap-4 p-6">
                <div className="rounded-full bg-primary/10 p-2 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

