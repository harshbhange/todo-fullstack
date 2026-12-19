import api from "@/lib/axios"
import type { UpdateTaskType } from "@/types/type"
import type { TaskInputZodSchema } from "@/types/zod_type"
import type z from "zod"

export const get_all_task_API = async () => {
  const res = await api.get("/all/task")
  return res.data
}
export const add_task_API = async (
  data: z.infer<typeof TaskInputZodSchema>
) => {
  const res = await api.post("/add/task", { ...data })
  return res.data
}
export const delete_task_API = async (id: string) => {
  const res = await api.delete(`/delete/task?taskId=${id}`)
  return res.data
}
export const update_task_API = async (data: UpdateTaskType) => {
  const res = await api.patch(`/update/task?taskId=${data._id}`, { ...data })
  return res.data
}
