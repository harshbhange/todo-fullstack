import { get_all_task_API } from "@/api/task.api"
import TaskForm from "@/components/task-form"
import TaskItem from "@/components/task-item"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { useApi } from "@/hooks/call-api-hooks"
import type { GET_ALL_TASKS_API_RES_TYPE } from "@/types/type"

export default function TaskCard() {
    const { data, refetch } = useApi<GET_ALL_TASKS_API_RES_TYPE>(get_all_task_API)

    return (
        <main className="container mx-auto flex max-h-screen h-full max-w-2xl items-center justify-center">
            <Card className="mx-auto w-[90%] overflow-auto">
                <CardHeader>
                    <CardTitle className="text-center text-4xl">To do List </CardTitle>
                    <CardDescription className="text-center">
                        Make task management essay
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <TaskForm refetch={refetch} />
                </CardContent>
                <CardFooter className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {data?.data.map((item) => (
                        <TaskItem
                            _id={item._id}
                            task={item.task}
                            isDone={item.taskDone}
                            refetch={refetch}
                        />
                    ))}
                </CardFooter>
            </Card>
        </main>
    )
}
