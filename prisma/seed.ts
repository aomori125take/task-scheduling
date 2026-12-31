import { getToday } from "@/lib/date"
import { DEMO_USER_ID } from "@/lib/demo-user"
import { prisma } from "@/lib/prisma"

const main = async () => {
    await prisma.user.upsert({
        where: {
            id: DEMO_USER_ID,
        },
        update: {},
        create: {
            id: DEMO_USER_ID,
            email: "test@example.com",
            name: "ユーザー",
            emailVerified: true,
        },
    })

    await prisma.task.deleteMany({
        where: {
            userId: DEMO_USER_ID
        }
    })

    await prisma.task.createMany({
        data: [
            {
                userId: DEMO_USER_ID,
                title: "朝の会議",
                date: getToday(),
                startMinute: 540,
            },
            {
                userId: DEMO_USER_ID,
                title: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
                date: getToday(),
                startMinute: 340,
            },
            {
                userId: DEMO_USER_ID,
                title: "フルマラソンのために毎朝走る日課をがんばる朝活です",
                date: getToday(),
                startMinute: 240,
            },
            {
                userId: DEMO_USER_ID,
                title: "英語の勉強",
                date: getToday(),
                startMinute: 480,
                plannedMinutes: 40,
                actualMinutes: 30,
                completedAt: new Date(new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" }) + "T08:30:00+09:00"),
            },
            {
                userId: DEMO_USER_ID,
                title: "買い物",
                date: getToday(),
            },
            {
                userId: DEMO_USER_ID,
                title: "コーディング",
                heldAt: new Date(new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" }) + "T06:30:00+09:00"),
            },

            {
                userId: DEMO_USER_ID,
                title: "予約",
                date: getToday(),
                deletedAt: new Date(new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" }) + "T05:30:00+09:00"),
            },
        ]
    })
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (error) => {
        console.error(error);
        await prisma.$disconnect();
        process.exit(1);
    });