import { PrismaClient, Prisma } from "./generated/prisma";

const prisma = new PrismaClient();

const roleData: Prisma.RoleCreateInput[] = [
    {
        name: "admin"
    },
    {
        name: "guest",
    }
]

export async function main() {
    console.log("seeding db...")
    for (const u of roleData) {
        await prisma.role.create({ data: u });
    }
}
main().then(async () => {
    await prisma.$disconnect()
})
.catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
})