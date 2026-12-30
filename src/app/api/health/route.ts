import { prisma } from "@/lib/prisma";

export const GET = async () => {
    try {
        await prisma.$queryRaw`SELECT 1`;

        return Response.json(
            { ok: true },
            { status: 200 }
        );
    } catch (error) {
        console.error("データベースの接続に失敗", error);

        return Response.json(
            { ok: false },
            { status: 500 }
        );
    }
};