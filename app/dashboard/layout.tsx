import { Sidebar } from "@/components/dashboard/Sidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-background text-foreground flex">
            <Sidebar />
            <main className="flex-1 md:ml-64 p-8 pt-16 md:pt-8 bg-muted/20 min-h-screen">
                {children}
            </main>
        </div>
    );
}
