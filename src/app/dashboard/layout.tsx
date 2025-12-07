"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Sprout,
    User,
    Settings,
    LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface SidebarLinkProps {
    href: string;
    icon: React.ElementType;
    label: string;
    active?: boolean;
}

function SidebarLink({ href, icon: Icon, label, active }: SidebarLinkProps) {
    return (
        <Link
            href={href}
            className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:text-primary",
                active ? "bg-muted text-primary" : "text-muted-foreground"
            )}
        >
            <Icon className="h-4 w-4" />
            {label}
        </Link>
    );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    // Mock role detection based on URL for demo purposes
    // In a real app, this would come from AuthContext
    const isSupplier = pathname.includes("/supplier");
    const isFarmer = pathname.includes("/farmer");
    const isUser = pathname.includes("/user");

    return (
        <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
            <div className="hidden border-r bg-muted/40 md:block">
                <div className="flex h-full max-h-screen flex-col gap-2">
                    <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                        <Link href="/" className="flex items-center gap-2 font-semibold">
                            <Sprout className="h-6 w-6" />
                            <span className="">The Beginner</span>
                        </Link>
                    </div>
                    <div className="flex-1">
                        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
                            {isSupplier && (
                                <>
                                    <SidebarLink href="/dashboard/supplier" icon={LayoutDashboard} label="Overview" active={pathname === "/dashboard/supplier"} />
                                    <SidebarLink href="/dashboard/supplier/products" icon={Package} label="Products" active={pathname.includes("/products")} />
                                    <SidebarLink href="/dashboard/supplier/orders" icon={ShoppingCart} label="Orders" active={pathname.includes("/orders")} />
                                </>
                            )}
                            {isFarmer && (
                                <>
                                    <SidebarLink href="/dashboard/farmer" icon={LayoutDashboard} label="Overview" active={pathname === "/dashboard/farmer"} />
                                    <SidebarLink href="/dashboard/farmer/crops" icon={Sprout} label="Crops" active={pathname.includes("/crops")} />
                                    <SidebarLink href="/dashboard/farmer/loans" icon={ShoppingCart} label="Loan Requests" active={pathname.includes("/loans")} />
                                </>
                            )}
                            {isUser && (
                                <>
                                    <SidebarLink href="/dashboard/user" icon={LayoutDashboard} label="My Orders" active={pathname === "/dashboard/user"} />
                                    <SidebarLink href="/dashboard/user/profile" icon={User} label="Profile" active={pathname.includes("/profile")} />
                                </>
                            )}

                            {/* Demo Links Switcher */}
                            <div className="mt-8 px-2">
                                <p className="mb-2 text-xs font-semibold text-muted-foreground">Demo Navigation</p>
                                <SidebarLink href="/dashboard/supplier" icon={LayoutDashboard} label="Switch to Supplier" />
                                <SidebarLink href="/dashboard/farmer" icon={Sprout} label="Switch to Farmer" />
                                <SidebarLink href="/dashboard/user" icon={User} label="Switch to User" />
                            </div>
                        </nav>
                    </div>
                    <div className="mt-auto p-4">
                        <Button variant="outline" className="w-full justify-start gap-2">
                            <LogOut className="h-4 w-4" />
                            Sign Out
                        </Button>
                    </div>
                </div>
            </div>
            <div className="flex flex-col">
                <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6 md:hidden">
                    <Link href="/" className="flex items-center gap-2 font-semibold">
                        <Sprout className="h-6 w-6" />
                        <span className="">The Beginner</span>
                    </Link>
                </header>
                <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
