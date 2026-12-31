import { DEMO_USER_ID } from "@/lib/demo-user"
import { prisma } from "@/lib/prisma"
import TaskCard from "./components/task-card"

const Page = async () => {
  const tasks = await prisma.task.findMany({
    where: {
      userId: DEMO_USER_ID,
      date: new Date("2027-01-01T00:00:00+09:00"),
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