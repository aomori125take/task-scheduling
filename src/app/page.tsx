export const dynamic = "force-dynamic"

import { DEMO_USER_ID } from "@/lib/demo-user"
import { prisma } from "@/lib/prisma"
import TaskCard from "./components/task-card"
import { getDayOfWeek, getToday } from "@/lib/date"
import Card from "./components/ui/card"

const Page = async () => {

  const today = getToday()

  const tasks = await prisma.task.findMany({
    where: {
      userId: DEMO_USER_ID,
      date: today,
      deletedAt: null
    },
    orderBy: {
      startMinute: "asc"
    }
  })

  return (
    <main className="flex flex-col w-full mx-auto space-y-2 p-2 max-w-2xl">
      <Card>
        <h1 className="text-3xl font-bold">{today.getUTCFullYear()}年{today.getUTCMonth() + 1}月</h1>
      </Card>
      
      <section className="bg-today p-2 rounded-[10px] space-y-2">
        <h2 className="font-semibold text-xl">{today.getUTCMonth() + 1}/{today.getUTCDate()} ({getDayOfWeek(today.getUTCDay())})</h2>
        <ul className="flex flex-col space-y-2">
          {tasks.map(t => 
            <TaskCard key={t.id} task={t} />
          )}
        </ul>
      </section>
    </main>
  )
}

export default Page