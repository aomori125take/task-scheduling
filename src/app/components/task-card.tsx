import { Task } from "@/generated/prisma/client"
import { formatDuration, formatMinute } from "@/lib/date"

const TaskCard = ({ task }: { task: Task }) => {

  return (
    <li className="flex items-center border rounded-md p-2 gap-2"> 
        <button className={`w-5 h-5 rounded-full ${task.completedAt ? "bg-blue-400" : "border" }`} />
        <div className="flex flex-col">
            <h2 className="font-semibold text-xl">{task.title}</h2>

            <div className="flex gap-2">
                {task.startMinute != null &&
                    <time dateTime={formatMinute(task.startMinute)} className="font-semibold">
                        {formatMinute(task.startMinute)}
                    </time>
                }

                {task.plannedMinutes &&
                    <p>{formatDuration(task.plannedMinutes)}</p>
                }
            </div>
        </div>
    </li>
  )
}

export default TaskCard