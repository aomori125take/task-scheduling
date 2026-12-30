import { prisma } from "@/lib/prisma"

export const GET = () => {
    const health = prisma.$queryRaw`SELECT 1`
    console.log(!!health)
    
    return { ok: !!health }
}