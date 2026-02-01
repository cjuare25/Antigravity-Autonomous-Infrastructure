import { PrismaClient } from "@prisma/client";
import { auth } from "@/auth";

const prisma = new PrismaClient();

export async function getTenantDb() {
    const session = await auth();

    if (!session?.user?.tenantId) {
        // For safety, if no tenant ID is found, we return a client that always finds nothing
        // or throws an error. Here we'll throw to be explicit.
        throw new Error("Unauthorized: No Tenant ID found in session.");
    }

    const tenantId = session.user.tenantId;

    // Use Prisma Client Extensions to enforce tenant isolation
    return prisma.$extends({
        query: {
            $allModels: {
                async $allOperations({ model, operation, args, query }) {
                    // Skip these models or operations if necessary
                    if (["User", "Tenant"].includes(model) && (operation === 'create' || operation === 'findUnique')) {
                        // Users and Tenants might need global access for login/registration logic
                        // CAUTION: In a real app, strict rules apply here too.
                        return query(args);
                    }

                    if (model === 'Tenant' || model === 'User') {
                        // Let validation happen naturally or handle specially
                        return query(args);
                    }

                    // Inject tenantId into 'where' clause for all other models (Server, etc.)
                    const params = args as any;
                    if (params.where) {
                        params.where.tenantId = tenantId;
                    } else {
                        params.where = { tenantId };
                    }

                    // Also handle 'create' to ensure data is created for the correct tenant
                    if (operation === 'create' || operation === 'createMany') {
                        if (params.data) {
                            if (Array.isArray(params.data)) {
                                params.data.forEach((item: any) => item.tenantId = tenantId);
                            } else {
                                params.data.tenantId = tenantId;
                            }
                        }
                    }
                    return query(args);
                },
            },
        },
    });
}
