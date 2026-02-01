"use client";

import { useState } from "react";
import { Terminal } from "@/components/dashboard/Terminal";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play } from "lucide-react";
import { servers as dummyServers } from "@/lib/dummy-data";

export default function ServersPage() {
    const [selectedServer, setSelectedServer] = useState<string | null>(null);

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Managed Servers</h2>
                <p className="text-muted-foreground">
                    Manage and monitor your server instances. Select a server to open the terminal.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Server List */}
                <Card>
                    <CardHeader>
                        <CardTitle>Instances</CardTitle>
                        <CardDescription>Select a server to manage.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {dummyServers.map((server) => (
                                    <TableRow key={server.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelectedServer(server.id)}>
                                        <TableCell className="font-medium">{server.name}</TableCell>
                                        <TableCell>
                                            <Badge variant={server.status === 'Online' ? 'default' : 'secondary'}>
                                                {server.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <Button size="sm" variant="ghost" onClick={() => setSelectedServer(server.id)}>
                                                <Play className="h-4 w-4 mr-2" />
                                                Connect
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                {/* Terminal Area */}
                <div className="space-y-4">
                    {selectedServer ? (
                        <Terminal serverId={selectedServer} />
                    ) : (
                        <div className="h-64 border-dashed border-2 rounded-lg flex items-center justify-center text-muted-foreground">
                            Select a server to launch remote terminal
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
