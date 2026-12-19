import api from "@/lib/axios"
import type { AuthInputZodSchema } from "@/types/zod_type"
import type z from "zod"
export const create_login_API = async (
  data: z.infer<typeof AuthInputZodSchema>
) => {
  const res = await api.post("create/user", { ...data })
  return res
}
export const logout_API = async () => {
  const res = await api.post("log-out/user")
  return res
}
export const get_user_API = async () => {
  const res = await api.get("get/user")
  return res.data
}
