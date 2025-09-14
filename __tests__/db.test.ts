import { expect, test } from 'vitest'
import { PrismaClient, Prisma } from "../prisma/generated/prisma";
test("Testing the test", () => {
    expect(1+2).toBe(3)
})

test("Write data to DB", async () => {
    const prisma = new PrismaClient();
    const role = await prisma.role.findFirst({
        where:{
            name:{
                equals: "admin"
            }
        }
    })
    expect(role?.name).toBe("admin")
})