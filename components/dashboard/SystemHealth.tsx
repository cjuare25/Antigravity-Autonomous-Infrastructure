"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { metrics, servers } from "@/lib/dummy-data";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

export function SystemHealth() {
    return (
        <div className="space-y-6">
            {/* Metrics Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {metrics.map((metric) => (
                    <Card key={metric.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                            <metric.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{metric.value}</div>
                            <p className="text-xs text-muted-foreground">{metric.change}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Servers List */}
            <Card>
                <CardHeader>
                    <CardTitle>Managed Servers</CardTitle>
                    <CardDescription>Real-time status of your infrastructure.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Server Name</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Region</TableHead>
                                <TableHead>Uptime</TableHead>
                                <TableHead className="text-right">Load</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {servers.map((server) => (
                                <TableRow key={server.id}>
                                    <TableCell className="font-medium">{server.name}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={
                                                server.status === "Online"
                                                    ? "default" // default is usually primary color, looks ok. Or maybe we want green? Stick to default variants for now otherwise custom CSS needed. 
                                                    : server.status === "Maintenance"
                                                        ? "secondary" // secondary might be gray.
                                                        : "destructive"
                                            }
                                            className={cn(
                                                server.status === "Online" && "bg-green-500 hover:bg-green-600",
                                                server.status === "Maintenance" && "bg-yellow-500 hover:bg-yellow-600 text-white",
                                                // Destructive is already red.
                                            )}
                                        >
                                            {server.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{server.region}</TableCell>
                                    <TableCell>{server.uptime}</TableCell>
                                    <TableCell className="text-right">{server.load}%</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
