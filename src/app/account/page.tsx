import type { Metadata } from "next";

import { AccountOverview } from "@/features/auth/components/account-overview";

export const metadata: Metadata = {
  title: "Account",
  description: "Manage your marketplace profile and security.",
};

export default function AccountPage() {
  return (
    <div className="container max-w-3xl py-10">
      <AccountOverview />
    </div>
  );
}

