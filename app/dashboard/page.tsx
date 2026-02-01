import { SystemHealth } from "@/components/dashboard/SystemHealth";
import { Separator } from "@/components/ui/separator";

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">System Health</h2>
                <p className="text-muted-foreground">
                    Overview of your infrastructure performance and status.
                </p>
            </div>
            <Separator />
            <SystemHealth />
        </div>
    );
}
