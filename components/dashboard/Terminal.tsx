"use client";

import { useState } from "react";
import { executeCommand } from "@/actions/remote-exec";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Terminal as TerminalIcon, Loader2 } from "lucide-react";

export function Terminal({ serverId }: { serverId: string }) {
    const [command, setCommand] = useState("");
    const [output, setOutput] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function handleExecute(e: React.FormEvent) {
        e.preventDefault();
        if (!command.trim()) return;

        setIsLoading(true);
        setOutput((prev) => prev + `\n> ${command} ...`);

        try {
            const result = await executeCommand(serverId, command);

            if (result.error) {
                setOutput((prev) => prev + `\nError: ${result.error}`);
            } else {
                setOutput((prev) => prev + `\n${result.stdout}${result.stderr ? `\nSTDERR:\n${result.stderr}` : ""}`);
            }
        } catch (err) {
            setOutput((prev) => prev + "\nFailed to execute command.");
        } finally {
            setIsLoading(false);
            setCommand("");
        }
    }

    return (
        <Card className="bg-black text-green-400 font-mono border-gray-800">
            <CardHeader className="border-b border-gray-800 pb-2">
                <div className="flex items-center gap-2">
                    <TerminalIcon className="h-4 w-4" />
                    <CardTitle className="text-sm">Remote Terminal</CardTitle>
                </div>
                <CardDescription className="text-green-700/50 text-xs">Connected via SSH</CardDescription>
            </CardHeader>
            <CardContent className="p-4">
                <div className="h-64 overflow-y-auto whitespace-pre-wrap text-sm mb-4 p-2 bg-gray-900/50 rounded">
                    {output || "// Ready for input..."}
                </div>
                <form onSubmit={handleExecute} className="flex gap-2">
                    <span className="flex items-center text-green-500">$</span>
                    <Input
                        value={command}
                        onChange={(e) => setCommand(e.target.value)}
                        className="flex-1 bg-transparent border-none text-green-400 focus-visible:ring-0 focus-visible:ring-offset-0 font-mono"
                        placeholder="whoami"
                        disabled={isLoading}
                    />
                    <Button
                        type="submit"
                        disabled={isLoading}
                        variant="ghost"
                        className="text-green-500 hover:text-green-300 hover:bg-green-900/20"
                    >
                        {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Run"}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
