import type { PrismaConfig } from "prisma";
import path from "node:path";
export default {
    schema: path.join("prisma", "schema.prisma"),
    migrations: {
        path: path.join("prisma", "migrations"),
    }
} satisfies PrismaConfig;