"use server"

import { DEMO_USER_ID } from "@/lib/demo-user"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export const setTaskDone = async (
    taskId: string, done: boolean
): Promise<void> => {
    try {
        const updated = await prisma.task.updateMany({
            where: {
                id: taskId,
                userId: DEMO_USER_ID,
                kind: "task",
                deletedAt: null
            },
            data: {
                completedAt: done ? new Date() : null
            }
        })

        if (updated.count === 0) {
            //更新するタスクが見つからない
        }

        revalidatePath("/")
    } catch (err) {
        console.log(err)
    }
}