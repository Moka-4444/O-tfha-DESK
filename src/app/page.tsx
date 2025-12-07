import { Hero, MarketplaceCTA } from "@/features/landing";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const featuredVendors = [
  { name: "Atlas Components", category: "Electronics", rating: "4.9" },
  { name: "Northwind Textiles", category: "Textiles", rating: "4.8" },
  { name: "Summit Foods", category: "CPG", rating: "4.7" },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <section id="products" className="container space-y-6 py-16">
        <div className="flex flex-col gap-3">
          <Badge variant="secondary" className="w-fit">Trusted Network</Badge>
          <h2 className="text-3xl font-semibold">Featured Marketplace Partners</h2>
          <p className="text-muted-foreground">
            Discover suppliers with transparent ratings, logistics lead times, and collaboration tools.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {featuredVendors.map((vendor) => (
            <Card key={vendor.name}>
              <CardContent className="space-y-3 p-6">
                <p className="text-xl font-semibold">{vendor.name}</p>
                <p className="text-sm text-muted-foreground">{vendor.category}</p>
                <p className="text-sm font-medium text-primary">Rating {vendor.rating}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <MarketplaceCTA />
    </>
  );
}

