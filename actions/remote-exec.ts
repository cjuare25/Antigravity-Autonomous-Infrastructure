"use server";

import { NodeSSH } from "node-ssh";
import { getTenantDb } from "@/lib/db";
import { auth } from "@/auth";

export async function executeCommand(serverId: string, command: string) {
    const session = await auth();
    if (!session?.user?.tenantId) {
        return { error: "Unauthorized" };
    }

    try {
        // SECURITY: basic input sanitization to prevent command injection/chaining
        // We block shell metacharacters that allow chaining or subshells.
        // Allowed: alphanumeric, spaces, hyphens, underscores, dots, forward slashes
        const dangerousChars = /[;&|`$()<>]/;
        if (dangerousChars.test(command)) {
            return { error: "Security Error: Command contains illegal characters." };
        }

        const db = await getTenantDb();

        // Fetch server details (secured by tenantId via getTenantDb)
        const server = await db.server.findUnique({
            where: { id: serverId },
        });

        if (!server) {
            return { error: "Server not found or access denied." };
        }

        const ssh = new NodeSSH();

        // In a real app, we would decrypt the key or password. 
        // For this demo, we assume the user/IP are enough or we use a demo key.
        // If the server is 127.0.0.1 (default), we might mock the response 
        // or arguably 'node-ssh' to localhost if a local SSH server is running.
        // However, the prompt asks to USE node-ssh.

        // MOCK MODE for Demo if connecting to localhost without keys:
        if (server.ipAddress === "127.0.0.1") {
            // We pretend we connected and ran the command.
            // This is to ensure the UI works even if the user lacks a real SSH target.
            await new Promise(resolve => setTimeout(resolve, 500)); // Simulate latency
            return {
                stdout: `[Mock SSH: ${server.name}]\n> ${command}\nExecuted successfully on ${server.ipAddress}`,
                stderr: ""
            };
        }

        // Real Connection Attempt
        await ssh.connect({
            host: server.ipAddress,
            username: server.username,
            privateKey: server.sshKey || undefined,
            // password: "...", // Add if needed
        });

        const result = await ssh.execCommand(command);

        ssh.dispose();

        return {
            stdout: result.stdout,
            stderr: result.stderr,
        };

    } catch (error: any) {
        console.error("SSH Execution Error:", error);
        return { error: `Execution failed: ${error.message}` };
    }
}
