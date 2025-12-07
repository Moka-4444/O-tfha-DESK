"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingCart } from "lucide-react";
import { useCart } from "@/features/carts/context/cart-context";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";

const CartBadge = () => {
  const { totalItems } = useCart();
  if (totalItems === 0) return null;
  return (
    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
      {totalItems}
    </span>
  );
};

export const Navbar = () => {
  const pathname = usePathname();

  const links = siteConfig.links;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-tight text-foreground">
          {siteConfig.name}
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                pathname === link.href && "text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Button variant="ghost" asChild className="relative">
            <Link href="/cart">
              <ShoppingCart className="h-5 w-5" />
              <CartBadge />
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href={siteConfig.cta.auth}>Login</Link>
          </Button>
          <Button asChild>
            <Link href={siteConfig.cta.browse}>Browse Marketplace</Link>
          </Button>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
};

const MobileMenu = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="h-9 w-9">
          <Menu className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex flex-col gap-6">
        <div>
          <p className="text-lg font-semibold">{siteConfig.name}</p>
          <p className="text-sm text-muted-foreground">{siteConfig.description}</p>
        </div>
        <div className="flex flex-col gap-3">
          {siteConfig.links.map((link) => (
            <Button key={link.href} variant="ghost" asChild className="justify-start">
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <Button variant="ghost" asChild>
            <Link href={siteConfig.cta.auth}>Login / Register</Link>
          </Button>
          <Button asChild>
            <Link href={siteConfig.cta.browse}>Browse Marketplace</Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};

