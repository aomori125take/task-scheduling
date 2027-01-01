import { Task } from "@/generated/prisma/client"
import { formatDuration, formatMinute } from "@/lib/date"
import { setTaskDone } from "../actions/task"

const TaskCard = ({ task }: { task: Task }) => {

  return (
    <li className="flex items-center bg-card border border-line rounded-[10px] p-2 gap-2">
        <form action={setTaskDone.bind(null, task.id, !task.completedAt)}>
            <button  type="submit" aria-label={task.completedAt ? "未完了にする" : "完了にする"} className="flex shrink-0 items-center justify-center w-[44px] h-[44px] cursor-pointer">
                <span className={`block w-[22px] h-[22px] rounded-full ${task.completedAt ? "bg-primary" : "border-2 border-muted" }`} />
            </button>
        </form>
        <div className="flex flex-col">
            <h3 className={`font-semibold text-xl wrap-anywhere ${task.completedAt ? "text-muted line-through" : ""}`}>{task.title}</h3>

            <div className="flex gap-2">
                {task.startMinute != null &&
                    <span className="font-semibold text-ink">
                        {formatMinute(task.startMinute)}
                    </span>
                }
                <span className="text-muted">{formatDuration(task.plannedMinutes)}</span>
            </div>
        </div>
    </li>
  )
}

export default TaskCard