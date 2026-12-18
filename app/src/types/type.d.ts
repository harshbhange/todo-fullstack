export type TaskItemType = {
    id: string
    task: string
    taskDone: (id) => void
    taskDelete: (id) => void
}