export type TaskItemType = {
  _id: string
  task: string
  isDone: boolean
  refetch: () => void
}

export type UserType = {
  _id: string
  email: string
  password?: string
  createdAt?: string | Date
  updatedAt?: string | Date
}

export type Get_User_API_RES_TYPE = {
  message: string
  user: UserType
  auth: boolean
}

export type TaskType = {
  _id: string
  task: string
  taskDone: boolean
}

export interface UpdateTaskType extends TaskType {
  _id: string
  task?: string
  taskDone?: boolean
}

export type GET_ALL_TASKS_API_RES_TYPE = {
  success: boolean
  count: number
  data: TaskType[]
}
