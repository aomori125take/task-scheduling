export const dynamic = "force-dynamic"

import { DEMO_USER_ID } from "@/lib/demo-user"
import { prisma } from "@/lib/prisma"
import TaskCard from "./components/task-card"
import { getToday } from "@/lib/date"

const Page = async () => {
  const tasks = await prisma.task.findMany({
    where: {
      userId: DEMO_USER_ID,
      date: getToday(),
      deletedAt: null
    },
    orderBy: {
      startMinute: "asc"
    }
  })

  return (
    <ul className="flex flex-col space-y-2">
      {tasks.map(t => 
        <TaskCard key={t.id} task={t} />
      )}
    </ul>
  )
}

export default Page