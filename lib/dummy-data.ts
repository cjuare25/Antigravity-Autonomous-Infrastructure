import { Activity, Server as ServerIcon, Cloud, Database } from "lucide-react";

export interface Server {
    id: string;
    name: string;
    status: "Online" | "Offline" | "Maintenance";
    uptime: string;
    region: string;
    load: number;
}

export const servers: Server[] = [
    {
        id: "srv-001",
        name: "Production-US-East",
        status: "Online",
        uptime: "99.99%",
        region: "US East (N. Virginia)",
        load: 45,
    },
    {
        id: "srv-002",
        name: "Production-EU-West",
        status: "Online",
        uptime: "99.95%",
        region: "EU West (Ireland)",
        load: 62,
    },
    {
        id: "srv-003",
        name: "Staging-US-West",
        status: "Maintenance",
        uptime: "98.50%",
        region: "US West (Oregon)",
        load: 12,
    },
    {
        id: "srv-004",
        name: "Dev-Internal",
        status: "Offline",
        uptime: "0%",
        region: "US East (Ohio)",
        load: 0,
    },
];

export const metrics = [
    {
        title: "Active Servers",
        value: "3",
        change: "+1 from last month",
        icon: ServerIcon,
    },
    {
        title: "System Load",
        value: "42%",
        change: "-5% from last hour",
        icon: Activity,
    },
    {
        title: "Storage Usage",
        value: "1.2 TB",
        change: "+120 GB this week",
        icon: Database,
    },
    {
        title: "Network Traffic",
        value: "450 GB",
        change: "+12% from yesterday",
        icon: Cloud,
    },
];
