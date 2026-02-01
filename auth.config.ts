import type { NextAuthConfig } from "next-auth";

export const authConfig = {
    pages: {
        signIn: "/login",
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const isOnDashboard = nextUrl.pathname.startsWith("/dashboard");

            if (isOnDashboard) {
                if (isLoggedIn) return true;
                return false; // Redirect unauthenticated users to login page
            } else if (isLoggedIn) {
                // Redirect to dashboard if already logged in and on home/login
                if (nextUrl.pathname === "/" || nextUrl.pathname === "/login") {
                    return Response.redirect(new URL("/dashboard", nextUrl));
                }
            }
            return true;
        },
        jwt({ token, user }) {
            if (user) {
                token.tenantId = user.tenantId;
            }
            return token;
        },
        session({ session, token }) {
            if (token.tenantId) {
                session.user.tenantId = token.tenantId as string;
            }
            return session;
        },
    },
    providers: [], // Configured in auth.ts
} satisfies NextAuthConfig;
