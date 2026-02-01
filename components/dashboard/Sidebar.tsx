"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Server, LayoutDashboard, Settings, Users } from "lucide-react";
import { useState } from "react";

const sidebarItems = [
    { name: "System Health", href: "/dashboard", icon: LayoutDashboard },
    { name: "Managed Servers", href: "/dashboard/servers", icon: Server },
    { name: "Tenants", href: "/dashboard/tenants", icon: Users },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Mobile Sidebar Trigger */}
            <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="md:hidden fixed top-4 left-4 z-50">
                        <Menu className="h-6 w-6" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[240px] sm:w-[300px] p-0">
                    <SidebarContent pathname={pathname} setOpen={setOpen} />
                </SheetContent>
            </Sheet>

            {/* Desktop Sidebar */}
            <div className="hidden md:flex h-screen w-64 flex-col fixed left-0 top-0 border-r bg-background">
                <SidebarContent pathname={pathname} />
            </div>
        </>
    );
}

function SidebarContent({ pathname, setOpen }: { pathname: string; setOpen?: (open: boolean) => void }) {
    return (
        <div className="flex flex-col h-full py-4">
            <div className="px-6 py-2">
                <h1 className="text-xl font-bold tracking-tight">Warped Disk</h1>
            </div>
            <div className="flex-1 px-4 py-4 space-y-1">
                {sidebarItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen?.(false)}
                        className={cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                            pathname === item.href ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                        )}
                    >
                        <item.icon className="h-4 w-4" />
                        {item.name}
                    </Link>
                ))}
            </div>
            <div className="px-6 py-4 border-t">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-xs font-bold text-primary">WD</span>
                    </div>
                    <div className="text-sm">
                        <p className="font-medium">Admin User</p>
                        <p className="text-xs text-muted-foreground">admin@warped.disk</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
