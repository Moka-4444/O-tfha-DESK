import Link from "next/link";
import { siteConfig } from "@/config/site";

export const Footer = () => {
  return (
    <footer className="border-t border-border/60 bg-background/90">
      <div className="container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold">{siteConfig.name}</p>
          <p className="text-sm text-muted-foreground">
            Built for modern supply chains. All rights reserved © {new Date().getFullYear()}.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          {siteConfig.social.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};

