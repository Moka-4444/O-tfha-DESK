export const siteConfig = {
  name: "The Beginner Marketplace",
  description:
    "A modern wholesale marketplace to connect buyers with trusted suppliers and streamline purchasing workflows.",
  links: [
    { label: "Products", href: "/#products" },
    { label: "Suppliers", href: "/#suppliers" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Contact", href: "/#contact" }
  ],
  cta: {
    browse: "/marketplace",
    auth: "/auth/login"
  },
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "Twitter", href: "https://twitter.com" }
  ]
} as const;

export type SiteConfig = typeof siteConfig;

