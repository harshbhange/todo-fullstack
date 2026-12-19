import type { TaskItemType, UpdateTaskType } from "@/types/type"
import { Card, CardContent, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { delete_task_API, update_task_API } from "@/api/task.api"
import { useState } from "react"
import { Pencil, Check, X, Trash2, CheckCircle2 } from "lucide-react"
import { Input } from "./ui/input"

const TaskItem = ({ task, _id, isDone, refetch }: TaskItemType) => {
  const [edit, setEdit] = useState(false)

  const [inputTask, setInputTask] = useState<UpdateTaskType>({
    _id,
    task,
    taskDone: isDone,
  })

  // Update only task text
  const updateTask = async () => {
    try {
      await update_task_API({
        ...inputTask,
        taskDone: isDone,
      })

      setEdit(false)
      refetch()
    } catch (error) {
      console.error(error)
    }
  }

  // Mark task as completed
  const taskDone = async () => {
    try {
      await update_task_API({
        _id,
        task,
        taskDone: true,
      })

      refetch()
    } catch (error) {
      console.error(error)
    }
  }

  // Delete task
  const taskDelete = async () => {
    try {
      await delete_task_API(_id)
      refetch()
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Card className="group w-full min-w-0 rounded-2xl border border-border/70 bg-card shadow-sm transition-all duration-200 hover:border-border hover:shadow-md">
      <CardContent className="space-y-4 p-4">
        {/* Task header */}
        <div className="flex items-start justify-between gap-3">
          {edit && !isDone ? (
            <Input
              autoFocus
              value={inputTask.task}
              onChange={(e) =>
                setInputTask((prev) => ({
                  ...prev,
                  task: e.target.value,
                }))
              }
              className="h-10 rounded-xl border-border bg-muted/50 focus-visible:ring-1"
            />
          ) : (
            <CardTitle
              className={`text-sm leading-relaxed font-medium wrap-break-word sm:text-base ${
                isDone
                  ? "text-muted-foreground line-through"
                  : "text-foreground"
              }`}
            >
              {task}
            </CardTitle>
          )}

          {/* Edit controls */}
          {!isDone && (
            <div className="flex shrink-0 items-center gap-1">
              {edit ? (
                <>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="size-8 rounded-full text-emerald-600 hover:bg-emerald-500/10"
                    onClick={updateTask}
                  >
                    <Check className="size-4" />
                  </Button>

                  <Button
                    size="icon"
                    variant="ghost"
                    className="size-8 rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => {
                      setInputTask((prev) => ({
                        ...prev,
                        task,
                      }))
                      setEdit(false)
                    }}
                  >
                    <X className="size-4" />
                  </Button>
                </>
              ) : (
                <Button
                  size="icon"
                  variant="ghost"
                  className="size-8 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                  onClick={() => setEdit(true)}
                >
                  <Pencil className="size-4" />
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Task footer */}
        <div className="flex items-center justify-between gap-2 pt-1">
          {isDone ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600">
              <CheckCircle2 className="size-4" />
              Completed
            </span>
          ) : (
            <Button
              size="sm"
              variant="success"
              className="rounded-lg px-3"
              onClick={taskDone}
              disabled={edit}
            >
              <Check className="mr-1 size-3.5" />
              Complete
            </Button>
          )}

          <Button
            size="sm"
            variant="destructive"
            className="rounded-lg px-3"
            onClick={taskDelete}
          >
            <Trash2 className="mr-1 size-3.5" />
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default TaskItem
